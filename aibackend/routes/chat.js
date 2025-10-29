// routes/chat.js
import express from "express";
import { getTherapyResponse } from "../services/mistralservice.js";

const router = express.Router();

router.post("/", async (req, res) => {
  const { message } = req.body;
  if (!message) return res.status(400).json({ error: "Message is required." });

  const reply = await getTherapyResponse(message);
  res.json({ reply });
});

export default router;
