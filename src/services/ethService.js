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


// Check balance of any address
export async function checkBalance(address) {
  try {
    // throws if invalid
    const checksummed = ethers.getAddress(address);
    const balance = await provider.getBalance(checksummed);
    return ethers.formatEther(balance);
  } catch (err) {
    throw new Error(`Invalid address: ${address}`);
  }
}
