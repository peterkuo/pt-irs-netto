'use strict';

const messages = {
  pt: {
    title: 'Salário Líquido 14 Meses & IRS 2026 (PT)',
    skipToMain: 'Ir para o simulador',
    appName: 'Salário Líquido & IRS 2026 (PT)',
    appSub: 'OE 2026 · CIRS 12,5%–48% · SS 11% · SMN 920 € · IAS 537,13 €',
    langLabel: 'Idioma',
    offlineSave: 'Versão offline',
    offlineTitle: 'Transferir ficheiro HTML autónomo offline',
    about: 'Sobre',
    close: 'Fechar',
    lawBadge: 'Portugal Continental · OE 2026 (1 Jan – 31 Dez 2026) · SMN 920 € · IAS 537,13 € · SS 11%',
    msAnnualNet: 'Líquido Anual',
    msMonthNet: 'Mês Trabalho',
    msIrs: 'IRS Anual',
    inputsHeading: 'Salário Bruto e Regras (2026)',
    resetBtn: 'Repor',
    presetSmn: '920 € SMN',
    presetMid: '2.000 €',
    presetSenior: '3.500 € Duod.',
    presetHigh: '8.000 € Solid.',
    lblGross: 'Salário Base Mensal (14×, €)',
    hintGross: 'Salário base mensal bruto em EUR (1–500000, sem separadores). Pago 14×/ano.',
    lblMealDaily: 'Subsídio Alimentação / Dia (€)',
    hintMealDaily: 'Isento 2026: 10,46 € (cartão) ou 6,15 € (dinheiro), 22 dias × 11 meses.',
    lblSchedule: 'Modalidade de Subsídios',
    sched14: '14× Normal (Férias/Natal)',
    sched50: '50% Duodécimos',
    sched100: '100% Duodécimos (12×)',
    lblMealType: 'Tipo de Subsídio Alimentação',
    mealCard: 'Cartão (10,46 € isento)',
    mealCash: 'Dinheiro (6,15 € isento)',
    mealNone: 'Sem subsídio',
    lblMarital: 'Situação Fiscal (Art. 69.º)',
    maritalSingle: 'Não casado / 2 titulares',
    maritalMarried1: 'Casado 1 titular (2×)',
    lblDeps: 'Dependentes (600 € cada)',
    hintDeps: 'Dedução fixa Art. 78.º-A CIRS: 600 €/ano por dependente (0–10).',
    saveToggle: 'Guardar neste navegador',
    clearSaved: 'Limpar dados',
    confirmClear: 'Confirmar?',
    cancelBtn: 'Cancelar',
    resultsHeading: 'Estimativa Líquida 2026 (14 Meses)',
    copyBtn: 'Copiar',
    csvBtn: 'Exportar CSV',
    shareBtn: 'Partilhar',
    printBtn: 'Imprimir A4',
    kpiAnnualNet: 'Líquido Total Anual',
    kpiMonthNet: 'Mês de Trabalho Líquido',
    kpiIrs: 'IRS Anual Estimado',
    kpiSs: 'Segurança Social (11%)',
    breakdownHeading: 'Detalhe Anual e Mensal (OE 2026)',
    rowBaseGross: 'Bruto Anual Base (14×)',
    rowMealExempt: 'Subsídio Alimentação Isento',
    rowMealTaxable: 'Excesso Alimentação Tributável',
    rowSsMonthly: 'SS Trabalhador / Empregador (mês)',
    rowDeducao: 'Dedução Específica (Art. 25.º)',
    rowTaxableInc: 'Rendimento Coletável IRS',
    rowBracketTax: 'IRS Escalões OE 2026 (Art. 68.º)',
    rowSolidarity: 'Taxa Solidariedade (Art. 68.º-A)',
    rowAnnualIrs: 'IRS Anual Líquido',
    rowSubsidyNet: 'Subsídio Férias / Natal (cada)',
    rowAvg12: 'Média Mensal Líquida (÷ 12)',
    rowEmployerCost: 'Custo Total Empregador (+23,75%)',
    rowMarginal: 'Escalão Marginal / Taxa Efetiva',
    stNormal: 'Escalões IRS OE 2026 (Continente), 11% SS e Dedução Específica aplicados.',
    stMinExist: 'Mínimo de Existência 2026 (12.880 € = 14× SMN 920 €) limita ou isenta o IRS.',
    stSolidarity: 'Taxa Adicional de Solidariedade (Art. 68.º-A) aplicada acima de 80.000 €.',
    errInvalidInput: 'Verifique o campo assinalado — introduza valores válidos sem separadores de milhar.',
    sourcesHeading: 'Base Legal (OE 2026) e Limites',
    caveatText: 'Simulação offline de liquidação anual de IRS (CIRS Art. 68.º Continente OE 2026: 9 escalões 12,5%–48%), Taxa de Solidariedade (Art. 68.º-A), 11% Segurança Social, Dedução Específica (4.587,09 € = 8,54× IAS 537,13 €), Mínimo de Existência (12.880 € = 14× SMN 920 €) e Subsídio de Alimentação (6,15 € / 10,46 €). Não substitui tabelas mensais de retenção na fonte nem inclui Madeira/Açores, IRS Jovem ou despesas dedutíveis.',
    aboutBody: 'Simulador 100% offline de salário líquido 14 meses e IRS 2026 em Portugal Continental, com aritmética exata em cêntimos (HALF_UP) para escalões OE 2026, TSU 11%/23,75%, SMN 920 € e IAS 537,13 €. Zero envio de dados.',
    browserUpdates: 'Atualizações automáticas online',
    checkUpdate: 'Verificar atualizações',
    checking: 'A verificar atualizações…',
    latest: 'Já está na versão mais recente.',
    updated: 'Atualizado — recarregue para aplicar.',
    updateFailed: 'Falha ao verificar atualizações (offline).',
    fixedVersion: 'Versão HTML offline autónoma (sem atualizações automáticas).',
    copied: 'Resumo copiado.',
    shared: 'Ligação limpa copiada.',
    csvDone: 'CSV exportado.',
    copyFailed: 'Área de transferência bloqueada — copie manualmente abaixo.',
    manualCopyLabel: 'Área de transferência bloqueada — copie o texto abaixo:',
    undoNotice: 'Valores atualizados.',
    undoBtn: 'Desfazer',
    conflictNotice: 'Os dados guardados foram alterados noutro separador.',
    reloadLatest: 'Recarregar recentes',
    overwriteSaved: 'Substituir guardados',
    corruptNotice: 'Os dados guardados no navegador estão corrompidos.',
    recoverDefaults: 'Recuperar',
    clearCorruptOnly: 'Limpar apenas corrompidos',
    resetInputsToo: 'Limpar e repor valores',
    clearFailedNotice: 'Não foi possível limpar o armazenamento — tente novamente.',
    retryClear: 'Tentar novamente',
    shareApp: "Compartilhar este app"
  },
  en: {
    title: 'PT 14-Month Net Salary & IRS 2026',
    skipToMain: 'Skip to calculator',
    appName: 'PT 14-Month Net & IRS 2026',
    appSub: 'OE 2026 · CIRS 12.5%–48% · SS 11% · SMN €920 · IAS €537.13',
    langLabel: 'Language',
    offlineSave: 'Offline version',
    offlineTitle: 'Download standalone single-file HTML',
    about: 'About',
    close: 'Close',
    lawBadge: 'Mainland Portugal · OE 2026 (1 Jan – 31 Dec 2026) · SMN €920 · IAS €537.13 · SS 11%',
    msAnnualNet: 'Annual Net',
    msMonthNet: 'Work Month',
    msIrs: 'Annual IRS',
    inputsHeading: 'Gross Salary & Rules (2026)',
    resetBtn: 'Reset',
    presetSmn: '€920 SMN',
    presetMid: '€2,000',
    presetSenior: '€3,500 Duod.',
    presetHigh: '€8,000 Solid.',
    lblGross: 'Monthly Base Gross (14×, €)',
    hintGross: 'Monthly gross base salary in EUR (1–500000, ungrouped). Paid 14×/yr.',
    lblMealDaily: 'Daily Meal Allowance (€)',
    hintMealDaily: '2026 tax-free cap: €10.46 (card) or €6.15 (cash), 22 days × 11 mo.',
    lblSchedule: 'Subsidy Payout Schedule',
    sched14: '14× Standard (Férias/Natal)',
    sched50: '50% Duodécimos',
    sched100: '100% Duodécimos (12×)',
    lblMealType: 'Meal Allowance Method',
    mealCard: 'Meal Card (€10.46 free)',
    mealCash: 'Cash (€6.15 free)',
    mealNone: 'No meal allowance',
    lblMarital: 'Tax Filing Status (Art. 69)',
    maritalSingle: 'Single / 2 earners',
    maritalMarried1: 'Married 1 earner (2×)',
    lblDeps: 'Dependents (€600 credit)',
    hintDeps: 'CIRS Art. 78-A fixed credit: €600/yr per dependent (0–10).',
    saveToggle: 'Save in this browser',
    clearSaved: 'Clear saved data',
    confirmClear: 'Confirm clear?',
    cancelBtn: 'Cancel',
    resultsHeading: '2026 Net Take-Home Estimate (14×)',
    copyBtn: 'Copy',
    csvBtn: 'Export CSV',
    shareBtn: 'Share',
    printBtn: 'Print A4',
    kpiAnnualNet: 'Annual Total Net',
    kpiMonthNet: 'Working Month Net',
    kpiIrs: 'Estimated Annual IRS',
    kpiSs: 'Segurança Social (11%)',
    breakdownHeading: 'Annual & Monthly Ledger (OE 2026)',
    rowBaseGross: 'Annual Base Gross (14×)',
    rowMealExempt: 'Tax-Free Meal Allowance',
    rowMealTaxable: 'Taxable Meal Excess',
    rowSsMonthly: 'Employee / Employer SS (mo.)',
    rowDeducao: 'Dedução Específica (Art. 25)',
    rowTaxableInc: 'IRS Taxable Income',
    rowBracketTax: 'OE 2026 Bracket IRS (Art. 68)',
    rowSolidarity: 'Solidarity Surcharge (Art. 68-A)',
    rowAnnualIrs: 'Net Annual IRS Due',
    rowSubsidyNet: 'Férias / Natal Subsidy (each)',
    rowAvg12: '12-Month Average Net',
    rowEmployerCost: 'Employer Total Cost (+23.75%)',
    rowMarginal: 'Marginal Bracket / Eff. IRS',
    stNormal: 'OE 2026 Continente IRS brackets, 11% SS & Dedução Específica applied.',
    stMinExist: '2026 Mínimo de Existência (€12,880 = 14× €920 SMN) caps or zeroes IRS.',
    stSolidarity: 'Solidarity Surcharge (Art. 68-A) applied on taxable income over €80,000.',
    errInvalidInput: 'Check highlighted field — enter valid ungrouped numbers within statutory limits.',
    sourcesHeading: 'Legal Basis (OE 2026) & Scope Limits',
    caveatText: 'Offline annual IRS settlement estimate for Mainland Portugal (Continente) under OE 2026: CIRS Art. 68 9 brackets (12.5%–48.0%), Art. 68-A Solidarity Surcharge, 11% Segurança Social, Dedução Específica (€4,587.09 = 8.54× IAS €537.13), Mínimo de Existência (€12,880 = 14× SMN €920), and meal allowance (€6.15 cash / €10.46 card). Excludes Madeira/Açores, monthly AT withholding tables, IRS Jovem, and general tax credits.',
    aboutBody: '100% offline 2026 Portugal 14-month net salary & IRS calculator using exact integer-cent arithmetic (HALF_UP) for OE 2026 brackets, 11%/23.75% TSU, €920 SMN, and €537.13 IAS. Zero network tracking.',
    browserUpdates: 'Automatic online updates',
    checkUpdate: 'Check for updates',
    checking: 'Checking for updates…',
    latest: 'Already on the latest version.',
    updated: 'Updated — reload to use the new version.',
    updateFailed: 'Update check failed (offline).',
    fixedVersion: 'Standalone offline HTML snapshot (no automatic updates).',
    copied: 'Summary copied to clipboard.',
    shared: 'Clean app link copied to clipboard.',
    csvDone: 'CSV exported.',
    copyFailed: 'Clipboard blocked — copy manually below.',
    manualCopyLabel: 'Clipboard blocked — select and copy the text below:',
    undoNotice: 'Inputs updated.',
    undoBtn: 'Undo',
    conflictNotice: 'Saved data was modified in another tab.',
    reloadLatest: 'Reload latest',
    overwriteSaved: 'Overwrite saved',
    corruptNotice: 'Saved browser data is unreadable or corrupted.',
    recoverDefaults: 'Recover',
    clearCorruptOnly: 'Clear corrupt data only',
    resetInputsToo: 'Clear data & reset inputs',
    clearFailedNotice: 'Could not clear browser storage — retry below.',
    retryClear: 'Retry clear',
    shareApp: "Share this app"
  },
  'zh-TW': {
    title: '葡萄牙 14 薪與 IRS 實領計算機 (2026)',
    skipToMain: '跳至試算器',
    appName: '葡萄牙 14 薪與 IRS 2026',
    appSub: 'OE 2026 · 累進 12.5%–48% · 社保 11% · SMN €920 · IAS €537.13',
    langLabel: '語言',
    offlineSave: '離線單檔版',
    offlineTitle: '下載可完全離線執行的單檔 HTML',
    about: '關於',
    close: '關閉',
    lawBadge: '葡萄牙本土 · OE 2026（2026/1/1–12/31）· SMN €920 · IAS €537.13 · 社保 11%',
    msAnnualNet: '年實領總額',
    msMonthNet: '工作月實領',
    msIrs: '年 IRS 稅額',
    inputsHeading: '月薪與 2026 稅務條件',
    resetBtn: '重設',
    presetSmn: '€920 最低薪',
    presetMid: '€2,000',
    presetSenior: '€3,500 均攤',
    presetHigh: '€8,000 附加稅',
    lblGross: '月基本稅前薪資（14 薪，€）',
    hintGross: '輸入不加千分位逗號的歐元月薪（1–500000），葡萄牙標準為年領 14 個月。',
    lblMealDaily: '每日餐費津貼（€）',
    hintMealDaily: '2026 免稅上限：餐卡 €10.46／現金 €6.15，以每年 11 個月 × 22 天計。',
    lblSchedule: '年終與休假津貼發放方式',
    sched14: '14 薪標準（含夏冬津貼）',
    sched50: '50% 按月均攤',
    sched100: '100% 按月均攤（12 薪）',
    lblMealType: '餐費津貼發放方式',
    mealCard: '餐費卡（€10.46 免稅）',
    mealCash: '現金轉帳（€6.15 免稅）',
    mealNone: '無餐費津貼',
    lblMarital: '報稅身分（Art. 69）',
    maritalSingle: '單身／已婚雙薪（1×）',
    maritalMarried1: '已婚單薪（2× 分拆）',
    lblDeps: '扶養親屬人數（每人抵 €600）',
    hintDeps: 'CIRS Art. 78-A 定額稅額扣抵：每位扶養親屬每年 €600（0–10 人）。',
    saveToggle: '在此瀏覽器保存輸入',
    clearSaved: '清除已存資料',
    confirmClear: '確認清除？',
    cancelBtn: '取消',
    resultsHeading: '2026 年 14 薪實領試算',
    copyBtn: '複製',
    csvBtn: '匯出 CSV',
    shareBtn: '分享',
    printBtn: '列印 A4',
    kpiAnnualNet: '全年實領總額',
    kpiMonthNet: '工作月實領',
    kpiIrs: '預估年度 IRS 所得稅',
    kpiSs: '年度員工社保（11%）',
    breakdownHeading: '年度與月度明細（OE 2026）',
    rowBaseGross: '全年基本稅前薪資（14×）',
    rowMealExempt: '免稅餐費津貼（11 個月）',
    rowMealTaxable: '超額應稅餐費津貼',
    rowSsMonthly: '月員工／雇主社保',
    rowDeducao: '特定扣除額（Art. 25）',
    rowTaxableInc: 'IRS 應稅所得額',
    rowBracketTax: 'OE 2026 九級累進稅額',
    rowSolidarity: '團結附加稅（Art. 68-A）',
    rowAnnualIrs: '年度應繳 IRS 淨額',
    rowSubsidyNet: '休假／聖誕津貼實領（各）',
    rowAvg12: '12 個月平均實領',
    rowEmployerCost: '雇主年度總成本（+23.75%）',
    rowMarginal: '邊際稅率／有效 IRS 稅率',
    stNormal: '已套用 2026 葡萄牙本土 OE 2026 九級累進稅率、11% 社保與特定扣除額。',
    stMinExist: '已觸發 2026 最低維生額保護（€12,880 = 14× SMN €920），IRS 已減免或歸零。',
    stSolidarity: '應稅所得超過 €80,000，已加計 Art. 68-A 團結附加稅（2.5%／5.0%）。',
    errInvalidInput: '請檢查標示欄位 — 請輸入不含千分位逗號的有效數值。',
    sourcesHeading: '法規依據（OE 2026）與適用範圍',
    caveatText: '本工具離線試算葡萄牙本土（Continente）2026 年年度 IRS 結算：CIRS Art. 68 九級累進（12.5%–48.0%）、Art. 68-A 團結附加稅、11% 員工社保、特定扣除額（€4,587.09 = 8.54× IAS €537.13）、最低維生額（€12,880 = 14× SMN €920）及餐費津貼（€6.15 現金／€10.46 餐卡）。不含馬德拉／亞速爾群島、按月預扣表、IRS Jovem 及其他列舉抵稅額。僅供參考，非正式稅務建議。',
    aboutBody: '100% 離線執行之葡萄牙 2026 年 14 薪與 IRS 試算工具，全程採整數歐分精確運算（HALF_UP），完整對應 OE 2026 稅率、11%/23.75% 社保、€920 SMN 與 €537.13 IAS，零網路回傳。',
    browserUpdates: '連線時自動檢查更新',
    checkUpdate: '檢查更新',
    checking: '正在檢查更新…',
    latest: '已是最新版本。',
    updated: '已下載更新 — 重新整理即可套用。',
    updateFailed: '檢查更新失敗（離線）。',
    fixedVersion: '離線單檔版快照（不會自動更新）。',
    copied: '已複製試算摘要。',
    shared: '已複製純淨工具連結。',
    csvDone: '已匯出 CSV。',
    copyFailed: '剪貼簿遭阻擋 — 請於下方手動複製。',
    manualCopyLabel: '剪貼簿遭阻擋 — 請選取並複製以下文字：',
    undoNotice: '已更新輸入條件。',
    undoBtn: '復原',
    conflictNotice: '其他分頁已修改已儲存資料。',
    reloadLatest: '載入最新資料',
    overwriteSaved: '覆寫已存資料',
    corruptNotice: '瀏覽器已存資料損毀或無法讀取。',
    recoverDefaults: '復原處理',
    clearCorruptOnly: '僅清除損毀資料',
    resetInputsToo: '清除資料並重設輸入',
    clearFailedNotice: '無法清除瀏覽器儲存空間 — 請重試。',
    retryClear: '重試清除',
    shareApp: "分享這個 App"
  }
};

