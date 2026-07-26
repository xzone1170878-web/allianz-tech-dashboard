
import fs from "node:fs/promises";
import path from "node:path";

export default async function handler(req, res) {
  try {
    const raw = await fs.readFile(path.join(process.cwd(), "data", "holdings.json"), "utf8");
    res.setHeader("Cache-Control", "public, s-maxage=3600, stale-while-revalidate=86400");
    res.status(200).json(JSON.parse(raw));
  } catch (error) {
    res.status(500).json({ error: "無法讀取持股資料", detail: error.message });
  }
}
