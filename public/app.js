const form = document.getElementById("chat-form");
const input = document.getElementById("chat-input");
const window_ = document.getElementById("chat-window");
const resultsEl = document.getElementById("search-results");

function addMsg(text, role) {
  const div = document.createElement("div");
  div.className = `msg ${role}`;
  div.textContent = text;
  window_.appendChild(div);
  window_.scrollTop = window_.scrollHeight;
}

function renderResults(results) {
  if (results.length === 0) {
    resultsEl.innerHTML = `<p class="empty-state">該当商品が見つかりませんでした。</p>`;
  } else {
    resultsEl.innerHTML = `
      <h3>🔍 検索結果 (${results.length}件)</h3>
      <div class="result-grid">
        ${results.map((p) => `
          <div class="result-card">
            <div class="icon">${p.emoji}</div>
            <div class="name">${p.name}</div>
            <div class="price">¥${p.price.toLocaleString()}</div>
          </div>`).join("")}
      </div>`;
  }
  resultsEl.hidden = false;
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const message = input.value.trim();
  if (!message) return;

  addMsg(message, "user");
  input.value = "";
  const btn = form.querySelector("button");
  btn.disabled = true;

  // ローディング表示
  resultsEl.innerHTML = `<p class="loading">検索中...</p>`;
  resultsEl.hidden = false;

  try {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message }),
    });
    if (!res.ok) throw new Error("サーバーエラー");
    const { reply, results } = await res.json();
    addMsg(reply, "assistant");
    renderResults(results ?? []);
  } catch {
    addMsg("エラーが発生しました。もう一度お試しください。", "assistant");
    resultsEl.hidden = true;
  } finally {
    btn.disabled = false;
    input.focus();
  }
});
