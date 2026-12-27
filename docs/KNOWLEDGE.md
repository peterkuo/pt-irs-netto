# pt-irs-netto 專案知識庫

> 最後壓縮日期：2026-12-28
> 本檔為 `pt-irs-netto` 專案專屬知識（純標準 Markdown、隨專案 Git 保存，換任何 AI 皆可無痛接手；壓縮後建議 ≤ 150 行，不抄錄全域共通規範）。完整規則見 `../webapp-kit/docs/KNOWLEDGE.md`。

## ⚠️ 待裁決衝突／待確認是否過時

（目前無）

## 🎯 第一層：願景、憲法與真人原話（神聖不可動區）

> 僅在使用者明確拍板後才可增修或廢止；壓縮時不得自動刪除或改寫。任何 AI 接手前必先完整閱讀此區。

### 專案願景與「為什麼要做」
- 為在葡萄牙（Continente）工作或考慮移居的受薪族與年輕專業人士，提供 100% 本機離線、零誤差的「14 薪結構 × 餐費免稅額 × 2025 IRS Jovem」即時實領對照試算。

### 🏛️ 不可動憲法原則
- **(A) 類地區限定標示**：強制標記 `data-region="PT"` 與導出 `LAW_META`（`region`, `taxYear`, `effectiveFrom`, `reviewDue`, `authority`, `officialUrl`），過 `reviewDue` 顯示低調黃條但維持開放試算。
- **整數歐分零尾差守恆**：所有薪資、餐費、11% 社保與 IRS 運算以整數歐分進行，`annualNetCashCents + annualMealExemptCents === annualNetTotalCents` 且各月／雙獎金分配總和嚴格等於年總額。
- **零上傳隱私底線**：匿名數字試算全留本機，分享連結僅編碼 `#fragment` 數字參數，絕不夾帶個資或上傳伺服器。

### 🗣️ 真人關鍵原話摘錄（原汁原味保留，公開專案不含個資）
- `2026-12-27`：「真人比評審團更貴。減少真人的介入」——出廠前必完成硬防線全綠 ⇄ 獨立評審團 2.1（≥ 90 分且零 P0/P1）閉環。

## 💡 第二層：給人看的技術真相與決策依據（消滅 AI 黑盒）

- **2026-12-28｜IRS Jovem 僅免 IRS、不免 11% Segurança Social**：許多在葡外籍工作者誤以為 IRS Jovem 第 1 年 100% 免稅即全額實領，實務上受僱者 11% 社保仍須全額繳納，故介面將此條明確寫入開關副標與「？」說明。
- **2026-12-28｜Art. 12.º-B CIRS *englobamento* 與扣繳差異**：本計算機模擬的是**年度最終應納稅額模型**（依總應稅額決定邊際級距稅率，再依剩餘課稅比例計稅，並計入 Art. 25.º Dedução Específica 8.54×IAS = €4,462.15 與 Art. 70.º Mínimo de Existência €12,180），每月預扣（Retenção na Fonte）可能因雇主套用表微幅差幾歐元、隔年報稅多退少補。
- **2026-12-28｜Subsídio de Alimentação 11 個月口徑**：葡萄牙法定餐費補助僅於 11 個工作月發放（休假月不發），超過 €10.20/日（餐卡）或 €6.00/日（現金）部分同時計入 11% SS 與 IRS 稅基。
- **2026-12-28｜`pt` 語系與轉正路徑**：目前 `v001 · Beta` 採 `[pt, en]` 雙語與靜態無障礙 `aria-label`；日後摘除 `Beta` 轉正式版時須補齊全 18 語系 UI 與動態 `aria-label`。

## ⭐ 第三層：核心決策與踩坑解法（按重要度排序）

### 關鍵決策（為何這樣做）
- **2026-12-28｜`LAW_META` 固定於 `2025-2026`（`reviewDue: '2027-01-01'`）**：涵蓋 2025 年度所得（2026 年申報期），並以 `Date.UTC()` 比對 `reviewDue` 確保跨區無時差誤差。
- **2026-12-28｜手機預設雙分頁＋頂部即時摘要條 `.mobile-summary-strip`**：避免手機編輯薪資時盲調，無需切頁即可看見月實領、年實領與 IRS Jovem 省稅額；桌機 `≥ 920px` 自動展開為左右雙欄（`shRatio=1.08`）。

### 踩坑與解法（防重踩）
- **2026-12-28｜`@media print` 下 `.law-banner` 與隱藏明細被 `display: flex` 蓋掉 `[hidden]`**：將 R105 限縮為 `@media screen` 且本專案主面板改用 `.is-active`（不用 `[hidden]`）時，列印態會使 `[hidden]` 的 `#lawReviewBanner` 等被 `display: flex/grid` 蓋出。改回全域 `[hidden] { display: none !important; }` 並以 `app.js` `beforeprint`/`afterprint` 暫時展開 `#bracketsDetails`，同時達成 `stability-lint` 0 warn 與 A4 列印潔淨。
- **2026-12-28｜`390×844` 四欄預設膠囊截字與雙欄標籤換行錯位**：改 `.presets-row` 為彈性 `flex-wrap: wrap` 防截字、`.two-col-row` 加 `align-items: end` 使輸入框底線齊平、`.switch-input::before` 擴展 44px 透明熱區。

### 🚫 故意不做／已否決方案（Anti-Patterns）
- **2026-12-28｜不做澳門／亞速爾離島（Madeira / Açores）與獨立自僱 Recibos Verdes (Cat. B) 雙表混算**：首版專注葡萄牙本土（Continente）受僱 14 薪（Cat. A），避免與 Cat. B 係數混淆造成過載，後續可依需求另開切換。

## 📥 第四層：近期討論收件區（待壓縮）

（目前無未壓縮項目；已於 2026-12-28 首發收尾完成整理）
