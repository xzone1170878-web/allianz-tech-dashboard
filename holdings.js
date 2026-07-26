
const DATA = {
  "fund": "安聯台灣科技基金",
  "asOf": "2026-06-30",
  "sourceNote": "最新季底完整持股揭露；非基金經理人盤中即時庫存。",
  "holdings": [
    {
      "symbol": "2344",
      "market": "tse",
      "name": "華邦電",
      "weight": 7.44
    },
    {
      "symbol": "6223",
      "market": "otc",
      "name": "旺矽",
      "weight": 7.32
    },
    {
      "symbol": "2330",
      "market": "tse",
      "name": "台積電",
      "weight": 6.37
    },
    {
      "symbol": "2327",
      "market": "tse",
      "name": "國巨*",
      "weight": 5.65
    },
    {
      "symbol": "6274",
      "market": "tse",
      "name": "台燿",
      "weight": 5.38
    },
    {
      "symbol": "2383",
      "market": "tse",
      "name": "台光電",
      "weight": 5.34
    },
    {
      "symbol": "6515",
      "market": "tse",
      "name": "穎崴",
      "weight": 4.49
    },
    {
      "symbol": "3443",
      "market": "tse",
      "name": "創意",
      "weight": 4.48
    },
    {
      "symbol": "2303",
      "market": "tse",
      "name": "聯電",
      "weight": 4.24
    },
    {
      "symbol": "3017",
      "market": "tse",
      "name": "奇鋐",
      "weight": 3.09
    },
    {
      "symbol": "3037",
      "market": "tse",
      "name": "欣興",
      "weight": 2.81
    },
    {
      "symbol": "5274",
      "market": "otc",
      "name": "信驊",
      "weight": 2.81
    },
    {
      "symbol": "2308",
      "market": "tse",
      "name": "台達電",
      "weight": 2.77
    },
    {
      "symbol": "2408",
      "market": "tse",
      "name": "南亞科",
      "weight": 2.66
    },
    {
      "symbol": "3264",
      "market": "otc",
      "name": "欣銓",
      "weight": 2.59
    },
    {
      "symbol": "2368",
      "market": "tse",
      "name": "金像電",
      "weight": 2.41
    },
    {
      "symbol": "8358",
      "market": "otc",
      "name": "金居",
      "weight": 2.4
    },
    {
      "symbol": "5289",
      "market": "otc",
      "name": "宜鼎",
      "weight": 2.13
    },
    {
      "symbol": "3665",
      "market": "tse",
      "name": "貿聯-KY",
      "weight": 1.97
    },
    {
      "symbol": "2404",
      "market": "tse",
      "name": "漢唐",
      "weight": 1.95
    },
    {
      "symbol": "3661",
      "market": "tse",
      "name": "世芯-KY",
      "weight": 1.66
    },
    {
      "symbol": "6531",
      "market": "tse",
      "name": "愛普*",
      "weight": 1.54
    },
    {
      "symbol": "3711",
      "market": "tse",
      "name": "日月光投控",
      "weight": 1.46
    },
    {
      "symbol": "2345",
      "market": "tse",
      "name": "智邦",
      "weight": 1.4
    },
    {
      "symbol": "6669",
      "market": "tse",
      "name": "緯穎",
      "weight": 1.39
    },
    {
      "symbol": "3481",
      "market": "tse",
      "name": "群創",
      "weight": 1.31
    },
    {
      "symbol": "5536",
      "market": "otc",
      "name": "聖暉*",
      "weight": 1.11
    }
  ]
};

export default function handler(req, res) {
  res.setHeader("Cache-Control", "public, s-maxage=3600, stale-while-revalidate=86400");
  res.status(200).json(DATA);
}
