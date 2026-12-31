# LAW-SPEC: Portugal 2026 14-Month Gross-to-Net Salary — IRS & Segurança Social (`pt-irs-netto`)

## 1. Metadata & Effective Window
- **App Slug**: `pt-irs-netto`
- **Jurisdiction**: Portugal — Continente (Autoridade Tributária e Aduaneira / Segurança Social)
- **Statute / Scheme**: Código do IRS (OE 2026 — Art. 68.º Continente 9-Bracket Table 12.5%–48.0%, Art. 68.º-A Solidarity Surcharge 2.5% > €80k / 5.0% > €250k, Art. 25.º Dedução Específica 8.54 × IAS = €4,587.09, Art. 69.º Quociente Conjugal, Art. 70.º Mínimo de Existência €12,880, Art. 78.º-A Dependents €600), Segurança Social TSU (11% Employee / 23.75% Employer), Portaria IAS 2026 (€537.13), RMMG/SMN 2026 (€920.00), Portaria n.º 51-B/2026/1 Subsídio de Alimentação (€6.15 cash / €10.46 card)
- **Active Law Window**: `2026-01-01` to `2026-12-31`
- **Review Due (`reviewDue`)**: `2027-01-15`
- **Currency & Rounding**: EUR (€); exact integer euro cents (`1 EUR = 100 cents`), `HALF_UP` rounding to 2 decimal places (`r2`).
- **R0 Status**: `R0-VERIFIED`

## 2. Official Primary Sources
| ID | Authority | Document / Page | Official URL |
|---|---|---|---|
| S1 | Portal das Finanças (AT) | Código do IRS — Art. 68.º (Escalões IRS Continente OE 2026), Art. 68.º-A (Taxa Adicional de Solidariedade), Art. 25.º (Dedução Específica), Art. 69.º (Quociente Conjugal), Art. 70.º (Mínimo de Existência), Art. 78.º-A (Dependentes) | https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/codigos_tributarios/cirs_rep/Pages/codigo-do-irs-indice.aspx |
| S2 | Segurança Social (seg-social.pt) | Taxas Contributivas — Trabalhadores por Conta de Outrem (11,00% trabalhador / 23,75% entidade empregadora) | https://www.seg-social.pt/trabalhadores-por-conta-de-outrem |
| S3 | Governo de Portugal / Diário da República | OE 2026, IAS 2026 (€537,13), RMMG/SMN 2026 (€920,00 Continente), Portaria n.º 51-B/2026/1 (Subsídio de Alimentação isento: €6,15 dinheiro / €10,46 cartão) | https://www.portugal.gov.pt/pt/gc24 |

## 3. Statutory Parameters, Rules & Exact Formula

### 3.1 Input Fields & Cross-Field Guards
| Field | Type | Range / Enum | Default | Guard / Validation Rule |
|---|---|---|---|---|
| `grossMonthlyEur` | money | `1.00` – `500000.00` | `2000.00` | Ungrouped EUR (<= 2 decimals). Monthly base gross salary paid 14×/yr in Portugal (12 regular months + Subsídio de Férias + Subsídio de Natal). |
| `paySchedule` | enum | `14x`, `duodecimos50`, `duodecimos100` | `14x` | Payout cadence for Férias & Natal subsidies; changes monthly cash-flow without changing annual tax. |
| `mealType` | enum | `card`, `cash`, `none` | `card` | Subsídio de Alimentação method (11 working months × 22 days = 242 days/yr). |
| `mealDailyEur` | money | `0.00` – `100.00` | `10.46` | Daily meal allowance in EUR (ignored when `mealType = none`). |
| `maritalStatus` | enum | `single`, `married1` | `single` | `single` (Single / Married 2 earners, splitting = 1) vs `married1` (Married 1 earner, Quociente Conjugal splitting = 2). |
| `dependents` | integer | `0` – `10` | `0` | Number of qualifying dependents (€600.00 annual IRS tax credit each, Art. 78.º-A CIRS). |

