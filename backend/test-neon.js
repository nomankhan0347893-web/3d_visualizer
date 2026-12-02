const { Pool } = require('@neondatabase/serverless');
require('dotenv').config({ override: true });

async function test() {
  const pool = new Pool({ connectionString: process.env.DATABASE_URL });
  try {
    const client = await pool.connect();
    const res = await client.query('SELECT 1 as val');
    console.log("Success! val =", res.rows[0].val);
    client.release();
  } catch (e) {
    console.error("Error connecting:", e);
  }
}
test();
