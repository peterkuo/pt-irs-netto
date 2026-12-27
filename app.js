'use strict';

const el = id => document.getElementById(id);
const storageKey = 'pt-irs-netto.language';
const stateStorageKey = 'pt-irs-netto.state.v1';

const language = el('language');
const dialog = document.querySelector('dialog');
const toast = el('toast');
const toastMsg = el('toastMsg');
const toastUndo = el('toastUndo');

let toastTimer = 0;
let undoSnapshot = null;
let hasCustomEdit = false;

const core = typeof window !== 'undefined' && typeof calculateNet === 'function'
  ? {
      LAW_META,
      IRS_JOVEM_RATES,
      MEAL_LIMITS_CENTS,
      isLawReviewDue,
      defaultState,
      sanitizeState,
      calculateNet,
      parseEuroCents,
      formatEuroCents,
      encodeHashState,
      decodeHashState
    }
  : null;

let state = core ? core.defaultState() : {};
let activeTab = 'calc';

function currentLang() {
  return choice || detectLanguage(navigator.languages, navigator.language);
}

function showToast(message, durationMs = 2200, onUndo = null) {
  if (!toast || !toastMsg) return;
  clearTimeout(toastTimer);
  toastMsg.textContent = String(message ?? '');
  if (toastUndo) {
    if (typeof onUndo === 'function') {
      undoSnapshot = onUndo;
      toastUndo.hidden = false;
    } else {
      undoSnapshot = null;
      toastUndo.hidden = true;
    }
  }
  if (typeof toast.showPopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    try { toast.showPopover(); } catch {}
  }
  toast.classList.add('show');
  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
    undoSnapshot = null;
    if (toastUndo) toastUndo.hidden = true;
    if (typeof toast.hidePopover === 'function') {
      try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    }
  }, durationMs);
}

if (toastUndo) {
  toastUndo.onclick = () => {
    if (typeof undoSnapshot === 'function') {
      const fn = undoSnapshot;
      undoSnapshot = null;
      toast.classList.remove('show');
      if (typeof toast.hidePopover === 'function') {
        try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
      }
      fn();
    }
  };
}

let choice = matchLanguage(new URLSearchParams(location.search).get('lang'));
try { choice ||= matchLanguage(localStorage.getItem(storageKey)); } catch {}
el('version').textContent = RELEASE;
language.add(new Option('', 'auto'));
for (const [code, text] of Object.entries(messages)) language.add(new Option(text.name, code));

function loadSavedState() {
  if (!core) return;
  const fromHash = core.decodeHashState(location.hash);
  if (fromHash) {
    state = fromHash;
    return;
  }
  try {
    const raw = localStorage.getItem(stateStorageKey);
    if (raw) state = core.sanitizeState(JSON.parse(raw));
  } catch {}
}

function saveState() {
  try {
    localStorage.setItem(stateStorageKey, JSON.stringify(state));
  } catch {}
}

function setTab(tab) {
  activeTab = tab === 'result' ? 'result' : 'calc';
  el('tabCalc').setAttribute('aria-selected', String(activeTab === 'calc'));
  el('tabResult').setAttribute('aria-selected', String(activeTab === 'result'));
  el('panelInputs').classList.toggle('is-active', activeTab === 'calc');
  el('panelResults').classList.toggle('is-active', activeTab === 'result');
}

function syncFormControls() {
  el('monthlyGross').value = (state.monthlyGrossCents / 100).toFixed(2).replace(/\.00$/, '');
  el('mealDaily').value = (state.mealDailyCents / 100).toFixed(2);
  el('mealDays').value = String(state.mealDays);
  el('irsJovemToggle').checked = Boolean(state.irsJovemEnabled);
  el('irsJovemYear').value = String(state.irsJovemYear);
  el('irsJovemYearRow').hidden = !state.irsJovemEnabled;
  el('maritalStatus').value = state.marital;
  el('dependents').value = String(state.dependents);

  for (const btn of document.querySelectorAll('[data-sched]')) {
    btn.classList.toggle('is-selected', btn.dataset.sched === state.schedule);
  }
  for (const btn of document.querySelectorAll('[data-meal]')) {
    btn.classList.toggle('is-selected', btn.dataset.meal === state.mealType);
  }
  el('mealNumericRow').hidden = state.mealType === 'none';

  el('presetSmn').classList.toggle('is-active', state.monthlyGrossCents === 87000 && !state.irsJovemEnabled);
  el('presetMid').classList.toggle('is-active', state.monthlyGrossCents === 150000 && !state.irsJovemEnabled);
  el('presetDev').classList.toggle('is-active', state.monthlyGrossCents === 200000 && state.irsJovemEnabled);
  el('presetSenior').classList.toggle('is-active', state.monthlyGrossCents === 350000 && !state.irsJovemEnabled);
}

