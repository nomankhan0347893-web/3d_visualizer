require('dotenv').config({ override: true });
const { Pool, neonConfig } = require('@neondatabase/serverless');
const { PrismaNeon } = require('@prisma/adapter-neon');
const { PrismaClient } = require('@prisma/client');
const ws = require('ws');
neonConfig.webSocketConstructor = ws;

async function run() {
  const connectionString = process.env.DATABASE_URL;
  console.log("Testing with URL:", connectionString ? "DEFINED" : "UNDEFINED");
  const pool = new Pool({ connectionString });
  const adapter = new PrismaNeon(pool);
  const prisma = new PrismaClient({ adapter });
  
  try {
    const res = await prisma.concept.count();
    console.log("Count:", res);
  } catch(e) {
    console.error("Prisma Error:", e);
  }
}
run().catch(console.error);
