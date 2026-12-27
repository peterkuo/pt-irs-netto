'use strict';

// Portuguese 14-Month Net Salary & IRS Jovem (2025-2026 CIRS / OE 2025, Mainland Portugal).
// All monetary calculations use integer euro cents for exact cent conservation.

const LAW_META = Object.freeze({
  region: 'PT',
  taxYear: '2025-2026',
  effectiveFrom: '2025-01-01',
  reviewDue: '2027-01-01',
  authority: 'Autoridade Tributária e Aduaneira (AT) & Segurança Social',
  officialUrl: 'https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/codigos_tributarios/cirs_rep/Pages/codigo-do-irs-indice.aspx'
});

const IAS_2025_CENTS = 52250; // €522.50 (Portaria n.º 6-B/2025)
const DEDUCAO_ESPECIFICA_MIN_CENTS = 446215; // 8.54 × IAS (€4,462.15)
const IRS_JOVEM_CAP_CENTS = 55 * IAS_2025_CENTS; // €28,737.50 (55 × IAS)
const MIN_EXISTENCIA_CENTS = 1218000; // 14 × €870 SMN 2025 (€12,180.00)
const DEPENDENT_DEDUCTION_CENTS = 60000; // €600 per dependent (Art. 78.º-A CIRS)

const SS_EMPLOYEE_BPS = 1100; // 11.00%
const SS_EMPLOYER_BPS = 2375; // 23.75%

const MEAL_LIMITS_CENTS = Object.freeze({
  card: 1020, // €10.20/day Cartão Refeição
  cash: 600,  // €6.00/day Dinheiro / Transferência
  none: 0
});

const IRS_JOVEM_RATES = Object.freeze({
  1: 1.0,
  2: 0.75, 3: 0.75, 4: 0.75,
  5: 0.5, 6: 0.5, 7: 0.5,
  8: 0.25, 9: 0.25, 10: 0.25
});

// Artigo 68.º CIRS — 2025 Escalões de IRS (Continente), rates in basis points (100 bps = 1%).
const IRS_BRACKETS_2025 = Object.freeze([
  Object.freeze({ upToCents: 805900, rateBps: 1250 }),
  Object.freeze({ upToCents: 1216000, rateBps: 1600 }),
  Object.freeze({ upToCents: 1723300, rateBps: 2150 }),
  Object.freeze({ upToCents: 2230600, rateBps: 2440 }),
  Object.freeze({ upToCents: 2840000, rateBps: 3140 }),
  Object.freeze({ upToCents: 4162900, rateBps: 3490 }),
  Object.freeze({ upToCents: 4498700, rateBps: 4310 }),
  Object.freeze({ upToCents: 8369600, rateBps: 4460 }),
  Object.freeze({ upToCents: Infinity, rateBps: 4800 })
]);

function parseUtcDate(isoDate) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(isoDate || '').trim());
  if (!m) return NaN;
  return Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
}

function isLawReviewDue(referenceDate = new Date()) {
  const ref = referenceDate instanceof Date ? referenceDate : new Date(referenceDate);
  if (Number.isNaN(ref.getTime())) return false;
  const todayUtc = Date.UTC(ref.getUTCFullYear(), ref.getUTCMonth(), ref.getUTCDate());
  const dueUtc = parseUtcDate(LAW_META.reviewDue);
  return Number.isFinite(dueUtc) && todayUtc >= dueUtc;
}

function clampInt(value, min, max, fallback) {
  const num = Number(value);
  if (!Number.isFinite(num)) return fallback;
  return Math.min(max, Math.max(min, Math.round(num)));
}

function defaultState() {
  return {
    monthlyGrossCents: 200000, // €2,000.00/month × 14 = €28,000/yr
    schedule: '14x', // '14x' | 'duodecimos50' | 'duodecimos100'
    mealType: 'card', // 'card' | 'cash' | 'none'
    mealDailyCents: 1020, // €10.20/day
    mealDays: 22, // 22 working days × 11 months
    irsJovemEnabled: false,
    irsJovemYear: 2, // 1..10
    marital: 'single', // 'single' | 'married1'
    dependents: 0 // 0..6
  };
}

