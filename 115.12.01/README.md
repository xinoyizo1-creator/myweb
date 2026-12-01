# 拾光創藝｜文化創意產業學系

以純 HTML、CSS、JavaScript 製作的響應式文創系形象網站，含繁體中文首頁、學系介紹、學習亮點、系上日常與榮譽牆。

## 本機預覽

可直接以瀏覽器開啟 `index.html`。也可以用 Python 提供靜態預覽：

```sh
python -m http.server 8000
```

接著開啟 `http://localhost:8000`。

## 編輯榮譽牆

在 `script.js` 開頭修改 `awards` 陣列。每筆作品包含編號、名稱、類別、獎項、年度、作者、圖片、圖片替代文字與作品簡介。類別選項由 HTML 中 `.filter-chip` 的 `data-filter` 對應；搜尋會比對作品名稱、獎項、作者、年度及簡介。

展示用名單是虛構範例，不代表任何學校或學生的真實得獎紀錄。正式上線前，請以經確認並取得必要公開授權的作品資料、作者署名與照片取代，並編輯首頁校名、聯絡方式及社群連結。示範照片由 Unsplash 遠端載入；若上線時改用自己的圖片，請一併確認素材授權。

## 發佈至 GitHub

建立 GitHub repository 後，在本資料夾執行：

```sh
git init
git add .
git commit -m "Build Shiguang creative department website"
git branch -M main
git remote add origin https://github.com/你的帳號/你的repository.git
git push -u origin main
```

## 部署至 Render

1. 在 Render 選擇 **New → Blueprint**，連結上述 GitHub repository。
2. Render 會讀取 `render.yaml`，建立名為 `shiguang-cci` 的靜態網站。
3. 首次部署完成後會取得 `.onrender.com` 網址；往後推送至 `main` 時會自動重新部署。

也可在 Render 選 **New → Static Site** 手動建立服務，將 publish directory 設成 `.`，不需 build command。
