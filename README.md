# GLSOFT™ Merry Christmas — 手勢聖誕樹

GLSOFT 資旅科技的聖誕互動頁：819 萬粒子即時 3D 聖誕樹，用手勢操控粒子爆裂與收回樹形。

## 玩法

- 張開手掌：粒子爆裂散開
- 握拳／捏合：粒子收回聖誕樹形狀
- 移動手部：手部位置產生力場推開粒子
- 也可點畫面上的按鈕切換形態

## 環境需求

- 支援 WebGPU 的瀏覽器（建議 Chrome 113+ 或 Edge）
- 可用的攝影機（手部追蹤用；影像只在本機瀏覽器處理）
- 建議使用獨立顯卡以獲得流暢體驗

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
- Three.js / @react-three/fiber，WebGPU Compute Shader 驅動 819 萬粒子
- MediaPipe Hands 手部追蹤

## 疑難排解

- 看不到畫面：更新瀏覽器，或於 `chrome://flags/#enable-unsafe-webgpu` 啟用 WebGPU。
- 手勢沒反應：確認攝影機權限已允許，且沒有其他分頁或程式佔用攝影機。
- 效能不佳：縮小視窗、關閉其他吃 GPU 的分頁，筆電請強制使用獨顯。

---

Powered by GLSOFT
