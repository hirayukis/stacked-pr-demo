const form = document.getElementById("chat-form");
const input = document.getElementById("chat-input");
const window_ = document.getElementById("chat-window");

function addMsg(text, role) {
  const div = document.createElement("div");
  div.className = `msg ${role}`;
  div.textContent = text;
  window_.appendChild(div);
  window_.scrollTop = window_.scrollHeight;
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const message = input.value.trim();
  if (!message) return;

  addMsg(message, "user");
  input.value = "";
  form.querySelector("button").disabled = true;

  // TODO: 実商品データを検索してから応答するよう L3 で置き換え
  const res = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message }),
  });
  const { reply } = await res.json();
  addMsg(reply, "assistant");
  form.querySelector("button").disabled = false;
  input.focus();
});