function matchLanguage(code) {
  if (!code) return null;
  const s = String(code).toLowerCase();
  if (s.startsWith('pt')) return 'pt';
  if (s.startsWith('zh')) return 'zh-TW';
  if (s.startsWith('en')) return 'en';
  return null;
}

function detectLanguage(langs, fallback) {
  const list = Array.isArray(langs) ? langs : (fallback ? [fallback] : []);
  for (const item of list) {
    const m = matchLanguage(item);
    if (m) return m;
  }
  return 'pt';
}


/* taione-brand-footer */
;(function(){
  var _b = {"en":{"author":"TaiOne sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.","moreApps":"More apps by TaiOne ↗","feedback":"Report issue / suggestion / wish"},"zh-TW":{"author":"TaiOne，諧音「臺灣」。希望你喜歡這些小工具，也因此多喜歡臺灣一點。","moreApps":"查看 TaiOne 的其他應用程式 ↗","feedback":"回報問題／建議／敲碗"},"zh-CN":{"author":"TaiOne，谐音“台湾”。希望你喜欢这些小工具，也因此多喜欢台湾一点。","moreApps":"查看 TaiOne 的其他应用 ↗","feedback":"反馈问题／建议／许愿"},"ja":{"author":"TaiOne は「台湾」と響きが似ています。この小さなツールを気に入って、台湾のことも少し好きになってくれたらうれしいです。","moreApps":"TaiOne の他のアプリを見る ↗","feedback":"不具合報告・ご提案・リクエスト"},"ko":{"author":"TaiOne은 대만의 영어 이름인 Taiwan과 발음이 비슷해요. 이 작은 도구들이 마음에 드셨다면 대만도 조금 더 좋아해 주시면 좋겠어요.","moreApps":"TaiOne의 다른 앱 보기 ↗","feedback":"문제 신고 / 제안 / 새 앱 요청"},"es":{"author":"TaiOne suena a Taiwán. Si te gustan estas pequeñas herramientas, espero que también le tomes un poco más de cariño a Taiwán.","moreApps":"Más apps de TaiOne ↗","feedback":"Reportar problema / sugerencia / idea"},"pt":{"author":"TaiOne soa como Taiwan. Se você gostar destas pequenas ferramentas, espero que goste um pouquinho mais de Taiwan também.","moreApps":"Mais apps de TaiOne ↗","feedback":"Relatar problema / sugestão / ideia"},"fr":{"author":"TaiOne se prononce presque comme Taïwan. Si ces petits outils vous plaisent, j’espère qu’ils vous feront aimer Taïwan un peu plus.","moreApps":"Plus d’apps de TaiOne ↗","feedback":"Signaler un bug / suggestion / idée"},"de":{"author":"TaiOne klingt wie Taiwan. Wenn dir diese kleinen Helfer gefallen, hoffe ich, dass dir auch Taiwan ein wenig mehr ans Herz wächst.","moreApps":"Weitere Apps von TaiOne ↗","feedback":"Problem melden / Vorschlag / Wunsch"},"it":{"author":"TaiOne suona come Taiwan. Se questi piccoli strumenti ti piacciono, spero che ti facciano amare un po’ di più anche Taiwan.","moreApps":"Altre app di TaiOne ↗","feedback":"Segnala problema / suggerimento / idea"},"ru":{"author":"TaiOne созвучно слову «Тайвань». Надеюсь, если вам понравятся эти маленькие инструменты, Тайвань тоже станет вам чуточку ближе.","moreApps":"Другие приложения TaiOne ↗","feedback":"Сообщить о проблеме / идея / пожелание"},"tr":{"author":"TaiOne, Tayvan gibi okunuyor. Umarım bu küçük araçları beğenir ve Tayvan’ı da biraz daha seversiniz.","moreApps":"TaiOne’un diğer uygulamaları ↗","feedback":"Sorun bildir / öneri / yeni uygulama isteği"},"ar":{"author":"يُشبه نطق TaiOne اسم تايوان. إذا أعجبتك هذه الأدوات الصغيرة، فأتمنى أن تحبّ تايوان أكثر قليلًا أيضًا.","moreApps":"المزيد من تطبيقات TaiOne ↗","feedback":"الإبلاغ عن مشكلة / اقتراح / أمنية"},"hi":{"author":"TaiOne सुनने में ताइवान जैसा लगता है। उम्मीद है कि अगर आपको ये छोटे-छोटे टूल पसंद आएँ, तो ताइवान भी थोड़ा और प्यारा लगेगा।","moreApps":"TaiOne के अन्य ऐप ↗","feedback":"समस्या रिपोर्ट / सुझाव / नए ऐप का अनुरोध"},"bn":{"author":"TaiOne নামটি শুনতে তাইওয়ানের মতো। আশা করি এই ছোট ছোট টুলগুলো আপনার ভালো লাগলে তাইওয়ানকেও আরেকটু বেশি ভালো লাগবে।","moreApps":"TaiOne-এর অন্যান্য অ্যাপ ↗","feedback":"সমস্যা জানান / পরামর্শ / নতুন অ্যাপের অনুরোধ"},"id":{"author":"TaiOne terdengar seperti Taiwan. Jika Anda menyukai alat-alat kecil ini, semoga Anda juga makin menyukai Taiwan.","moreApps":"Aplikasi TaiOne lainnya ↗","feedback":"Laporkan masalah / saran / ide aplikasi"},"vi":{"author":"TaiOne nghe gần giống Taiwan, tên tiếng Anh của Đài Loan. Nếu bạn thích những công cụ nhỏ này, hy vọng bạn cũng sẽ yêu Đài Loan thêm một chút.","moreApps":"Ứng dụng khác của TaiOne ↗","feedback":"Báo lỗi / góp ý / đề xuất ứng dụng"},"th":{"author":"TaiOne ออกเสียงคล้ายกับคำว่าไต้หวัน ถ้าคุณชอบเครื่องมือเล็ก ๆ เหล่านี้ ก็หวังว่าคุณจะชอบไต้หวันมากขึ้นอีกนิดด้วย","moreApps":"แอปอื่น ๆ ของ TaiOne ↗","feedback":"แจ้งปัญหา / ข้อเสนอแนะ / ขอแอปใหม่"}};
  if (typeof messages === 'object' && messages) {
    for (var _k in messages) {
      if (!Object.prototype.hasOwnProperty.call(messages, _k)) continue;
      var _src = _b[_k] || _b[_k.split('-')[0]] || _b.en;
      var _o = messages[_k];
      if (!_o || typeof _o !== 'object') continue;
      var _add = {};
      if (!_o.author) _add.author = _src.author;
      if (!_o.moreApps) _add.moreApps = _src.moreApps;
      if (!_o.feedback) _add.feedback = _src.feedback;
      if (Object.keys(_add).length) {
        if (Object.isExtensible(_o)) Object.assign(_o, _add);
        else if (Object.isExtensible(messages)) messages[_k] = Object.freeze(Object.assign({}, _o, _add));
      }
    }
  }
})();