function sanitizeState(raw) {
  const base = defaultState();
  if (!raw || typeof raw !== 'object') return base;
  const schedule = ['14x', 'duodecimos50', 'duodecimos100'].includes(raw.schedule) ? raw.schedule : base.schedule;
  const mealType = ['card', 'cash', 'none'].includes(raw.mealType) ? raw.mealType : base.mealType;
  const marital = raw.marital === 'married1' ? 'married1' : 'single';
  return {
    monthlyGrossCents: clampInt(raw.monthlyGrossCents, 0, 50000000, base.monthlyGrossCents),
    schedule,
    mealType,
    mealDailyCents: mealType === 'none' ? 0 : clampInt(raw.mealDailyCents, 0, 20000, MEAL_LIMITS_CENTS[mealType]),
    mealDays: clampInt(raw.mealDays, 0, 26, base.mealDays),
    irsJovemEnabled: Boolean(raw.irsJovemEnabled),
    irsJovemYear: clampInt(raw.irsJovemYear, 1, 10, base.irsJovemYear),
    marital,
    dependents: clampInt(raw.dependents, 0, 10, base.dependents)
  };
}

function computeProgressiveTax(collectibleCents, marital) {
  const splitting = marital === 'married1' ? 2 : 1;
  const perHolderCents = Math.round(collectibleCents / splitting);
  if (perHolderCents <= 0) {
    return { taxCents: 0, marginalBps: IRS_BRACKETS_2025[0].rateBps, slices: [] };
  }
  let prevCap = 0;
  let taxPerHolder = 0;
  let marginalBps = IRS_BRACKETS_2025[0].rateBps;
  const slices = [];

  for (let i = 0; i < IRS_BRACKETS_2025.length; i++) {
    const b = IRS_BRACKETS_2025[i];
    if (perHolderCents <= prevCap) break;
    const upper = Math.min(perHolderCents, b.upToCents);
    const sliceCents = upper - prevCap;
    const sliceTax = Math.round((sliceCents * b.rateBps) / 10000);
    taxPerHolder += sliceTax;
    marginalBps = b.rateBps;
    slices.push({
      bracket: i + 1,
      fromCents: prevCap,
      toCents: b.upToCents,
      taxableCents: sliceCents * splitting,
      rateBps: b.rateBps,
      taxCents: sliceTax * splitting
    });
    prevCap = b.upToCents;
  }

  // Taxa Adicional de Solidariedade (Art. 68.º-A CIRS)
  let solidarityPerHolder = 0;
  if (perHolderCents > 8000000) {
    const band1 = Math.min(perHolderCents, 25000000) - 8000000;
    solidarityPerHolder += Math.round((band1 * 250) / 10000);
  }
  if (perHolderCents > 25000000) {
    const band2 = perHolderCents - 25000000;
    solidarityPerHolder += Math.round((band2 * 500) / 10000);
  }

  return {
    taxCents: (taxPerHolder + solidarityPerHolder) * splitting,
    solidarityCents: solidarityPerHolder * splitting,
    marginalBps,
    slices
  };
}

