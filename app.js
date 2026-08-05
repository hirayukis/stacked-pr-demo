const express = require("express");
const app = express();

app.use(express.json());
app.use(express.static("public"));

// 商品検索API: GET /api/products/search?q=...
const searchRouter = require("./routes/search");
app.use("/api/products/search", searchRouter);

const { searchProducts } = require("./data/products");

app.post("/api/chat", (req, res) => {
  const { message } = req.body;
  if (!message?.trim()) {
    return res.status(400).json({ error: "message is required" });
  }

  // 実データで検索して応答を組み立てる
  const results = searchProducts(message);
  const reply =
    results.length > 0
      ? `「${results[0].name}」(¥${results[0].price.toLocaleString()}) はいかがでしょうか？` +
        (results.length > 1 ? `他に ${results.length - 1} 件見つかりました。` : "")
      : "ご希望に合う商品が見つかりませんでした。別のキーワードをお試しください。";

  res.json({ reply, results });
});

app.listen(3000, () => console.log("http://localhost:3000"));
