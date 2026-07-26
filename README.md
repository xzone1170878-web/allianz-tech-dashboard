# 修正版 Vercel 部署包

修正內容：
- 不再由 Vercel Function 讀取 `data/holdings.json`
- 持股資料直接內建在 `/api/holdings`
- 加入前端錯誤顯示，避免失敗時只看到空白
- 加入快取版本號，避免手機繼續使用舊版 JavaScript

## 更新部署
最簡單方式：
1. 將這個壓縮檔解壓縮。
2. 在原 GitHub repository 中刪除舊檔，再上傳本版本全部檔案。
3. GitHub 完成 Commit。
4. Vercel 通常會自動重新部署。
5. 等待 Deployment 顯示 Ready。
6. Android Chrome 重新整理網站；若仍是舊畫面，清除該網站的快取或用無痕模式開啟。

可直接測試：
- `https://你的網址.vercel.app/api/holdings`
應看到 JSON 持股資料。
- `https://你的網址.vercel.app/api/quotes?symbols=tse_2330.tw`
若這個網址報錯，代表公開行情端點遭阻擋，但持股名單仍應正常顯示。
