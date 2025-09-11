// CREATE TABLE users (
//   id SERIAL PRIMARY KEY,
//   address TEXT UNIQUE NOT NULL,
//   private_key TEXT NOT NULL,
//   balance NUMERIC DEFAULT 0
// );

// CREATE TABLE deposits (
//     id SERIAL PRIMARY KEY,
//     user_id VARCHAR(100) NOT NULL,
//     tx_hash VARCHAR(66) UNIQUE NOT NULL,       -- Ethereum tx hash (0x + 64 hex)
//     address VARCHAR(42) NOT NULL,              -- deposit wallet address
//     amount NUMERIC(36, 18) NOT NULL,           -- ETH amount (supports up to 18 decimals)
//     created_at TIMESTAMP DEFAULT NOW(),
//     updated_at TIMESTAMP DEFAULT NOW()
// );

// CREATE TABLE user_wallets (
//     id SERIAL PRIMARY KEY,
//     user_id VARCHAR(255) NOT NULL UNIQUE,
//     address VARCHAR(255) NOT NULL UNIQUE,
//     private_key TEXT NOT NULL,
//     created_at TIMESTAMP DEFAULT NOW()
// );



import pg from "pg";
import dotenv from "dotenv";

dotenv.config();

const { Pool } = pg;

const db = new Pool({
  connectionString: process.env.DATABASE_URL,
});

db.connect()
  .then(() => console.log("✅ Connected to Postgres"))
  .catch((err) => console.error("❌ DB connection error:", err));

export default db;
