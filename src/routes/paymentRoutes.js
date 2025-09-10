import express from "express";
import { createUserWallet } from "../services/walletService.js";
import { sendEth, checkBalance } from "../services/ethService.js";

const router = express.Router();

// Create wallet for new user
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

// Withdraw ETH
router.post("/withdraw", async (req, res) => {
  const { to, amount } = req.body;
  try {
    const txHash = await sendEth(to, amount);
    res.json({ txHash });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