function renderResults() {
  if (!core) return;
  const lang = currentLang();
  const t = messages[lang];
  const res = core.calculateNet(state);
  const fmt = cents => core.formatEuroCents(cents, lang, true);
  const fmtShort = cents => core.formatEuroCents(cents, lang, false);

  el('annualBasePreview').textContent = t.yrShort.replace('{val}', fmtShort(res.annualBaseCents));
  el('stripMonthNet').textContent = fmt(res.workingMonthTotalCents);
  el('stripAnnualNet').textContent = fmt(res.annualNetTotalCents);
  el('stripSavedWrap').hidden = !state.irsJovemEnabled || res.irsJovemSavedCents <= 0;
  el('stripSaved').textContent = `+${fmt(res.irsJovemSavedCents)}`;

  el('effRatePill').textContent = `IRS ${res.effectiveIrsRatePct.toFixed(1)}% · SS ${res.effectiveSsRatePct.toFixed(1)}%`;
  el('resMonthNet').textContent = fmt(res.workingMonthTotalCents);
  el('resMonthSub').textContent = t.resMonthSub.replace('{meal}', fmt(res.monthlyMealTotalCents));

  if (state.schedule === 'duodecimos100') {
    el('resSubsidyNet').textContent = fmt(0);
    el('resSubsidySub').textContent = t.resSubsidyDuodecimos;
  } else {
    el('resSubsidyNet').textContent = fmt(res.subsidyNetCents);
    el('resSubsidySub').textContent = state.schedule === 'duodecimos50' ? t.sched50 : t.sched14;
  }

  el('resAnnualNet').textContent = fmt(res.annualNetTotalCents);
  el('resAvgSub').textContent = `${t.resAvgLabel}: ${fmt(res.avgMonthlyNetCents)}`;

  const jovemBanner = el('jovemBanner');
  if (state.irsJovemEnabled) {
    jovemBanner.className = 'jovem-callout';
    jovemBanner.textContent = t.jovemBannerOn
      .replace('{y}', String(state.irsJovemYear))
      .replace('{saved}', fmt(res.irsJovemSavedCents))
      .replace('{exempt}', fmt(res.irsJovemExemptCents));
  } else {
    const whatIf = core.calculateNet({ ...state, irsJovemEnabled: true, irsJovemYear: state.irsJovemYear });
    jovemBanner.className = 'jovem-callout is-off';
    jovemBanner.textContent = t.jovemBannerOff.replace('{saved}', fmt(whatIf.irsJovemSavedCents));
  }

  const total = Math.max(1, res.annualTotalCompCents);
  const pNet = (res.annualNetCashCents / total) * 100;
  const pMeal = (res.annualMealExemptCents / total) * 100;
  const pSS = (res.annualSSCents / total) * 100;
  const pIRS = Math.max(0, 100 - pNet - pMeal - pSS);
  el('segNetCash').style.width = `${pNet.toFixed(2)}%`;
  el('segMealFree').style.width = `${pMeal.toFixed(2)}%`;
  el('segSS').style.width = `${pSS.toFixed(2)}%`;
  el('segIRS').style.width = `${pIRS.toFixed(2)}%`;

  el('splitTotalGross').textContent = fmt(res.annualTotalCompCents);
  el('legNetCashVal').textContent = fmt(res.annualNetCashCents);
  el('legMealVal').textContent = fmt(res.annualMealExemptCents);
  el('legSsVal').textContent = fmt(res.annualSSCents);
  el('legIrsVal').textContent = fmt(res.annualIrsCents);

  el('valBaseGross').textContent = fmt(res.annualBaseCents);
  el('valMealTotal').textContent = fmt(res.annualMealTotalCents);
  el('rowMealTaxWrap').hidden = res.annualMealTaxableCents <= 0;
  el('valMealTaxable').textContent = fmt(res.annualMealTaxableCents);
  el('valSS').textContent = `-${fmt(res.annualSSCents)}`;
  el('valDeducao').textContent = fmt(res.deducaoEspecificaCents);
  el('rowJovemWrap').hidden = !state.irsJovemEnabled;
  el('valJovemExempt').textContent = fmt(res.irsJovemExemptCents);
  el('valIRS').textContent = `-${fmt(res.annualIrsCents)}`;
  el('valNetTotal').textContent = fmt(res.annualNetTotalCents);
  el('valEmployerCost').textContent = fmt(res.employerTotalCostCents);

  const bList = el('bracketsList');
  const bEmpty = el('bracketsEmpty');
  bList.replaceChildren();
  if (!res.slices.length || res.annualIrsCents === 0) {
    bEmpty.hidden = false;
  } else {
    bEmpty.hidden = true;
    for (const s of res.slices) {
      const li = document.createElement('li');
      const rSpan = document.createElement('span');
      rSpan.className = 'bracket-rate';
      rSpan.textContent = `${(s.rateBps / 100).toFixed(2)}%`;
      const rangeSpan = document.createElement('span');
      rangeSpan.textContent = s.toCents === Infinity
        ? `> ${fmtShort(s.fromCents)}`
        : `${fmtShort(s.fromCents)} – ${fmtShort(s.toCents)}`;
      const taxSpan = document.createElement('strong');
      taxSpan.textContent = fmt(s.taxCents);
      li.append(rSpan, rangeSpan, taxSpan);
      bList.append(li);
    }
  }
}