### 3.2 Core Statutory Rules (2026 Continente — OE 2026)
1. **Segurança Social (TSU)**: Employee **`11.00%`** of taxable gross; Employer **`23.75%`** of taxable gross (S2).
2. **2026 IAS & SMN (RMMG)**: IAS 2026 = **`€537.13`**; SMN Continente 2026 = **`€920.00/mo`** (14× = **`€12,880.00/yr`**) (S3).
3. **Subsídio de Alimentação (Portaria n.º 51-B/2026/1)**: Paid over 11 working months (22 days/mo = 242 days/yr). Exempt from IRS and SS up to **`€6.15/day`** (cash) or **`€10.46/day`** (meal card, 6.15 × 1.70 = 10.455 → 10.46); any excess above the daily limit is added to taxable gross for both 11% SS and IRS (S3).
4. **Dedução Específica (CIRS Art. 25.º)**: `min(annualTaxableGross, max(€4,587.09, employeeSsAnnual))`, where `€4,587.09 = 8.54 × €537.13` (IAS 2026) (S1, S3).
5. **2026 Continente IRS 9 Brackets (CIRS Art. 68.º, OE 2026)** on per-holder *rendimento coletável* (`annualTaxableIncome / splitting`):
   - `<= €8,342`: `12.5%` | `€8,342–€12,587`: `15.7%` | `€12,587–€17,838`: `21.2%` | `€17,838–€23,089`: `24.1%` | `€23,089–€29,397`: `31.1%` | `€29,397–€43,090`: `34.9%` | `€43,090–€46,566`: `43.1%` | `€46,566–€86,634`: `44.6%` | `> €86,634`: **`48.0%`** (S1).
6. **Solidarity Surcharge (CIRS Art. 68.º-A)**: **`2.5%`** on per-holder taxable income `€80,000–€250,000`; **`5.0%`** above `€250,000` (S1).
7. **Dependent Credits (CIRS Art. 78.º-A)**: **`€600.00`** per dependent deducted from annual IRS (floored at €0) (S1).
8. **Mínimo de Existência (CIRS Art. 70.º, OE 2026)**: **`€12,880.00/yr`** (`14 × €920.00` SMN 2026). Annual IRS cannot reduce `annualTaxableGross` below `€12,880.00`: `annualIrs = min(irsAfterCredits, max(0, annualTaxableGross - 12880.00))` (S1, S3).

### 3.3 Exact Calculation Algorithm
```text
annualBaseGross = grossMonthlyEur * 14
mealLimitDaily = card ? 10.46 : cash ? 6.15 : 0
effectiveMealDaily = (mealType == none) ? 0 : mealDailyEur
monthlyMealExempt = min(effectiveMealDaily, mealLimitDaily) * 22
annualMealTotal = effectiveMealDaily * 242
annualMealExempt = monthlyMealExempt * 11
annualMealTaxable = annualMealTotal - annualMealExempt
annualTaxableGross = annualBaseGross + annualMealTaxable
annualTotalComp = annualBaseGross + annualMealTotal

employeeSsMonthly = round2(grossMonthlyEur * 0.11)
employerSsMonthly = round2(grossMonthlyEur * 0.2375)
employeeSsAnnual = round2(annualTaxableGross * 0.11)
employerSsAnnual = round2(annualTaxableGross * 0.2375)

deducaoEspecifica = min(annualTaxableGross, max(4587.09, employeeSsAnnual))
annualTaxableIncome = max(0, annualTaxableGross - deducaoEspecifica)
splitting = (maritalStatus == married1) ? 2 : 1
perHolderTaxable = round2(annualTaxableIncome / splitting)

irsBracketTax = progressiveIrs2026(perHolderTaxable) * splitting
solidaritySurcharge = round2(max(0, min(perHolderTaxable, 250000) - 80000) * 0.025 + max(0, perHolderTaxable - 250000) * 0.05) * splitting
irsAfterCredits = max(0, irsBracketTax + solidaritySurcharge - dependents * 600.00)
annualIrs = min(irsAfterCredits, max(0, annualTaxableGross - 12880.00))

annualNetCash = annualTaxableGross - employeeSsAnnual - annualIrs
annualNetTotal = annualNetCash + annualMealExempt
avgMonthlyNet12 = round2(annualNetTotal / 12)
```