function computeIrsScenario({
  annualGrossTaxableCents,
  annualSSCents,
  irsJovemEnabled,
  irsJovemYear,
  marital,
  dependents
}) {
  const deducaoEspecificaCents = Math.min(
    annualGrossTaxableCents,
    Math.max(DEDUCAO_ESPECIFICA_MIN_CENTS, annualSSCents)
  );
  const collectibleTotalCents = Math.max(0, annualGrossTaxableCents - deducaoEspecificaCents);

  const exemptionRate = irsJovemEnabled ? (IRS_JOVEM_RATES[irsJovemYear] || 0) : 0;
  const irsJovemExemptCents = irsJovemEnabled
    ? Math.min(Math.round(annualGrossTaxableCents * exemptionRate), IRS_JOVEM_CAP_CENTS)
    : 0;
  const subjectGrossCents = Math.max(0, annualGrossTaxableCents - irsJovemExemptCents);

  const deducaoOnSubject = Math.min(subjectGrossCents, deducaoEspecificaCents);
  const collectibleTaxableCents = Math.max(0, subjectGrossCents - deducaoOnSubject);

  const fullProg = computeProgressiveTax(collectibleTotalCents, marital);
  let grossIrsCents = 0;
  let slices = fullProg.slices;
  let marginalBps = fullProg.marginalBps;

  if (!irsJovemEnabled) {
    grossIrsCents = fullProg.taxCents;
  } else if (collectibleTaxableCents <= 0) {
    grossIrsCents = 0;
    marginalBps = 0;
    slices = [];
  } else if (collectibleTotalCents > 0) {
    // Art. 12.º-B n.º 4 CIRS: englobamento para determinação da taxa
    grossIrsCents = Math.round((fullProg.taxCents * collectibleTaxableCents) / collectibleTotalCents);
  }

  // Dependent tax credits (Art. 78.º-A CIRS)
  const dependentCreditCents = dependents * DEPENDENT_DEDUCTION_CENTS;
  let annualIrsCents = Math.max(0, grossIrsCents - dependentCreditCents);

  // Mínimo de Existência (Art. 70.º CIRS, 2025 €12,180)
  if (annualGrossTaxableCents <= MIN_EXISTENCIA_CENTS) {
    annualIrsCents = 0;
  } else {
    const maxAllowedIrs = Math.max(0, annualGrossTaxableCents - MIN_EXISTENCIA_CENTS);
    if (annualIrsCents > maxAllowedIrs) {
      annualIrsCents = maxAllowedIrs;
    }
  }

  return {
    deducaoEspecificaCents,
    irsJovemExemptCents,
    exemptionRate,
    subjectGrossCents,
    collectibleTotalCents,
    collectibleTaxableCents,
    annualIrsCents,
    marginalBps,
    slices
  };
}

function allocateCentsProportionally(totalCents, weights) {
  const sumWeights = weights.reduce((a, b) => a + b, 0);
  if (sumWeights <= 0) {
    return weights.map(() => 0);
  }
  const exacts = weights.map(w => (totalCents * w) / sumWeights);
  const floors = exacts.map(v => Math.floor(v));
  let remainder = totalCents - floors.reduce((a, b) => a + b, 0);
  const order = exacts
    .map((v, idx) => ({ idx, frac: v - floors[idx] }))
    .sort((a, b) => b.frac - a.frac);
  for (let i = 0; i < remainder; i++) {
    floors[order[i % order.length].idx] += 1;
  }
  return floors;
}

