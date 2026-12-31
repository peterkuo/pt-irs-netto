# LAW-SPEC: Portugal 2026 Gross-to-Net Salary — IRS & Segurança Social (`pt-irs-netto`)

## 1. Metadata & Effective Window
- **App Slug**: `pt-irs-netto`
- **Jurisdiction**: Portugal (PT — Autoridade Tributária e Aduaneira / Segurança Social)
- **Statute / Scheme**: Código do IRS (CIRS Art. 68 Continente 2026 9-Bracket Table OE 2026: 12.5%–48.0%, Art. 68.º-A Solidarity Surcharge 2.5% > €80k / 5% > €250k) & Segurança Social TSU (11% Employee / 23.75% Employer)
- **Active Law Window**: `2026-01-01` to `2026-12-31`
- **Review Due (`reviewDue`)**: `2027-01-15`
- **Currency & Rounding**: EUR (€); rounded half-up to 2 decimal places (`r2`).
- **R0 Status**: `DRAFT`

## 2. Official Primary Sources
| ID | Authority | Document / Page | Official URL |
|---|---|---|---|
| S1 | Portal das Finanças (AT) | Código do IRS (Art. 68.º Escalões IRS Continente 2026 OE 2026; Art. 68.º-A Taxa Adicional de Solidariedade) | https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/codigos_tributarios/cirs_rep/Pages/codigo-do-irs-indice.aspx |
| S2 | Segurança Social (seg-social.pt) | Taxas Contributivas — Trabalhadores por Conta de Outrem (11 % trabalhador / 23,75 % entidade empregadora) | https://www.seg-social.pt/trabalhadores-por-conta-de-outrem |

## 3. Statutory Parameters, Rules & Exact Formula

### 3.1 Input Fields & Cross-Field Guards
| Field | Type | Range / Enum | Default | Guard / Validation Rule |
|---|---|---|---|---|
| `grossMonthlyEur` | number | `> 0` | `2000` | Gross monthly base salary in EUR (typically paid 14 months/yr in PT). |
| `annualTaxableEur` | number | `>= 0` | `20000` | Annual IRS taxable income (*rendimento coletável*) in EUR. |

### 3.2 Core Statutory Rules (2026 Continente)
1. **Segurança Social (TSU)**: Employee **`11.0%`** of gross; Employer **`23.75%`** of gross.
2. **2026 Continente IRS 9 Brackets (CIRS Art. 68, OE 2026)**:
   - `<= €8,342`: `12.5%` | `€8,342–€12,587`: `15.7%` | `€12,587–€17,838`: `21.2%` | `€17,838–€23,089`: `24.1%` | `€23,089–€29,397`: `31.1%` | `€29,397–€43,090`: `34.9%` | `€43,090–€46,566`: `43.1%` | `€46,566–€86,634`: `44.6%` | `> €86,634`: **`48.0%`**.
3. **Solidarity Surcharge (CIRS Art. 68.º-A)**: **`2.5%`** on taxable income `€80,000–€250,000`; **`5.0%`** above `€250,000`.

### 3.3 Exact Calculation Algorithm
```text
employeeSsMonthly = round2(grossMonthlyEur * 0.11)
employerSsMonthly = round2(grossMonthlyEur * 0.2375)
irsAnnual = round2(progressiveIrs2026(annualTaxableEur))
solidaritySurcharge = round2(max(0, min(annualTaxableEur, 250000) - 80000) * 0.025 + max(0, annualTaxableEur - 250000) * 0.05)
```

## 4. Independent Ground-Truth Spot Checks (5 Cases)
1. **Case 1 (Gross €1,000/mo -> Employee SS 11% = €110.00/mo, Employer SS 23.75% = €237.50/mo)**: `grossMonthlyEur=1000, employeeSsMonthly=110, employerSsMonthly=237.5` (S2).
2. **Case 2 (Gross €2,000/mo -> Employee SS 11% = €220.00/mo)**: `grossMonthlyEur=2000, employeeSsMonthly=220` (S2).
3. **Case 3 (Annual taxable €8,000 in Bracket 1 at 12.5% -> €1,000.00 IRS)**: `annualTaxableEur=8000, irsAnnual=1000` (S1).
4. **Case 4 (Annual taxable €10,000 across Brackets 1–2 -> 8,342×12.5% + 1,658×15.7% = €1,303.06 IRS)**: `annualTaxableEur=10000, irsAnnual=1303.06` (S1).
5. **Case 5 (Solidarity surcharge on €100,000 taxable -> 2.5% × €20,000 = €500.00)**: `annualTaxableEur=100000, solidaritySurcharge=500` (S1).

## 5. Uncertainties & Open Questions
- **Runtime Audit (`OUTDATED_YEAR`, `HIGH`)**: Runtime `calc.js` hardcodes 2025 brackets (`IRS_BRACKETS_2025`, `16.0%`/`21.5%`/`24.4%`/`31.4%` and `€8,059`/`€12,160` limits), 2025 IAS (`€522.50`), and 2025 SMN (`€870`); Spot Checks 1–3 & 5 match (`11%`/`23.75%` TSU, `€1,000` IRS on `€8k`, `€500` solidarity on `€100k`), but Spot Check 4 (`€10,000` taxable) returns `€1,317.94` instead of `€1,303.06`.

## 6. Change Verification Gate Log
| Date | Verified By | Status | Summary | Sources Checked |
|---|---|---|---|---|
| 2026-12-31 | codex-law-backfill | `implementation-bug` | Independent R0 audit found `calc.js` hardcodes 2025 IRS brackets, 2025 IAS (€522.50), and 2025 SMN (€870), causing Case 4 to return €1,317.94 vs 2026 €1,303.06. | S1, S2 |
