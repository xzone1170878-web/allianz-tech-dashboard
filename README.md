# Vercel 手機版部署包

本版本已改成 Vercel Functions 架構，不需要自行長時間執行 npm start。

## Android 部署建議
1. 將本資料夾內容上傳到 GitHub repository。
2. 登入 Vercel，選擇 Add New → Project。
3. 匯入該 GitHub repository。
4. Framework Preset 選 Other；其他欄位保持預設。
5. 按 Deploy。
6. 完成後會取得 `https://專案名稱.vercel.app` 網址。

## 使用
用 Android Chrome 開啟網址，右上角選單選「加到主畫面」或「安裝應用程式」。

## 限制
公開基金持股不是盤中實際庫存；盤中行情端點適合個人原型測試。正式公開使用應換成有授權的券商行情 API。
