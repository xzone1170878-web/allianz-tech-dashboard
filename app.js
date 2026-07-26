
let holdings = [];
let quoteMap = new Map();
let lastUpdated = null;

const $ = s => document.querySelector(s);
const fmt = (n, digits=2) => n == null ? "—" : Number(n).toLocaleString("zh-TW", {minimumFractionDigits:digits, maximumFractionDigits:digits});
const signClass = n => n > 0 ? "up" : n < 0 ? "down" : "flat";
const signed = (n, suffix="") => n == null ? "—" : `${n > 0 ? "+" : ""}${fmt(n)}${suffix}`;

async function loadHoldings() {
  const response = await fetch("/api/holdings", { cache: "no-store" });
  const data = await response.json();
  if (!response.ok || !Array.isArray(data.holdings)) {
    throw new Error(data.detail || data.error || "持股資料格式錯誤");
  }
  holdings = data.holdings;
  $("#asOf").textContent = data.asOf;
  $("#count").textContent = `${holdings.length} 檔`;
  $("#weightSum").textContent = `${fmt(holdings.reduce((s,h)=>s+h.weight,0))}%`;
}

async function refreshQuotes() {
  const button = $("#refresh");
  button.disabled = true;
  button.textContent = "更新中…";
  try {
    const symbols = holdings.map(h => `${h.market}_${h.symbol}.tw`).join(",");
    const response = await fetch(`/api/quotes?symbols=${encodeURIComponent(symbols)}`);
    const data = await response.json();
    if (!response.ok) throw new Error(data.detail || data.error);
    quoteMap = new Map(data.quotes.map(q => [q.symbol, q]));
    lastUpdated = new Date(data.updatedAt);
    $("#dot").className = "ok";
    $("#statusText").textContent = `已更新 ${lastUpdated.toLocaleTimeString("zh-TW")}`;
  } catch (e) {
    $("#dot").className = "bad";
    $("#statusText").textContent = "行情暫時中斷";
    console.error(e);
  } finally {
    button.disabled = false;
    button.textContent = "立即更新";
    render();
  }
}

function dataRows() {
  const keyword = $("#search").value.trim().toLowerCase();
  const rows = holdings.map(h => {
    const q = quoteMap.get(h.symbol) || {};
    const contribution = q.changePct == null ? null : h.weight / 100 * q.changePct;
    return {...h, ...q, contribution};
  }).filter(r => !keyword || r.name.toLowerCase().includes(keyword) || r.symbol.includes(keyword));

  const sort = $("#sort").value;
  rows.sort((a,b) => {
    if (sort === "changeDesc") return (b.changePct ?? -999) - (a.changePct ?? -999);
    if (sort === "changeAsc") return (a.changePct ?? 999) - (b.changePct ?? 999);
    if (sort === "contribution") return Math.abs(b.contribution ?? 0) - Math.abs(a.contribution ?? 0);
    return b.weight - a.weight;
  });
  return rows;
}

function render() {
  const rows = dataRows();
  $("#rows").innerHTML = rows.map(r => `
    <tr>
      <td><strong>${r.name}</strong><div class="symbol">${r.symbol}</div></td>
      <td><span class="badge">${r.market === "tse" ? "上市" : "上櫃"}</span></td>
      <td>${fmt(r.weight)}%</td>
      <td>${fmt(r.last)}</td>
      <td class="${signClass(r.change)}">${signed(r.change)}</td>
      <td class="${signClass(r.changePct)}">${signed(r.changePct, "%")}</td>
      <td class="${signClass(r.contribution)}">${signed(r.contribution, " 個百分點")}</td>
      <td>${r.time || "—"}</td>
    </tr>`).join("");

  const known = holdings.map(h => {
    const q = quoteMap.get(h.symbol);
    return q?.changePct == null ? null : h.weight / 100 * q.changePct;
  }).filter(v => v != null);
  const move = known.length ? known.reduce((a,b)=>a+b,0) : null;
  const el = $("#portfolioMove");
  el.textContent = signed(move, "%");
  el.className = signClass(move);
}

$("#refresh").addEventListener("click", refreshQuotes);
$("#search").addEventListener("input", render);
$("#sort").addEventListener("change", render);

try {
  await loadHoldings();
  render();
  await refreshQuotes();
  setInterval(refreshQuotes, 10000);
} catch (error) {
  console.error(error);
  $("#dot").className = "bad";
  $("#statusText").textContent = "持股資料載入失敗";
  $("#rows").innerHTML = `<tr><td colspan="8" style="text-align:center;padding:28px;color:#ff9b9b">
    載入失敗：${error.message}
  </td></tr>`;
}
