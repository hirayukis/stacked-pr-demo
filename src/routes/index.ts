import { Router } from "express";

const router = Router();

// Mock AI responses — hardcoded, no real product data integration
const MOCK_RESPONSES = [
  "I recommend the Wireless Noise-Cancelling Headphones. Great sound quality!",
  "You might like the Ergonomic Office Chair. Very popular this month.",
  "Check out our Running Shoes — customers love them for daily workouts.",
  "The Smart Coffee Maker is a best-seller. Brews in under 3 minutes!",
  "I suggest looking at the Portable Bluetooth Speaker. It's on sale now.",
];

router.post("/api/chat", (req, res) => {
  const { message } = req.body as { message?: string };
  if (!message || message.trim() === "") {
    res.status(400).json({ error: "message is required" });
    return;
  }

  // TODO: Replace with real product search and grounded responses
  const reply = MOCK_RESPONSES[Math.floor(Math.random() * MOCK_RESPONSES.length)];
  res.json({ reply });
});

export default router;
