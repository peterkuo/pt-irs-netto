import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { createCalculatorEngine } from './calculator-kit/runtime/engine.mjs';
import { validateDirectoryNames } from './directory-names.mjs';

const require = createRequire(import.meta.url);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = rel => fs.readFileSync(path.join(root, rel), 'utf8');

const calc = require(path.join(root, 'calc.js'));
const shell = require(path.join(root, 'calc-shell.js'));
const descriptor = require(path.join(root, 'calc-descriptor.js'));
const descriptorJson = JSON.parse(read('tools/calculator-kit/descriptor.json'));
const oracles = JSON.parse(read('tools/oracles/index.json'));
const { messages } = require(path.join(root, 'locales.js'));

const BASE_DEFAULTS = Object.fromEntries(descriptor.inputs.map(f => [f.id, String(f.default)]));

test('R219 test scope is versioned, linked and confirmed', () => {
  const profile = JSON.parse(read('tools/test-profile.json'));
  assert.equal(profile.status, 'confirmed');
  assert.equal(profile.checkedVersion, 'v003');
  assert.ok(Array.isArray(profile.tasks) && profile.tasks.length >= 1);
  assert.match(read('docs/HANDOFF.md'), /test-profile\.json/);
  validateDirectoryNames(JSON.parse(read('tools/directory-names.json')));
});

test('HTML invariants, zero inline styles, mobile first-screen 3 metrics, manual copy box, and SHA-256 CSP offline bundle', () => {
  const html = read('index.html');
  assert.match(html, /<html\b[^>]*\blang="pt"[^>]*\bdata-region="PT"/);
  assert.doesNotMatch(html, /\sstyle="/);
  assert.match(html, /<dialog\b[^>]*\bid="aboutDialog"[^>]*\baria-labelledby="aboutTitle"/);
  assert.match(html, /id="msAnnualNetVal"/);
  assert.match(html, /id="msMonthNetVal"/);
  assert.match(html, /id="msIrsVal"/);
  assert.match(html, /id="manualCopyBox"/);
  const offline = read('offline.html');
  assert.match(offline, /Content-Security-Policy/);
  assert.match(offline, /sha256-/);
  assert.doesNotMatch(offline, /unsafe-inline/i);
  assert.deepStrictEqual(descriptor, descriptorJson);
});

test('Trilingual pt + en + zh-TW dictionary completeness (including update & recovery keys)', () => {
  const ptKeys = Object.keys(messages.pt).sort();
  const enKeys = Object.keys(messages.en).sort();
  const zhKeys = Object.keys(messages['zh-TW']).sort();
  assert.deepStrictEqual(enKeys, ptKeys);
  assert.deepStrictEqual(zhKeys, ptKeys);
  const html = read('index.html');
  for (const [, field] of html.matchAll(/data-text="([^"]+)"/g)) {
    assert.ok(messages.pt[field], `Missing pt.${field}`);
    assert.ok(messages.en[field], `Missing en.${field}`);
    assert.ok(messages['zh-TW'][field], `Missing zh-TW.${field}`);
  }
  for (const k of ['checking', 'latest', 'updated', 'updateFailed', 'conflictNotice', 'corruptNotice', 'clearFailedNotice', 'clearCorruptOnly', 'manualCopyLabel']) {
    assert.ok(messages.pt[k] && messages.en[k] && messages['zh-TW'][k], `missing key ${k}`);
  }
});

test('T1-URGENT statutory regression guards: 2026 OE IRS brackets (12.5%-48%), 2026 IAS €537.13 (€4,587.09 ded.), 2026 SMN €920 (€12,880 Min. Exist.) & 2026 meal caps', () => {
  const smn = calc.computePtIrsNetto({ ...BASE_DEFAULTS, grossMonthlyEur: '920.00', mealType: 'none', mealDailyEur: '0.00' }, { evaluationDate: '2026-06-01' });
  assert.equal(smn.ok, true);
  assert.equal(smn.annualBaseGrossEur, 1288000, '2026 SMN 14x = €12,880.00');
  assert.equal(smn.deducaoEspecificaEur, 458709, '2026 Dedução Específica = 8.54 x IAS €537.13 = €4,587.09');
  assert.equal(smn.annualIrsEur, 0, '2026 SMN €920/mo must pay €0 IRS via Mínimo de Existência');
  assert.equal(smn.minExistApplied, true);

  const b2 = calc.computePtIrsNetto({ ...BASE_DEFAULTS, grossMonthlyEur: '1200.00', mealType: 'none', mealDailyEur: '0.00' }, { evaluationDate: '2026-06-01' });
  assert.equal(b2.ok, true);
  assert.equal(b2.annualTaxableIncomeEur, 1221291);
  assert.equal(b2.irsBracketTaxEur, 165048, 'OE 2026 B1 (12.5% to €8,342) + B2 (15.7%) must equal €1,650.48');

  const mealCard = calc.computePtIrsNetto({ ...BASE_DEFAULTS, mealType: 'card', mealDailyEur: '10.46' }, { evaluationDate: '2026-06-01' });
  assert.equal(mealCard.annualMealTaxableEur, 0, '2026 meal card cap €10.46/day must be 100% exempt');
  const mealCash = calc.computePtIrsNetto({ ...BASE_DEFAULTS, mealType: 'cash', mealDailyEur: '6.15' }, { evaluationDate: '2026-06-01' });
  assert.equal(mealCash.annualMealTaxableEur, 0, '2026 meal cash cap €6.15/day must be 100% exempt');
});

