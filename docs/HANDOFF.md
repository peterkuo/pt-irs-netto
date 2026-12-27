# pt-irs-netto 接手紀錄

## 專案定位與目前狀態（2026-12-28）

- **Slug / 資料夾**：`pt-irs-netto`（`C:\projects\webApp\pt-irs-netto`）
- **顯示名稱**：`PT 14-Month Net & IRS`（繁中：`葡萄牙 14 薪與 IRS Jovem 實領`）
- **地區分類**：**(A) 類硬法規／硬格式地區限定 App**，`data-region="PT"`（Portugal Continente 2025–2026 CIRS / OE 2025）
- **目前版本**：`v001 · Beta`（`version.js` = `v001`，頁首低調純文字 `v001 · Beta by TaiOne`）
- **UI 語系**：Beta 期雙語 `[pt, en]`（不支援語系回退 `en`），`#language` 收折進「？」頂端（R127）；摘除 `Beta` 轉正前須補齊全 18 語系 UI 與實機驗證。
- **發布狀態**：已完成開發、硬防線、獨立評審團 2.1 驗收與乾淨本機提交，**待 GH 發布員統一建倉、推送、啟用 Pages 與投遞 directory-queue**（嚴禁各開發對話各自執行 `gh repo create`）。

## 硬防線與評審團 2.1 驗收紀錄

- `node tools/icons.mjs` + `node tools/prepare-preview.mjs`：已產生幾何歐元／雙槓圖示與 `v001` 單檔離線版 `offline.html`。
- `node --test tools/verify.mjs`：**20 / 20 全數通過**（含 `LAW_META`、`Date.UTC` 跨年度測試、14 薪／Duodécimos 整數分守恆、餐費 €6/€10.20 門檻、2025 IRS Jovem 1–10 年與 55×IAS 上限、Mínimo de Existência、18 語 `directory-names.json`、R110/R127/SW 白名單）。
- `node ../webapp-kit/tools/stability-lint.mjs pt-irs-netto --strict`：**0 error(s), 0 warn(s)**。
- `node ../webapp-kit/tools/stability-smoke.mjs pt-irs-netto`：**8 / 8 關卡通過**。
- **獨立唯讀「評審團 2.1」實機截圖審查**：
  - 第 1 輪 `88 / 100`（發現 `@media print` 漏印 `[hidden]`、手機 `390×844` 預設膠囊截字與餐費雙欄錯位、`pt` 語系 3 處硬編碼英文）→ 當場修繕並重跑全套硬防線與重拍截圖。
  - 第 2 輪複驗：**`94 / 100`（7 / 7 合規底線全 Pass，零 P0 / P1）**；桌機 `1280×800` `shRatio=1.08`、手機 `390×844` `shRatio=1.24`/`1.43`、頂列高度雙端皆 `44px`、無水平溢位。
- **待實機項目**：iPhone Safari / Android Chrome 實機「加入主畫面」與列印預覽尚未在實體手機操作（列為正式發布後待實機）。

## 公開清單 18 語系一句話自然簡介草稿（R040）

- `en`: Estimate Portugal 14-month net pay, 11% Segurança Social, meal card limits, and 2025 IRS Jovem savings locally.
- `zh-TW`: 試算葡萄牙 14 薪實領、11% 社保、餐卡免稅額與 2025 IRS Jovem 減免，純本機運算不留紀錄。
- `zh-CN`: 试算葡萄牙 14 薪实领、11% 社保、餐卡免税额与 2025 IRS Jovem 减免，纯本地计算不留记录。
- `ja`: ポルトガルの14ヶ月給与手取り、社会保険11%、食事手当非課税枠、IRS Jovem減税をオフライン試算。
- `ko`: 포르투갈 14개월 실수령액, 사회보장 11%, 식대 비과세 한도 및 IRS Jovem 감면을 오프라인으로 계산합니다.
- `es`: Calcula el salario neto de 14 pagas en Portugal, 11 % de Seguridad Social, dietas exentas e IRS Jovem 2025.
- `pt`: Simule o salário líquido a 14 meses em Portugal, 11% de Segurança Social, subsídio de refeição e IRS Jovem 2025.
- `fr`: Estimez votre salaire net sur 14 mois au Portugal, 11 % de cotisations sociales, titres-restaurant et IRS Jovem.
- `de`: Berechne Portugals 14-Monats-Nettogehalt, 11 % Sozialabgaben, Essensgeld-Freibeträge und IRS Jovem 2025 offline.
- `it`: Calcola lo stipendio netto su 14 mensilità in Portogallo, 11% previdenza, buoni pasto esenti e IRS Jovem 2025.
- `ru`: Локальный расчёт нетто-зарплаты за 14 месяцев в Португалии, 11% соцвзносов, питания и льготы IRS Jovem 2025.
- `tr`: Portekiz 14 maaş net gelirini, %11 sosyal güvenliği, yemek kartı istisnasını ve 2025 IRS Jovem indirimini hesaplayın.
- `ar`: احسب صافي راتب ١٤ شهرًا في البرتغال واقتطاع ١١٪ وبدل الوجبات المعفى وإعفاء IRS Jovem محليًا.
- `hi`: पुर्तगाल के 14-माह नेट वेतन, 11% सोशल सिक्योरिटी, भोजन भत्ता छूट और 2025 IRS Jovem बचत की ऑफ़लाइन गणना करें।
- `bn`: পর্তুগালের ১৪-মাসের নিট বেতন, ১১% সোশ্যাল সিকিউরিটি, খাবারের ভাতা ও ২০২৫ IRS Jovem সাশ্রয় অফলাইনে হিসাব করুন।
- `id`: Hitung gaji bersih 14 bulan Portugal, iuran sosial 11%, batas bebas pajak makan, dan IRS Jovem 2025 secara luring.
- `vi`: Tính lương net 14 tháng tại Bồ Đào Nha, 11% bảo hiểm xã hội, phụ cấp ăn miễn thuế và ưu đãi IRS Jovem 2025.
- `th`: คำนวณเงินเดือนสุทธิ 14 เดือนของโปรตุเกส ประกันสังคม 11% ค่าอาหารปลอดภาษี และลดหย่อน IRS Jovem 2025 แบบออฟไลน์

## GitHub 發布紀錄（GH 發布員）
- **發布時間**：2026-12-27T19:03:51.105Z
- **GitHub 儲存庫**：https://github.com/peterkuo/pt-irs-netto（Public，分支 `main`）
- **Pages 來源**：`main` 根目錄（`/`）
- **正式網址**：https://peterkuo.github.io/pt-irs-netto/
- **發布版號**：v001
- **公關佇列**：已透過 `publish-app.mjs pt-irs-netto --sync --queue` 投遞至 `webApps` 待合批收錄。
