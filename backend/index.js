const express = require('express');
const cors = require('cors');
const { PrismaClient } = require('@prisma/client');
const { GoogleGenAI } = require('@google/genai');

require('dotenv').config({ override: true });

const app = express();
const { Pool, neonConfig } = require('@neondatabase/serverless');
const { PrismaNeon } = require('@prisma/adapter-neon');
const ws = require('ws');

const { rateLimit } = require('express-rate-limit');

neonConfig.webSocketConstructor = ws;
const connectionString = process.env.DATABASE_URL;
console.log("DB URL at startup:", connectionString ? "DEFINED" : "UNDEFINED");

const pool = new Pool({ connectionString });
const adapter = new PrismaNeon(pool);
const prisma = new PrismaClient({ adapter });

const allowedOrigins = [process.env.ALLOWED_ORIGIN || 'http://localhost:5175'];
app.use(cors({ origin: allowedOrigins }));
app.use(express.json());

// Helper function for exponential backoff retries
async function withRetry(fn, maxRetries = 3, baseDelayMs = 1000) {
  let attempt = 0;
  while (attempt < maxRetries) {
    try {
      return await fn();
    } catch (error) {
      attempt++;
      if (attempt >= maxRetries) throw error;
      // If it's a unique constraint error during creation, don't retry, just throw to let handler deal with it
      if (error.code === 'P2002') throw error;
      const delay = baseDelayMs * Math.pow(2, attempt - 1);
      console.warn(`[Retry] Attempt ${attempt} failed. Retrying in ${delay}ms... Error: ${error.message}`);
      await new Promise(resolve => setTimeout(resolve, delay));
    }
  }
}

app.use((req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    const ms = Date.now() - start;
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url} ${res.statusCode} - ${ms}ms`);
  });
  next();
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

const generateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 15, // Limit each IP to 15 generation requests per window
  message: { error: "Slow down! You've reached the limit for generating new concepts. Please try again later." }
});

const PORT = process.env.PORT || 3000;

// Initialize Gemini SDK
let ai;
try {
  ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
} catch (e) {
  console.error("Failed to initialize GoogleGenAI:", e);
}

const responseSchema = {
  type: "object",
  properties: {
    explanation: { 
      type: "string",
      description: "A 2-3 sentence beginner-level explanation of the concept."
    },
    how_it_works: {
      type: "array",
      items: {
        type: "object",
        properties: {
          step_number: { type: "integer" },
          title: { type: "string" },
          description: { type: "string" }
        },
        required: ["step_number", "title", "description"]
      },
      description: "A numbered sequence of how it works (usually 3-4 steps)."
    },
    key_facts: {
      type: "array",
      items: {
        type: "object",
        properties: {
          label: { type: "string", description: "e.g., Molecular Weight, Chains, Discovered, Function" },
          value: { type: "string" }
        },
        required: ["label", "value"]
      },
      description: "List of exactly 4 key facts for the telemetry/stats panel."
    },
    pdb_id: {
      type: "string",
      description: "A valid 4-character RCSB PDB ID for the molecule/protein, or a well-known representative macromolecular PDB ID if the concept is a biological process or pathway (e.g., 1UBQ for protein folding, 1BNA for DNA replication). Return null only if no macromolecular structure is relevant.",
      nullable: true
    },
    category: {
      type: "string",
      description: "A single word category like Enzyme, Pathogen, Genetics, Metabolic, etc."
    },
    related_concepts: {
      type: "array",
      items: { type: "string" },
      description: "2-3 related biological concept names."
    }
  },
  required: ["explanation", "how_it_works", "key_facts", "category", "related_concepts"]
};

app.get('/api/concepts', async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 8;
    const category = req.query.category;
    const skip = (page - 1) * limit;

    const where = (category && category !== 'All') ? { category } : {};

    const concepts = await prisma.concept.findMany({
      where,
      skip,
      take: limit,
      orderBy: { created_at: 'desc' }
    });

    const total = await prisma.concept.count({ where });

    res.json({
      data: concepts,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error("Error fetching concepts:", error);
    res.status(500).json({ error: `Failed to fetch concepts: ${error.message || 'Database error'}` });
  }
});

app.get('/api/concepts/:slug', generateLimiter, async (req, res) => {
  const { slug } = req.params;
  
  try {
    // Check cache
    let concept = await withRetry(() => prisma.concept.findUnique({
      where: { slug }
    }));

    if (concept) {
      return res.json(concept);
    }

    if (!ai) {
      return res.status(500).json({ error: "Gemini API key is not configured on the server." });
    }

    // Call Gemini
    const prompt = `Generate a detailed structural and functional summary of the biological concept: "${slug.replace(/-/g, ' ')}". 
    Provide a 2-3 sentence beginner-level explanation, a "how it works" numbered sequence, exactly 4 key facts (e.g., molecular weight, chains, discovered year, function), a single-word category, 2-3 related biological concepts, and a valid 4-character RCSB PDB ID (even for biological processes or pathways, provide a well-known representative protein or macromolecular PDB ID, such as 1UBQ for protein folding or 1BNA for DNA replication).`;

    const response = await withRetry(() => ai.models.generateContent({
      model: 'gemini-flash-latest',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: responseSchema,
      }
    }));

    const generatedData = JSON.parse(response.text);

    // Save to DB
    try {
      concept = await withRetry(() => prisma.concept.create({
        data: {
          name: slug.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase()),
          slug,
          pdb_id: generatedData.pdb_id || null,
          explanation: generatedData.explanation,
          how_it_works: generatedData.how_it_works,
          key_facts: generatedData.key_facts,
          category: generatedData.category,
          related_concepts: generatedData.related_concepts || []
        }
      }));
    } catch (dbErr) {
      if (dbErr.code === 'P2002') {
        // Race condition: another request just created it.
        concept = await withRetry(() => prisma.concept.findUnique({ where: { slug } }));
        if (concept) return res.json(concept);
      }
      throw dbErr;
    }

    res.json(concept);
  } catch (error) {
    console.error("Error generating concept:", error);
    
    // Safely extract error message since Prisma sometimes throws ErrorEvents
    let errMsg = error.message;
    if (!errMsg && error.type === 'error' && error.target) {
      errMsg = "Database WebSocket connection dropped (Network Error).";
    }
    
    res.status(500).json({ 
      error: `Generation Failed: ${errMsg || 'An unexpected server error occurred.'}. Please check your internet connection and try again.` 
    });
  }
});

if (!process.env.VERCEL) {
  app.listen(PORT, '127.0.0.1', () => {
    console.log(`Backend server running on http://127.0.0.1:${PORT}`);
  });

  // Force event loop to stay alive just in case Node exits prematurely
  setInterval(() => {
    console.log('Keep-alive ping');
  }, 10000);
}

module.exports = app;