test('All 34 independent-hand-calculation Oracles match BOTH computePtIrsNetto AND native descriptor engine', () => {
  const engine = createCalculatorEngine(descriptor);
  assert.ok(oracles.cases.length >= 34);
  for (const c of oracles.cases) {
    assert.equal(c.origin, 'independent-hand-calculation');
    const opt = { evaluationDate: c.evaluationDate };
    const a = calc.computePtIrsNetto(c.input, opt);
    assert.equal(a.ok, true, `calc.js failed on ${c.id}: ${a.reason}`);
    const bRes = engine.evaluate(c.input, opt);
    assert.ok(bRes && bRes.snapshot && bRes.snapshot.outputs, `descriptor engine failed on ${c.id}`);
    const b = bRes.snapshot.outputs;
    for (const [k, exp] of Object.entries(c.expected)) {
      if (typeof exp === 'number') {
        assert.strictEqual(typeof a[k], 'number', `calc.js type mismatch ${c.id}.${k} (got ${typeof a[k]})`);
        assert.strictEqual(a[k], exp, `calc.js mismatch ${c.id}.${k}`);
        assert.strictEqual(Number(b[k]), exp, `descriptor mismatch ${c.id}.${k}`);
      } else {
        assert.strictEqual(a[k], exp, `calc.js mismatch ${c.id}.${k}`);
        assert.strictEqual(b[k], exp, `descriptor mismatch ${c.id}.${k}`);
      }
    }
  }
});

test('Dual-layer input validation rejects malformed dates, out-of-window dates, negative/grouped/3-decimal EUR, and invalid enums', () => {
  const engine = createCalculatorEngine(descriptor);

  const badCases = [
    [{ ...BASE_DEFAULTS, grossMonthlyEur: '0.00' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, grossMonthlyEur: '-10.00' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, grossMonthlyEur: '500000.01' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, grossMonthlyEur: '2,000.00' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, grossMonthlyEur: '2000.123' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, mealDailyEur: '-0.01' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, mealDailyEur: '100.01' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, paySchedule: '12x' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, mealType: 'voucher' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, maritalStatus: 'married2' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, dependents: '11' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS }, '2026-02-30'],
    [{ ...BASE_DEFAULTS }, '2025-12-31'],
    [{ ...BASE_DEFAULTS }, '2027-01-01']
  ];

  for (const [inp, dt] of badCases) {
    assert.equal(calc.computePtIrsNetto(inp, { evaluationDate: dt }).ok, false, `calc.js should reject ${JSON.stringify(inp)} @ ${dt}`);
    assert.equal(engine.evaluate(inp, { evaluationDate: dt }).actionsAllowed, false, `native engine should reject ${JSON.stringify(inp)} @ ${dt}`);
  }
});

test('Shell CSV formula-injection guard, clean share URL, and V2 storage opt-in/clear invariants', () => {
  assert.equal(shell.escapeCsvCell('=1+1'), `"'=1+1"`);
  assert.equal(shell.escapeCsvCell('+SUM(A1)'), `"'+SUM(A1)"`);
  assert.equal(shell.getCleanShareUrl('pt-irs-netto', { protocol: 'file:', origin: 'null', pathname: '/x' }), 'https://peterkuo.github.io/pt-irs-netto/');
  assert.equal(shell.getCleanShareUrl('pt-irs-netto', { protocol: 'https:', origin: 'https://example.test', pathname: '/pt-irs-netto/' }), 'https://example.test/pt-irs-netto/');
  assert.equal(calc.isValidStateV2(null), false);
  assert.equal(calc.isValidStateV2({ ...BASE_DEFAULTS, paySchedule: 'invalid' }), false);
  assert.equal(calc.isValidStateV2(BASE_DEFAULTS), true);
  assert.equal(Object.keys(calc.PRESETS).length, 4);
});