function calculateNet(rawState) {
  const state = sanitizeState(rawState);
  const monthlyGrossCents = state.monthlyGrossCents;
  const annualBaseCents = monthlyGrossCents * 14;

  const mealLimitDailyCents = MEAL_LIMITS_CENTS[state.mealType];
  const effectiveMealDailyCents = state.mealType === 'none' ? 0 : state.mealDailyCents;
  const monthlyMealTotalCents = effectiveMealDailyCents * state.mealDays;
  const monthlyMealExemptCents = Math.min(effectiveMealDailyCents, mealLimitDailyCents) * state.mealDays;
  const monthlyMealTaxableCents = monthlyMealTotalCents - monthlyMealExemptCents;

  const annualMealTotalCents = monthlyMealTotalCents * 11;
  const annualMealExemptCents = monthlyMealExemptCents * 11;
  const annualMealTaxableCents = monthlyMealTaxableCents * 11;

  const annualGrossTaxableCents = annualBaseCents + annualMealTaxableCents;
  const annualTotalCompCents = annualBaseCents + annualMealTotalCents;

  const annualSSCents = Math.round((annualGrossTaxableCents * SS_EMPLOYEE_BPS) / 10000);
  const employerSSCents = Math.round((annualGrossTaxableCents * SS_EMPLOYER_BPS) / 10000);

  const baseline = computeIrsScenario({
    annualGrossTaxableCents,
    annualSSCents,
    irsJovemEnabled: false,
    irsJovemYear: state.irsJovemYear,
    marital: state.marital,
    dependents: state.dependents
  });

  const active = state.irsJovemEnabled
    ? computeIrsScenario({
        annualGrossTaxableCents,
        annualSSCents,
        irsJovemEnabled: true,
        irsJovemYear: state.irsJovemYear,
        marital: state.marital,
        dependents: state.dependents
      })
    : baseline;

  const annualIrsCents = active.annualIrsCents;
  const irsJovemSavedCents = Math.max(0, baseline.annualIrsCents - annualIrsCents);

  // Strict cent conservation
  const annualNetCashCents = annualGrossTaxableCents - annualSSCents - annualIrsCents;
  const annualNetTotalCents = annualNetCashCents + annualMealExemptCents;

  // Build 12 monthly weights + up to 2 subsidy weights according to payment schedule
  let subsidyPortionEachCents = monthlyGrossCents;
  let monthlyExtraDuodecimoCents = 0;
  if (state.schedule === 'duodecimos50') {
    subsidyPortionEachCents = Math.round(monthlyGrossCents / 2);
    monthlyExtraDuodecimoCents = Math.round((monthlyGrossCents * 2 - subsidyPortionEachCents * 2) / 12);
    // Exact distribution of 1 month total across 12 months
    monthlyExtraDuodecimoCents = Math.round(monthlyGrossCents / 12);
  } else if (state.schedule === 'duodecimos100') {
    subsidyPortionEachCents = 0;
    monthlyExtraDuodecimoCents = Math.round((monthlyGrossCents * 2) / 12);
  }

  // Exact gross weights per payout slot so total weights === annualGrossTaxableCents
  const monthGrossSlots = [];
  let assignedBase = 0;
  for (let m = 0; m < 12; m++) {
    const mealTax = m < 11 ? monthlyMealTaxableCents : 0;
    const basePart = state.schedule === '14x'
      ? monthlyGrossCents
      : state.schedule === 'duodecimos50'
        ? (m < 11 ? monthlyGrossCents + monthlyExtraDuodecimoCents : annualBaseCents - subsidyPortionEachCents * 2 - assignedBase)
        : (m < 11 ? monthlyGrossCents + monthlyExtraDuodecimoCents : annualBaseCents - assignedBase);
    if (m < 11 || state.schedule === '14x') assignedBase += basePart;
    monthGrossSlots.push(basePart + mealTax);
  }
  const slots = state.schedule === 'duodecimos100'
    ? monthGrossSlots
    : [...monthGrossSlots, subsidyPortionEachCents, subsidyPortionEachCents];

  const netCashSlots = allocateCentsProportionally(annualNetCashCents, slots);
  const ssSlots = allocateCentsProportionally(annualSSCents, slots);
  const irsSlots = slots.map((g, i) => g - ssSlots[i] - netCashSlots[i]);

  const workingMonthNetCashCents = netCashSlots[0];
  const workingMonthTotalCents = workingMonthNetCashCents + monthlyMealExemptCents;
  const vacationMonthNetCashCents = netCashSlots[11];
  const subsidyNetCents = state.schedule === 'duodecimos100' ? 0 : netCashSlots[12];
  const avgMonthlyNetCents = Math.round(annualNetTotalCents / 12);

  const effectiveIrsRatePct = annualGrossTaxableCents > 0
    ? (annualIrsCents / annualGrossTaxableCents) * 100
    : 0;
  const effectiveSsRatePct = annualGrossTaxableCents > 0
    ? (annualSSCents / annualGrossTaxableCents) * 100
    : 0;
  const effectiveTotalRatePct = annualTotalCompCents > 0
    ? ((annualSSCents + annualIrsCents) / annualTotalCompCents) * 100
    : 0;

  return {
    state,
    annualBaseCents,
    annualMealTotalCents,
    annualMealExemptCents,
    annualMealTaxableCents,
    monthlyMealTotalCents,
    monthlyMealExemptCents,
    monthlyMealTaxableCents,
    annualGrossTaxableCents,
    annualTotalCompCents,
    annualSSCents,
    employerSSCents,
    annualIrsCents,
    baselineIrsCents: baseline.annualIrsCents,
    irsJovemSavedCents,
    irsJovemExemptCents: active.irsJovemExemptCents,
    deducaoEspecificaCents: active.deducaoEspecificaCents,
    collectibleTotalCents: active.collectibleTotalCents,
    collectibleTaxableCents: active.collectibleTaxableCents,
    marginalBps: active.marginalBps,
    slices: active.slices,
    annualNetCashCents,
    annualNetTotalCents,
    workingMonthNetCashCents,
    workingMonthTotalCents,
    vacationMonthNetCashCents,
    subsidyNetCents,
    avgMonthlyNetCents,
    netCashSlots,
    ssSlots,
    irsSlots,
    grossSlots: slots,
    effectiveIrsRatePct,
    effectiveSsRatePct,
    effectiveTotalRatePct,
    employerTotalCostCents: annualTotalCompCents + employerSSCents
  };
}

