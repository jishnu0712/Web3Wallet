import { ethers } from "ethers";
import db from "../config/db.js";

const provider = new ethers.JsonRpcProvider(process.env.INFURA_API_URL);
const masterWallet = new ethers.Wallet(process.env.MASTER_PRIVATE_KEY, provider);

// Send ETH (withdrawal)
export async function sendEth(to, amountEth) {
  try {
    const checksummed = ethers.getAddress(to);
    const tx = await masterWallet.sendTransaction({
      to: checksummed,
      value: ethers.parseEther(amountEth)
    });
    await tx.wait();
    return tx.hash;
  } catch (err) {
    throw new Error(`Invalid withdraw address: ${to}`);
  }
}

// Check balance
export async function checkBalance(address) {
  const checksummed = ethers.getAddress(address);
  const balance = await provider.getBalance(checksummed);
  return ethers.formatEther(balance);
}

// Deposit listener (checks each new block)
export function startDepositListener() {
  provider.on("block", async (blockNumber) => {
    const block = await provider.getBlock(blockNumber, true);
    if (!block?.transactions) return;

    // pull latest wallets each block
    const res = await db.query(`SELECT user_id, address FROM user_wallets`);
    const wallets = res.rows;

    console.log(block.prefetchedTransactions, 'block.transactions');
    console.log(wallets, 'wallets');

    for (let tx of block.prefetchedTransactions) {
      for (let { user_id, address } of wallets) {
        if (tx.to && tx.to.toLowerCase() === address.toLowerCase()) {
          console.log(
            `💰 Deposit detected for ${user_id}: ${ethers.formatEther(tx.value)} ETH (tx: ${tx.hash})`
          );

          await db.query(
            `INSERT INTO deposits(user_id, tx_hash, amount, address)
             VALUES($1, $2, $3, $4)
             ON CONFLICT (tx_hash) DO NOTHING`,
            [user_id, tx.hash, ethers.formatEther(tx.value), address.toLowerCase()]
          );
        }
      }
    }
  });
}
