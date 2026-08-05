const express = require("express");
const app = express();

app.use(express.json());
app.use(express.static("public"));

// 商品検索API: GET /api/products/search?q=...
const searchRouter = require("./routes/search");
app.use("/api/products/search", searchRouter);

// モックAIチャット（初期状態: ランダム固定返答）
const MOCK_REPLIES = [
  "Wireless Headphones はいかがでしょうか？音質抜群です。",
  "Ergonomic Chair が今月の人気商品です。",
  "Running Shoes は毎日のトレーニングに最適ですよ。",
  "Smart Coffee Maker は3分で淹れられます！",
];

app.post("/api/chat", (req, res) => {
  const { message } = req.body;
  if (!message?.trim()) {
    return res.status(400).json({ error: "message is required" });
  }
  // TODO: 実データで応答するよう後のレイヤーで置き換え
  const reply = MOCK_REPLIES[Math.floor(Math.random() * MOCK_REPLIES.length)];
  res.json({ reply });
});

app.listen(3000, () => console.log("http://localhost:3000"));
