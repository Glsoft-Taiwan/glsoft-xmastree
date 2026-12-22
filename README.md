# GLSOFT™ Merry Christmas — 手勢聖誕樹

GLSOFT 資旅科技的聖誕互動頁：WebGL 即時 3D 手勢聖誕樹（約 2,500 粒子＋1,800 裝飾＋5,000 星空），用手勢操控粒子爆裂與收回樹形。手機與電腦瀏覽器皆可開啟。

## 玩法

- 張開手掌：粒子爆裂散開
- 握拳／捏合：粒子收回聖誕樹形狀
- 觸控／滑鼠：滑動或拖曳旋轉、雙指或滾輪縮放
- 也可點畫面上的按鈕切換形態

## 環境需求

- 支援 WebGL 的現代瀏覽器（手機 Safari／Chrome 或電腦 Chrome／Edge 皆可）
- 攝影機為選用（手部追蹤用；影像只在本機瀏覽器處理），沒有攝影機也可按 NEXT FORM 切換形態

## 快速開始

```bash
npm install
npm run dev
```

瀏覽器開啟提示網址（預設 `http://localhost:5173`），允許攝影機權限即可開始。

正式建置：

```bash
npm run build
npm run preview
```

## 技術

- Vite + React + TypeScript
- Three.js / @react-three/fiber（WebGL），約 2,500 樹葉粒子＋1,800 裝飾＋5,000 星空
- MediaPipe Hands 手部追蹤

## 疑難排解

- 看不到畫面：更新瀏覽器並確認已啟用 WebGL／硬體加速。
- 手機攝影機無法開啟：請用 Safari 或 Chrome 直接開啟網址（LINE／FB 內建瀏覽器常擋攝影機），並允許攝影機權限；或按 NEXT FORM 切換形態。
- 手勢沒反應：確認攝影機權限已允許，且沒有其他分頁或程式佔用攝影機。
- 效能不佳：手機版已自動限制像素比並關閉 Bloom；仍卡頓時請關閉其他分頁或改用較新的裝置。

---

Powered by GLSOFT