function translate() {
  const code = currentLang();
  const t = messages[code];
  document.documentElement.lang = code;
  document.documentElement.dir = 'ltr';
  language.options[0].textContent = t.auto;
  language.value = choice || 'auto';
  for (const id of ['language', 'help', 'close']) el(id).setAttribute('aria-label', t[id]);
  for (const node of document.querySelectorAll('[data-text]')) {
    const key = node.dataset.text;
    if (t[key] !== undefined) node.textContent = t[key];
  }
  for (const node of document.querySelectorAll('[data-text-html]')) {
    const key = node.dataset.textHtml;
    if (t[key] !== undefined) node.innerHTML = t[key];
  }
  const yrSel = el('irsJovemYear');
  if (yrSel && core) {
    for (const opt of yrSel.options) {
      const y = Number(opt.value);
      const pct = Math.round((core.IRS_JOVEM_RATES[y] || 0) * 100);
      opt.textContent = t.yrFmt.replace('{y}', String(y)).replace('{pct}', String(pct));
    }
  }
  const moreApps = el('moreApps');
  if (moreApps) moreApps.setAttribute('aria-label', t.moreAppsAria);
  const fb = el('feedback');
  if (fb) {
    const ver = typeof RELEASE === 'string' ? RELEASE : '';
    const params = new URLSearchParams({ app: 'pt-irs-netto', v: ver, lang: code });
    fb.setAttribute('href', 'https://peterkuo.github.io/webApps/feedback/?' + params.toString());
  }
  if (core) el('lawReviewBanner').hidden = !core.isLawReviewDue(new Date());
  renderResults();
}

language.onchange = () => {
  choice = matchLanguage(language.value);
  try {
    if (choice) localStorage.setItem(storageKey, choice);
    else localStorage.removeItem(storageKey);
  } catch {}
  if (location.protocol !== 'file:') {
    const url = new URL(location.href);
    url.searchParams.delete('lang');
    history.replaceState(null, '', url);
  }
  translate();
};

window.addEventListener('languagechange', () => {
  if (!choice) translate();
});

