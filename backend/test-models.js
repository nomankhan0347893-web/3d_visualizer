require('dotenv').config({ override: true });
const { GoogleGenAI } = require('@google/genai');

async function run() {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  const models = await ai.models.list();
  
  for await (const m of models) {
    if (!m.name.includes("flash") && !m.name.includes("pro")) continue;
    const modelName = m.name.replace("models/", "");
    console.log("Testing:", modelName);
    try {
      const response = await ai.models.generateContent({
        model: modelName,
        contents: "Say hello",
      });
      console.log(`SUCCESS: ${modelName} ->`, response.text);
      return; // Stop on first success
    } catch (e) {
      console.log(`FAILED: ${modelName} ->`, e.message);
    }
  }
}
run().catch(console.error);