## 4. Independent Ground-Truth Spot Checks (6 Cases)
1. **Case 1 (2026 SMN €920/mo, no meal -> 14× = €12,880, €0 IRS via Mínimo de Existência)**: `grossMonthlyEur=920.00, mealType=none` → `employeeSsMonthlyEur=101.20`, `employerSsMonthlyEur=218.50`, `annualIrsEur=0.00`, `annualNetTotalEur=11463.20` (S1, S2, S3).
2. **Case 2 (Gross €1,000/mo, no meal -> Employee SS 11% = €110.00/mo, Employer SS 23.75% = €237.50/mo, Mínimo de Existência cap)**: `grossMonthlyEur=1000.00, mealType=none` → `employeeSsMonthlyEur=110.00`, `employerSsMonthlyEur=237.50`, `annualTaxableIncomeEur=9412.91`, `irsBracketTaxEur=1210.88`, `annualIrsEur=1120.00` (S1, S2, S3).
3. **Case 3 (Gross €2,000/mo, card €10.46/day -> Employee SS €220.00/mo, 2026 OE Brackets 1–5)**: `grossMonthlyEur=2000.00, mealType=card, mealDailyEur=10.46` → `employeeSsMonthlyEur=220.00`, `annualMealExemptEur=2531.32`, `annualTaxableIncomeEur=23412.91`, `irsBracketTaxEur=4188.65`, `annualIrsEur=4188.65`, `annualNetTotalEur=23262.67` (S1, S2, S3).
4. **Case 4 (Bracket 1–2 OE 2026 rate verification — Gross €1,200/mo, no meal)**: `grossMonthlyEur=1200.00, mealType=none` → `annualTaxableIncomeEur=12212.91` (`8,342 × 12.5% + 3,870.91 × 15.7% = 1,042.75 + 607.73 = €1,650.48` vs outdated 2025 brackets; pure-bracket check on €10,000 taxable = `8,342 × 12.5% + 1,658 × 15.7% = €1,303.06` vs 2025 €1,317.94) (S1).
5. **Case 5 (Solidarity Surcharge Art. 68.º-A 2.5% band — Gross €8,000/mo, no meal)**: `grossMonthlyEur=8000.00, mealType=none` → `employeeSsAnnualEur=12320.00`, `deducaoEspecificaEur=12320.00`, `annualTaxableIncomeEur=99680.00`, `solidaritySurchargeEur=492.00` (`2.5% × €19,680`) (S1, S2).
6. **Case 6 (Solidarity Surcharge Art. 68.º-A 5.0% band — Gross €25,000/mo, no meal)**: `grossMonthlyEur=25000.00, mealType=none` → `annualTaxableIncomeEur=311500.00`, `solidaritySurchargeEur=7325.00` (`2.5% × €170,000 + 5.0% × €61,500 = €4,250 + €3,075`) (S1).

## 5. Uncertainties & Open Questions
- None.

## 6. Change Verification Gate Log
| Date | Verified By | Status | Summary | Sources Checked |
|---|---|---|---|---|
| 2026-12-31 | codex-law-backfill | `implementation-bug` | Independent R0 audit found `calc.js` hardcoded 2025 IRS brackets, 2025 IAS (€522.50), and 2025 SMN (€870), causing Case 4 to return €1,317.94 vs 2026 €1,303.06. | S1, S2 |
| 2026-12-31 | calculator-kit-v1.2-upgrade | `verified-enacted-in-force` | Upgraded to 2026 OE Continente IRS 9-bracket table (12.5%–48.0%), 2026 IAS (€537.13), 2026 Dedução Específica (€4,587.09), 2026 SMN (€920.00) & Mínimo de Existência (€12,880.00), 2026 Subsídio de Alimentação limits (€6.15 cash / €10.46 card), and single-source-of-truth `calculator-kit v1.2` descriptor engine with 34 independent hand-calculated Oracles. | S1, S2, S3 |
