/* Auto-generated single-engine calc.js by webapp-kit/tools/compile-calc.mjs (v1.2).
 * Source of truth: tools/calculator-kit/descriptor.json -> calc-descriptor.js + calc-kit.js.
 */
(function (root, factory) {
  const api = factory(root);
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  root.ptIrsNettoCalc = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, (root) => {
  'use strict';

  const CK = (typeof module === 'object' && module.exports)
    ? require('./calc-kit.js')
    : root.CalculatorKit;
  const DESC = (typeof module === 'object' && module.exports)
    ? require('./calc-descriptor.js')
    : root.CalculatorDescriptor;

  if (!CK || !DESC) {
    throw new Error('pt-irs-netto: calc-kit.js and calc-descriptor.js must be loaded before calc.js');
  }

  const engine = CK.createCalculatorEngine(DESC);

  const LAW_META = Object.freeze({
    ruleSetId: "pt-irs-netto-2026",
    region: "PT",
    taxYear: 2026,
    effectiveFrom: "2026-01-01",
    effectiveTo: "2026-12-31",
    reviewDue: "2027-01-15",
    authority: "Autoridade Tributária e Aduaneira (AT) & Segurança Social — CIRS OE 2026",
    officialUrl: "https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/codigos_tributarios/cirs_rep/Pages/codigo-do-irs-indice.aspx",
    currency: "EUR",
    timeZone: "Europe/Lisbon"
  });

  const STORAGE_KEYS = Object.freeze({
    stateV2: 'pt-irs-netto-state-v2',
    mirrorV2: 'pt-irs-netto-mirror-v2',
    optIn: 'pt-irs-netto-optin-v2',
    optInGen: 'pt-irs-netto-optingen-v2',
    lang: 'pt-irs-netto-lang-v1'
  });

  const DEFAULTS = Object.freeze({
  "grossMonthlyEur": "2000.00",
  "paySchedule": "14x",
  "mealType": "card",
  "mealDailyEur": "10.46",
  "maritalStatus": "single",
  "dependents": "0"
});

  const PRESETS = Object.freeze({
  "smn2026": {
    "grossMonthlyEur": "920.00",
    "paySchedule": "14x",
    "mealType": "card",
    "mealDailyEur": "10.46",
    "maritalStatus": "single",
    "dependents": "0"
  },
  "mid2000": {
    "grossMonthlyEur": "2000.00",
    "paySchedule": "14x",
    "mealType": "card",
    "mealDailyEur": "10.46",
    "maritalStatus": "single",
    "dependents": "0"
  },
  "senior3500": {
    "grossMonthlyEur": "3500.00",
    "paySchedule": "duodecimos100",
    "mealType": "card",
    "mealDailyEur": "10.46",
    "maritalStatus": "single",
    "dependents": "0"
  },
  "high8000": {
    "grossMonthlyEur": "8000.00",
    "paySchedule": "14x",
    "mealType": "none",
    "mealDailyEur": "0.00",
    "maritalStatus": "single",
    "dependents": "0"
  }
});

  const DEFAULT_EVAL_DATE = '2026-06-01';

  function createDefaultRuntimeState() {
    return { ...DEFAULTS };
  }

  function normalizeOutputVal(v) {
    if (typeof v === 'bigint') {
      const n = Number(v);
      return Number.isSafeInteger(n) ? n : v.toString();
    }
    return v;
  }

  function evaluate(input, options) {
    if (!input || typeof input !== 'object' || Array.isArray(input)) {
      return { ok: false, reason: 'invalid-input', errorField: null, errors: [] };
    }
    const evalDate = (options && Object.prototype.hasOwnProperty.call(options, 'evaluationDate') && options.evaluationDate !== undefined)
      ? options.evaluationDate
      : DEFAULT_EVAL_DATE;

    const res = engine.evaluate(input, { evaluationDate: evalDate });
    if (!res || !res.actionsAllowed) {
      const firstErr = Array.isArray(res?.errors) && res.errors.length ? res.errors[0] : null;
      return {
        ok: false,
        reason: res?.reason || firstErr?.code || 'validation-error',
        errorField: res?.errorField || firstErr?.field || (res?.reason === 'invalid-evaluation-date' ? 'evaluationDate' : null),
        errors: res?.errors || []
      };
    }

    const out = {
      ok: true,
      ruleSetId: res.snapshot.ruleSetId,
      evaluationDate: res.snapshot.evaluationDate
    };
    for (const [k, v] of Object.entries(res.snapshot.outputs || {})) {
      out[k] = normalizeOutputVal(v);
    }
    return out;
  }

  function evaluateRuntimeWithDrafts(state, drafts, options) {
    const merged = { ...(state || DEFAULTS), ...(drafts || {}) };
    return evaluate(merged, options);
  }

  function isValidStateV2(raw) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return false;
    for (const k of Object.keys(DEFAULTS)) {
      if (!Object.prototype.hasOwnProperty.call(raw, k)) return false;
      if (typeof raw[k] !== 'string' && typeof raw[k] !== 'number') return false;
    }
    return evaluate(raw).ok === true;
  }

  return Object.freeze({
    LAW_META,
    STORAGE_KEYS,
    DEFAULTS,
    PRESETS,
    DEFAULT_EVAL_DATE,
    createDefaultRuntimeState,
    isValidStateV2,
    compute: evaluate,
    computePtIrsNetto: evaluate,
    evaluateRuntimeWithDrafts
  });
});
