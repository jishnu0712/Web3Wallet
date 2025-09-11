import express from "express";
import { ethers } from "ethers"; // ✅ FIXED import
import { createUserWallet } from "../services/walletService.js";
import { sendEth, checkBalance } from "../services/ethService.js";

const router = express.Router();

// Create wallet
router.post("/wallet/:userId", async (req, res) => {
  const { userId } = req.params;
  const wallet = await createUserWallet(userId);
  res.json(wallet);
});

// Check balance
router.get("/balance/:address", async (req, res) => {
  const { address } = req.params;
  const balance = await checkBalance(address);
  res.json({ address, balance });
});

// Withdraw
router.post("/withdraw", async (req, res) => {
  const { to, amount } = req.body;
  try {
    const txHash = await sendEth(to, amount);
    res.json({ txHash });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Test transfer (from arbitrary private key)
router.post("/test-transfer", async (req, res) => {
  const { fromPrivateKey, to, amount } = req.body;
  try {
    const provider = new ethers.JsonRpcProvider(process.env.RPC_URL);
    const tempWallet = new ethers.Wallet(fromPrivateKey, provider);

    const tx = await tempWallet.sendTransaction({
      to,
      value: ethers.parseEther(amount.toString())
    });

    await tx.wait();
    res.json({ from: tempWallet.address, to, amount, txHash: tx.hash });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
