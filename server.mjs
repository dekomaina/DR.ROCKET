import express from "express";
import dotenv from "dotenv";
dotenv.config();
const app = express();
app.use(express.json());
app.post("/add_coin", async (req, res) => {
  const { wallet, coins, ts } = req.body || {};
  console.log("add_coin:", { wallet, coins, ts });
  // TODO: Execute Dojo system here using sozo or starknet.js
  res.json({ ok: true, received: { wallet, coins, ts } });
});
const PORT = process.env.PORT || 8787;
app.listen(PORT, () => console.log(`Relayer listening on :${PORT}`));