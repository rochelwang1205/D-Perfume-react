# D'Perfume

[**Live Demo**](https://rochelwang1205.github.io/D-Perfume-react/)

香水電商的前端練習作品，原本是 2024 六角學院 React 框架專題班的個人申請考核。使用者可以瀏覽商品、依分類篩選、收藏商品，以及加入購物車。

商品資料來自六角學院的公開課程 API。收藏與購物車存在瀏覽器的 `localStorage`。

## 頁面

| 路徑 | 內容 |
| --- | --- |
| `/` | 首頁 |
| `/product` | 商品列表，有分類與分頁 |
| `/wishlist` | 收藏清單 |
| `/cart` | 購物車，可以調整數量，沒有結帳功能 |
| `/login`、`/blog`、`/contact` | 尚未完成 |

## 技術

React 19、React Router 7、Bootstrap 5、Lucide 圖示、Vite。測試使用 Vitest 與 Testing Library。

## 開始使用

需要 Node.js 22.22.2 以上（22.x），或 24.15 以上。

```bash
npm install
npm run dev
```

| 指令 | 用途 |
| --- | --- |
| `npm run dev` | 啟動開發伺服器 |
| `npm run build` | 建置到 `dist/` |
| `npm run preview` | 在本機預覽建置結果 |
| `npm run lint` | 檢查程式碼 |
| `npm test` | 執行測試 |

## 部署

合併到 `main` 後，GitHub Actions 會測試、建置，再發佈到 `gh-pages` 分支。

GitHub Pages 沒有伺服器端路由，所以建置時會把 `index.html` 複製成 `404.html`，讓 `/product` 這類網址可以直接打開或重新整理。

## 專案結構

```
src/
├── assets/       logo
├── components/   導覽列、商品卡、訂閱區塊、頁尾
├── context/      收藏與購物車的狀態
├── hooks/        讀取商品、存取 localStorage
├── images/       首頁圖片
├── pages/        各頁面
└── test/         測試
```

## 里程碑

- 2024/11/24：商品卡、首頁細節、收藏功能（4 小時）
- 2024/11/22：GitHub Actions 與 GitHub Pages 設定，改寫成 React 和 Bootstrap 5（1.5 小時）
- 2024/11/21：環境設定、導覽列與頁面切換（2 小時）

## 參考資料

- [React + Vite 使用 GitHub Actions 部署到 GitHub Pages](https://vanessa7591.medium.com/react-vite-%E4%BD%BF%E7%94%A8github-action-%E9%83%A8%E5%B1%AC%E5%88%B0github-pages%E7%AD%86%E8%A8%98-9e1b7c010c59)
- [Storing and sharing data from a workflow](https://docs.github.com/en/actions/writing-workflows/choosing-what-your-workflow-does/storing-and-sharing-data-from-a-workflow)

## 作者

Rochel Wang：[GitHub](https://github.com/rochelwang1205)、[Frontend Mentor](https://www.frontendmentor.io/profile/rochelwang1205)、[Twitter](https://twitter.com/RochelWang4)
