const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false
  }
});

async function test() {
  console.log("Connecting...");
  try {
    const res = await pool.query('SELECT NOW()');
    console.log("Success:", res.rows);
  } catch (err) {
    console.error("Error:", err);
  }
  process.exit(0);
}

test();
