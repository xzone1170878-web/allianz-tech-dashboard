
function num(v) {
  if (v === undefined || v === null || v === "" || v === "-") return null;
  const n = Number(String(v).replaceAll(",", ""));
  return Number.isFinite(n) ? n : null;
}

export default async function handler(req, res) {
  try {
    const symbols = String(req.query.symbols || "").split(",").filter(Boolean);
    if (!symbols.length) return res.status(200).json({ updatedAt: new Date().toISOString(), quotes: [] });

    const ex_ch = symbols.join("|");
    const url = `https://mis.twse.com.tw/stock/api/getStockInfo.jsp?ex_ch=${encodeURIComponent(ex_ch)}&json=1&delay=0`;
    const response = await fetch(url, {
      headers: {
        "User-Agent": "Mozilla/5.0",
        "Referer": "https://mis.twse.com.tw/"
      },
      signal: AbortSignal.timeout(8000)
    });
    if (!response.ok) throw new Error(`行情服務 HTTP ${response.status}`);
    const payload = await response.json();

    const quotes = (payload.msgArray || []).map(q => {
      const previousClose = num(q.y);
      const last = num(q.z) ?? num(q.b?.split("_")?.[0]) ?? num(q.a?.split("_")?.[0]);
      const change = last !== null && previousClose !== null ? last - previousClose : null;
      const changePct = change !== null && previousClose ? change / previousClose * 100 : null;
      return {
        symbol: q.c, name: q.n, market: q.ex, last, previousClose,
        open: num(q.o), high: num(q.h), low: num(q.l), volume: num(q.v),
        time: q.t || null, change, changePct
      };
    });

    res.setHeader("Cache-Control", "no-store");
    res.status(200).json({ updatedAt: new Date().toISOString(), quotes });
  } catch (error) {
    res.status(502).json({
      error: "暫時無法取得行情",
      detail: error.message,
      updatedAt: new Date().toISOString(),
      quotes: []
    });
  }
}
