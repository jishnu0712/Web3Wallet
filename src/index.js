import express from "express";
import dotenv from "dotenv";
import paymentRoutes from "./routes/paymentRoutes.js";
import { startDepositListener } from "./services/ethService.js";
import { getAllUserWallets } from "./services/walletService.js"; // helper to fetch deposit addresses from DB

dotenv.config();
const app = express();
app.use(express.json());

// Routes
app.use("/api/payments", paymentRoutes);

const PORT = process.env.PORT || 4000;
app.listen(PORT, async () => {
  console.log(`🚀 Server running on port ${PORT}`);

  // Start blockchain deposit listener
  const userWallets = await getAllUserWallets();
  startDepositListener(userWallets);
});
