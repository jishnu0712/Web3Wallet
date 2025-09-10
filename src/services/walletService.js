import { Wallet } from "ethers";
import { Pool } from "pg";
import db from "../config/db.js";

export async function createUserWallet(userId) {
  const wallet = Wallet.createRandom() 

  // store encrypted private key in DB (simple: plain text for POC)
  await db.query(
    "INSERT INTO users (id, address, private_key) VALUES ($1, $2, $3) ON CONFLICT (id) DO NOTHING",
    [userId, wallet.address, wallet.privateKey]
  );

  return { address: wallet.address };
}