function parseEuroCents(raw) {
  if (typeof raw === 'number') {
    return Number.isFinite(raw) ? Math.max(0, Math.round(raw * 100)) : 0;
  }
  let s = String(raw ?? '').trim().replace(/[€\s\u00a0]/g, '');
  if (!s) return 0;
  const lastComma = s.lastIndexOf(',');
  const lastDot = s.lastIndexOf('.');
  if (lastComma > -1 && lastDot > -1) {
    if (lastComma > lastDot) {
      s = s.replaceAll('.', '').replace(',', '.');
    } else {
      s = s.replaceAll(',', '');
    }
  } else if (lastComma > -1) {
    const after = s.slice(lastComma + 1);
    s = after.length <= 2 ? s.replace(',', '.') : s.replaceAll(',', '');
  } else if (lastDot > -1) {
    const parts = s.split('.');
    if (parts.length > 2 || (parts.length === 2 && parts[1].length === 3 && parts[0].length >= 1)) {
      s = s.replaceAll('.', '');
    }
  }
  const n = Number(s);
  return Number.isFinite(n) ? Math.max(0, Math.round(n * 100)) : 0;
}

function formatEuroCents(cents, lang = 'en', showDecimals = true) {
  const safe = Number.isFinite(cents) ? Math.round(cents) : 0;
  const euros = safe / 100;
  const loc = lang === 'pt' ? 'pt-PT' : 'en-IE';
  return new Intl.NumberFormat(loc, {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: showDecimals ? 2 : 0,
    maximumFractionDigits: showDecimals ? 2 : 0
  }).format(euros);
}

function encodeHashState(state) {
  const s = sanitizeState(state);
  const p = new URLSearchParams();
  p.set('g', (s.monthlyGrossCents / 100).toFixed(2).replace(/\.00$/, ''));
  p.set('s', s.schedule);
  p.set('mt', s.mealType);
  if (s.mealType !== 'none') {
    p.set('md', (s.mealDailyCents / 100).toFixed(2));
    p.set('d', String(s.mealDays));
  }
  p.set('j', s.irsJovemEnabled ? '1' : '0');
  if (s.irsJovemEnabled) p.set('jy', String(s.irsJovemYear));
  if (s.marital !== 'single') p.set('m', s.marital);
  if (s.dependents > 0) p.set('dep', String(s.dependents));
  return '#' + p.toString();
}

function decodeHashState(hash) {
  if (!hash || typeof hash !== 'string') return null;
  const raw = hash.startsWith('#') ? hash.slice(1) : hash;
  if (!raw || !raw.includes('=')) return null;
  const p = new URLSearchParams(raw);
  if (!p.has('g') && !p.has('s') && !p.has('mt')) return null;
  const d = defaultState();
  return sanitizeState({
    monthlyGrossCents: p.has('g') ? parseEuroCents(p.get('g')) : d.monthlyGrossCents,
    schedule: p.get('s') || d.schedule,
    mealType: p.get('mt') || d.mealType,
    mealDailyCents: p.has('md') ? parseEuroCents(p.get('md')) : d.mealDailyCents,
    mealDays: p.has('d') ? Number(p.get('d')) : d.mealDays,
    irsJovemEnabled: p.get('j') === '1',
    irsJovemYear: p.has('jy') ? Number(p.get('jy')) : d.irsJovemYear,
    marital: p.get('m') || d.marital,
    dependents: p.has('dep') ? Number(p.get('dep')) : d.dependents
  });
}

if (typeof module !== 'undefined') {
  module.exports = {
    LAW_META,
    IAS_2025_CENTS,
    DEDUCAO_ESPECIFICA_MIN_CENTS,
    IRS_JOVEM_CAP_CENTS,
    MIN_EXISTENCIA_CENTS,
    MEAL_LIMITS_CENTS,
    IRS_JOVEM_RATES,
    IRS_BRACKETS_2025,
    isLawReviewDue,
    defaultState,
    sanitizeState,
    computeProgressiveTax,
    calculateNet,
    parseEuroCents,
    formatEuroCents,
    encodeHashState,
    decodeHashState
  };
}
