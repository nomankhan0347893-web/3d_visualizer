const { Pool, neonConfig } = require('@neondatabase/serverless');
const { PrismaNeon } = require('@prisma/adapter-neon');
const { PrismaClient } = require('@prisma/client');
const ws = require('ws');
neonConfig.webSocketConstructor = ws;

require('dotenv').config({ override: true });

async function test() {
  const connectionString = process.env.DATABASE_URL;
  const pool = new Pool({ connectionString });
  const adapter = new PrismaNeon(pool);
  const prisma = new PrismaClient({ adapter });

  try {
    const total = await prisma.concept.count();
    console.log("Success! Total concepts =", total);
  } catch (e) {
    console.error("Error connecting with Prisma:", e);
  } finally {
    await prisma.$disconnect();
  }
}
test();