el('help').onclick = () => dialog.showModal();
el('tabCalc').onclick = () => setTab('calc');
el('tabResult').onclick = () => setTab('result');

el('monthlyGross').oninput = () => {
  hasCustomEdit = true;
  state.monthlyGrossCents = core.parseEuroCents(el('monthlyGross').value);
  saveState();
  renderResults();
};

el('mealDaily').oninput = () => {
  hasCustomEdit = true;
  state.mealDailyCents = core.parseEuroCents(el('mealDaily').value);
  saveState();
  renderResults();
};

el('mealDays').oninput = () => {
  hasCustomEdit = true;
  const v = Math.min(26, Math.max(0, Math.round(Number(el('mealDays').value) || 0)));
  state.mealDays = v;
  saveState();
  renderResults();
};

for (const btn of document.querySelectorAll('[data-sched]')) {
  btn.onclick = () => {
    hasCustomEdit = true;
    state.schedule = btn.dataset.sched;
    syncFormControls();
    saveState();
    renderResults();
  };
}

for (const btn of document.querySelectorAll('[data-meal]')) {
  btn.onclick = () => {
    hasCustomEdit = true;
    const prevType = state.mealType;
    state.mealType = btn.dataset.meal;
    if (state.mealType !== 'none' && (prevType === 'none' || state.mealDailyCents === core.MEAL_LIMITS_CENTS[prevType])) {
      state.mealDailyCents = core.MEAL_LIMITS_CENTS[state.mealType];
    }
    syncFormControls();
    saveState();
    renderResults();
  };
}

el('irsJovemToggle').onchange = () => {
  hasCustomEdit = true;
  state.irsJovemEnabled = el('irsJovemToggle').checked;
  syncFormControls();
  saveState();
  renderResults();
};

el('irsJovemYear').onchange = () => {
  hasCustomEdit = true;
  state.irsJovemYear = Number(el('irsJovemYear').value) || 1;
  saveState();
  renderResults();
};

el('maritalStatus').onchange = () => {
  hasCustomEdit = true;
  state.marital = el('maritalStatus').value === 'married1' ? 'married1' : 'single';
  saveState();
  renderResults();
};

el('dependents').oninput = () => {
  hasCustomEdit = true;
  state.dependents = Math.min(10, Math.max(0, Math.round(Number(el('dependents').value) || 0)));
  saveState();
  renderResults();
};

function applyStateWithUndo(nextState, toastText) {
  const prev = { ...state };
  const t = messages[currentLang()];
  state = core.sanitizeState(nextState);
  syncFormControls();
  saveState();
  renderResults();
  showToast(toastText, 3600, () => {
    state = prev;
    syncFormControls();
    saveState();
    renderResults();
    showToast(t.restored, 1600);
  });
}

el('presetSmn').onclick = () => {
  hasCustomEdit = true;
  state = core.sanitizeState({ ...state, monthlyGrossCents: 87000, irsJovemEnabled: false });
  syncFormControls();
  saveState();
  renderResults();
};
el('presetMid').onclick = () => {
  hasCustomEdit = true;
  state = core.sanitizeState({ ...state, monthlyGrossCents: 150000, irsJovemEnabled: false });
  syncFormControls();
  saveState();
  renderResults();
};
el('presetDev').onclick = () => {
  hasCustomEdit = true;
  state = core.sanitizeState({ ...state, monthlyGrossCents: 200000, mealType: 'card', mealDailyCents: 1020, irsJovemEnabled: true, irsJovemYear: 2 });
  syncFormControls();
  saveState();
  renderResults();
};
el('presetSenior').onclick = () => {
  hasCustomEdit = true;
  state = core.sanitizeState({ ...state, monthlyGrossCents: 350000, irsJovemEnabled: false });
  syncFormControls();
  saveState();
  renderResults();
};

el('loadSampleBtn').onclick = () => {
  const t = messages[currentLang()];
  applyStateWithUndo({
    ...core.defaultState(),
    monthlyGrossCents: 200000,
    mealType: 'card',
    mealDailyCents: 1020,
    irsJovemEnabled: true,
    irsJovemYear: 2
  }, t.sampleLoaded);
};