/* taione-share-result-i18n */
;(function(){
  var _sr = {"en":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-AU":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-CA":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-GB":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-NZ":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-SG":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-US":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"zh-TW":{"shareResult":"分享結果","shareCopied":"已複製試算結果與連結"},"zh-HK":{"shareResult":"分享結果","shareCopied":"已複製試算結果與連結"},"zh-CN":{"shareResult":"分享结果","shareCopied":"已复制试算结果与链接"},"ja":{"shareResult":"結果を共有","shareCopied":"試算結果とリンクをコピーしました"},"ko":{"shareResult":"결과 공유","shareCopied":"계산 결과와 링크를 복사했습니다"},"de":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"de-AT":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"de-CH":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"fr":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"fr-BE":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"fr-CA":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"fr-CH":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"es":{"shareResult":"Compartir resultado","shareCopied":"Resultado y enlace copiados"},"es-MX":{"shareResult":"Compartir resultado","shareCopied":"Resultado y enlace copiados"},"pt":{"shareResult":"Partilhar resultado","shareCopied":"Resultado e link copiados"},"pt-BR":{"shareResult":"Compartilhar resultado","shareCopied":"Resultado e link copiados"},"it":{"shareResult":"Condividi risultato","shareCopied":"Risultato e link copiati"},"nl":{"shareResult":"Resultaat delen","shareCopied":"Resultaat en link gekopieerd"},"nl-BE":{"shareResult":"Resultaat delen","shareCopied":"Resultaat en link gekopieerd"},"sv":{"shareResult":"Dela resultat","shareCopied":"Resultat och länk kopierade"},"da":{"shareResult":"Del resultat","shareCopied":"Resultat og link kopieret"},"nb":{"shareResult":"Del resultat","shareCopied":"Resultat og lenke kopiert"},"no":{"shareResult":"Del resultat","shareCopied":"Resultat og lenke kopiert"},"pl":{"shareResult":"Udostępnij wynik","shareCopied":"Skopiowano wynik i link"},"ar":{"shareResult":"مشاركة النتيجة","shareCopied":"تم نسخ النتيجة والرابط"},"hi":{"shareResult":"परिणाम साझा करें","shareCopied":"परिणाम और लिंक कॉपी किए गए"},"id":{"shareResult":"Bagikan Hasil","shareCopied":"Hasil & tautan disalin"},"ms":{"shareResult":"Kongsi Hasil","shareCopied":"Hasil & pautan disalin"},"th":{"shareResult":"แชร์ผลลัพธ์","shareCopied":"คัดลอกผลลัพธ์และลิงก์แล้ว"},"vi":{"shareResult":"Chia sẻ kết quả","shareCopied":"Đã sao chép kết quả và liên kết"},"fil":{"shareResult":"Ibahagi ang Resulta","shareCopied":"Nakopya ang resulta at link"},"tl":{"shareResult":"Ibahagi ang Resulta","shareCopied":"Nakopya ang resulta at link"},"ru":{"shareResult":"Поделиться","shareCopied":"Результат и ссылка скопированы"},"tr":{"shareResult":"Sonucu Paylaş","shareCopied":"Sonuç ve bağlantı kopyalandı"},"bn":{"shareResult":"ফলাফল শেয়ার করুন","shareCopied":"ফলাফল ও লিঙ্ক কপি হয়েছে"}};
  if (typeof messages === 'object' && messages) {
    for (var _k in messages) {
      if (!Object.prototype.hasOwnProperty.call(messages, _k)) continue;
      var _src = _sr[_k] || _sr[_k.split('-')[0]] || _sr.en;
      var _o = messages[_k];
      if (!_o || typeof _o !== 'object') continue;
      var _add = {};
      if (!_o.shareResult) _add.shareResult = _src.shareResult;
      if (!_o.shareCopied) _add.shareCopied = _src.shareCopied;
      if (Object.keys(_add).length) {
        if (Object.isExtensible(_o)) Object.assign(_o, _add);
        else if (Object.isExtensible(messages)) messages[_k] = Object.freeze(Object.assign({}, _o, _add));
      }
    }
  }
})();

if (typeof module === 'object' && module.exports) {
  module.exports = { messages, matchLanguage, detectLanguage };
}
