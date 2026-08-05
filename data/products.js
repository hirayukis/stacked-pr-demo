// 商品カタログ — シードデータ
const PRODUCTS = [
  { id: 1, name: "Wireless Headphones",  category: "audio",     price: 12800, emoji: "🎧" },
  { id: 2, name: "Ergonomic Chair",       category: "furniture", price: 45000, emoji: "🪑" },
  { id: 3, name: "Running Shoes",         category: "sports",    price: 8500,  emoji: "👟" },
  { id: 4, name: "Smart Coffee Maker",    category: "kitchen",   price: 19800, emoji: "☕" },
  { id: 5, name: "Portable Speaker",      category: "audio",     price: 6800,  emoji: "🔊" },
  { id: 6, name: "Standing Desk",         category: "furniture", price: 68000, emoji: "🖥️" },
  { id: 7, name: "Yoga Mat",              category: "sports",    price: 3200,  emoji: "🧘" },
  { id: 8, name: "Electric Kettle",       category: "kitchen",   price: 4500,  emoji: "🫖" },
];

// 商品名・カテゴリをキーワードで絞り込む
function searchProducts(query) {
  const q = query.toLowerCase();
  return PRODUCTS.filter(
    (p) => p.name.toLowerCase().includes(q) || p.category.includes(q)
  );
}

module.exports = { PRODUCTS, searchProducts };
