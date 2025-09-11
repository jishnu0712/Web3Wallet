import { Wallet } from "ethers";
import db from "../config/db.js";

export async function createUserWallet(userId) {
  const wallet = Wallet.createRandom();

  await db.query(
    `INSERT INTO user_wallets (user_id, address, private_key)
     VALUES ($1, $2, $3)
     ON CONFLICT (user_id) DO NOTHING`,
    [userId, wallet.address, wallet.privateKey]
  );

  return { address: wallet.address };
}

export async function getAllUserWallets() {
  const res = await db.query(`SELECT user_id, address FROM user_wallets`);
  return res.rows;
}
