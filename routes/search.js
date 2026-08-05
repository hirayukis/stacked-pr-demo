const express = require("express");
const { searchProducts } = require("../data/products");

const router = express.Router();

// GET /api/products/search?q=headphones
router.get("/", (req, res) => {
  const q = (req.query.q ?? "").trim();
  if (!q) return res.status(400).json({ error: "q is required" });

  const results = searchProducts(q);
  res.json({ query: q, results });
});

module.exports = router;