el('resetBtn').onclick = () => {
  const t = messages[currentLang()];
  hasCustomEdit = false;
  applyStateWithUndo(core.defaultState(), t.resetDone);
};

el('printBtn').onclick = () => {
  if (typeof window.print === 'function') window.print();
};

let bracketsWasOpen = false;
window.addEventListener('beforeprint', () => {
  const bd = el('bracketsDetails');
  if (bd) {
    bracketsWasOpen = bd.open;
    bd.open = true;
  }
});
window.addEventListener('afterprint', () => {
  const bd = el('bracketsDetails');
  if (bd) bd.open = bracketsWasOpen;
});

function sanitizeCsvCell(val) {
  const s = String(val ?? '');
  const safe = /^[=+\-@\t\r]/.test(s) ? "'" + s : s;
  return `"${safe.replaceAll('"', '""')}"`;
}

el('exportCsvBtn').onclick = () => {
  if (!core) return;
  const lang = currentLang();
  const t = messages[lang];
  const res = core.calculateNet(state);
  const rows = [
    [t.csvColItem, t.csvColAmount],
    [t.rowBaseGross, (res.annualBaseCents / 100).toFixed(2)],
    [t.rowMealTotal, (res.annualMealTotalCents / 100).toFixed(2)],
    [t.rowMealTaxable, (res.annualMealTaxableCents / 100).toFixed(2)],
    [t.rowSS, (-res.annualSSCents / 100).toFixed(2)],
    [t.rowDeducao, (res.deducaoEspecificaCents / 100).toFixed(2)],
    [t.rowJovemExempt, (res.irsJovemExemptCents / 100).toFixed(2)],
    [t.rowIRS, (-res.annualIrsCents / 100).toFixed(2)],
    [t.rowNetTotal, (res.annualNetTotalCents / 100).toFixed(2)],
    [t.resMonthLabel, (res.workingMonthTotalCents / 100).toFixed(2)],
    [t.resSubsidyLabel, (res.subsidyNetCents / 100).toFixed(2)],
    [t.rowEmployerCost, (res.employerTotalCostCents / 100).toFixed(2)]
  ];
  const csv = '\uFEFF' + rows.map(r => r.map(sanitizeCsvCell).join(',')).join('\r\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.setAttribute('href', url);
  a.setAttribute('download', 'pt-irs-netto-2025.csv');
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast(t.csvExported, 2000);
};

const shareBtn = el('share');
if (shareBtn) {
  shareBtn.onclick = async () => {
    const lang = currentLang();
    const t = messages[lang];
    const res = core.calculateNet(state);
    const fmt = cents => core.formatEuroCents(cents, lang, true);
    const hash = core.encodeHashState(state);
    const baseUrl = /^https?:$/.test(location.protocol) ? location.origin + location.pathname + hash : '';
    const title = t.appTitle;
    const baseText = t.shareTextFmt
      .replace('{title}', title)
      .replace('{gross}', fmt(state.monthlyGrossCents))
      .replace('{month}', fmt(res.workingMonthTotalCents))
      .replace('{annual}', fmt(res.annualNetTotalCents));
    const jovemExtra = state.irsJovemEnabled
      ? t.shareJovemFmt.replace('{y}', String(state.irsJovemYear)).replace('{saved}', fmt(res.irsJovemSavedCents))
      : '';
    const text = baseText + jovemExtra;
    const summary = baseUrl ? `${text}\n${baseUrl}` : text;
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share(baseUrl ? { title, text, url: baseUrl } : { title, text });
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      try {
        await navigator.clipboard.writeText(summary);
        showToast(t.shareCopied);
        return;
      } catch {}
    }
    try {
      const area = document.createElement('textarea');
      area.value = summary;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.append(area);
      area.select();
      const ok = document.execCommand('copy');
      area.remove();
      showToast(ok ? t.shareCopied : t.shareFailed);
    } catch {
      showToast(t.shareFailed);
    }
  };
}

loadSavedState();
syncFormControls();
translate();
