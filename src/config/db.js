// CREATE TABLE users (
//   id SERIAL PRIMARY KEY,
//   address TEXT UNIQUE NOT NULL,
//   private_key TEXT NOT NULL,
//   balance NUMERIC DEFAULT 0
// );


import pg from "pg";
import dotenv from "dotenv";

dotenv.config();

const { Pool } = pg;

const db = new Pool({
  connectionString: process.env.DATABASE_URL,
});

// optional: quick test
db.connect()
  .then(() => console.log("✅ Connected to Postgres"))
  .catch((err) => console.error("❌ DB connection error:", err));

export default db;
