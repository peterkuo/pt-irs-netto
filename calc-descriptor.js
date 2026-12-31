'use strict';
// Auto-generated calculator-kit descriptor payload for classic script & CommonJS adapters.
(function (root) {
  const descriptor = Object.freeze({
  "schemaVersion": "1.0.0",
  "id": "pt-irs-netto",
  "revision": "1.2.0",
  "mode": "production",
  "templates": [
    "A",
    "B",
    "D"
  ],
  "crossPeriodPolicy": "eventDate",
  "LAW_META": {
    "region": "PT",
    "jurisdiction": "Portugal Continente (Autoridade Tributária e Aduaneira / Segurança Social)",
    "taxYear": 2026,
    "effectiveFrom": "2026-01-01",
    "effectiveTo": "2026-12-31",
    "reviewDue": "2027-01-15",
    "authority": "Autoridade Tributária e Aduaneira (AT) & Segurança Social — CIRS OE 2026",
    "officialUrl": "https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/codigos_tributarios/cirs_rep/Pages/codigo-do-irs-indice.aspx",
    "checkedAt": "2026-12-31",
    "timeZone": "Europe/Lisbon",
    "sources": [
      "Portal das Finanças (AT) — Código do IRS (OE 2026 Art. 68.º Continente 9-Bracket Table 12.5%–48.0%, Art. 68.º-A Solidarity Surcharge 2.5%/5.0%, Art. 25.º Dedução Específica €4,587.09, Art. 69.º Quociente Conjugal, Art. 70.º Mínimo de Existência €12,880.00, Art. 78.º-A €600/dependent).",
      "Segurança Social (seg-social.pt) — Taxas Contributivas Trabalhadores por Conta de Outrem (11.00% Employee / 23.75% Employer).",
      "Diário da República — 2026 IAS (€537.13), 2026 RMMG/SMN Continente (€920.00/mo), Portaria n.º 51-B/2026/1 Subsídio de Alimentação (€6.15/day cash, €10.46/day meal card)."
    ],
    "exclusions": [
      "Applies to Mainland Portugal (Continente) Category A employment income; Madeira and Açores apply distinct regional IRS brackets and minimum wages.",
      "Models annual IRS settlement (liquidação anual) rather than monthly AT withholding tables, and excludes IRS Jovem, general/health/education/rent tax credits, and NHR/IFICI regimes."
    ],
    "assumptions": [
      "All EUR amounts are computed in exact integer euro cents (1 EUR = 100 cents) with HALF_UP rounding to 2 decimal places.",
      "Meal allowance (Subsídio de Alimentação) is computed over 11 working months × 22 days = 242 working days/year; excess above €10.46/day (card) or €6.15/day (cash) is subject to 11% SS and IRS."
    ]
  },
  "privacy": {
    "storage": "optIn",
    "share": "none",
    "shareFields": [],
    "allowSensitiveShare": false
  },
  "ruleSets": [
    {
      "id": "pt-irs-netto-2026",
      "from": "2026-01-01",
      "toExclusive": "2027-01-01",
      "paramsRef": "pt2026"
    }
  ],
  "format": {
    "currency": "EUR",
    "moneyDigits": 2,
    "decimal": ".",
    "group": ",",
    "date": "YYYY-MM-DD",
    "rounding": "HALF_UP"
  },
  "inputs": [
    {
      "id": "grossMonthlyEur",
      "type": "money",
      "min": "100",
      "max": "50000000",
      "default": "2000.00",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "paySchedule",
      "type": "enum",
      "options": [
        "14x",
        "duodecimos50",
        "duodecimos100"
      ],
      "default": "14x",
      "privacy": "private",
      "required": true
    },
    {
      "id": "mealType",
      "type": "enum",
      "options": [
        "card",
        "cash",
        "none"
      ],
      "default": "card",
      "privacy": "private",
      "required": true
    },
    {
      "id": "mealDailyEur",
      "type": "money",
      "min": "0",
      "max": "10000",
      "default": "10.46",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "maritalStatus",
      "type": "enum",
      "options": [
        "single",
        "married1"
      ],
      "default": "single",
      "privacy": "private",
      "required": true
    },
    {
      "id": "dependents",
      "type": "integer",
      "min": "0",
      "max": "10",
      "default": "0",
      "privacy": "private",
      "required": true
    }
  ],
  "params": {
    "pt2026": {
      "zero": "0",
      "one": "1",
      "two": "2",
      "eleven": "11",
      "twelve": "12",
      "thirteen": "13",
      "fourteen": "14",
      "twentyTwo": "22",
      "twentyEight": "28",
      "oneSixtyEight": "168",
      "twoFortyTwo": "242",
      "tenThousand": "10000",
      "ssEmpBps": "1100",
      "ssEmprBps": "2375",
      "deducaoEspMinCents": "458709",
      "minExistenciaCents": "1288000",
      "depCreditCents": "60000",
      "b1Cap": "834200",
      "b2Cap": "1258700",
      "b3Cap": "1783800",
      "b4Cap": "2308900",
      "b5Cap": "2939700",
      "b6Cap": "4309000",
      "b7Cap": "4656600",
      "b8Cap": "8663400",
      "r1Bps": "1250",
      "r2Bps": "1570",
      "r3Bps": "2120",
      "r4Bps": "2410",
      "r5Bps": "3110",
      "r6Bps": "3490",
      "r7Bps": "4310",
      "r8Bps": "4460",
      "r9Bps": "4800",
      "sol1Cap": "8000000",
      "sol2Cap": "25000000",
      "sol1Bps": "250",
      "sol2Bps": "500",
      "validScheduleTable": {
        "14x": "1",
        "duodecimos50": "1",
        "duodecimos100": "1"
      },
      "scheduleMonthNumTable": {
        "14x": "1",
        "duodecimos50": "13",
        "duodecimos100": "1"
      },
      "scheduleMonthDenTable": {
        "14x": "14",
        "duodecimos50": "168",
        "duodecimos100": "12"
      },
      "scheduleSubNumTable": {
        "14x": "1",
        "duodecimos50": "1",
        "duodecimos100": "0"
      },
      "scheduleSubDenTable": {
        "14x": "14",
        "duodecimos50": "28",
        "duodecimos100": "1"
      },
      "validMealTypeTable": {
        "card": "1",
        "cash": "1",
        "none": "1"
      },
      "mealLimitDailyTable": {
        "card": "1046",
        "cash": "615",
        "none": "0"
      },
      "mealActiveTable": {
        "card": "1",
        "cash": "1",
        "none": "0"
      },
      "validMaritalTable": {
        "single": "1",
        "married1": "1"
      },
      "splittingTable": {
        "single": "1",
        "married1": "2"
      }
    }
  },
  "nodes": [
    {
      "id": "guardGross",
      "op": "round.clamp",
      "args": [
        "$in.grossMonthlyEur"
      ],
      "hardMin": "100",
      "hardMax": "50000000",
      "errorField": "grossMonthlyEur"
    },
    {
      "id": "schedValidRaw",
      "op": "lookup.exact",
      "args": [
        "$p.validScheduleTable",
        "$in.paySchedule"
      ]
    },
    {
      "id": "guardSchedule",
      "op": "round.clamp",
      "args": [
        "$n.schedValidRaw"
      ],
      "hardMin": "1",
      "hardMax": "1",
      "errorField": "paySchedule"
    },
    {
      "id": "mealValidRaw",
      "op": "lookup.exact",
      "args": [
        "$p.validMealTypeTable",
        "$in.mealType"
      ]
    },
    {
      "id": "guardMealType",
      "op": "round.clamp",
      "args": [
        "$n.mealValidRaw"
      ],
      "hardMin": "1",
      "hardMax": "1",
      "errorField": "mealType"
    },
    {
      "id": "guardMealDaily",
      "op": "round.clamp",
      "args": [
        "$in.mealDailyEur"
      ],
      "hardMin": "0",
      "hardMax": "10000",
      "errorField": "mealDailyEur"
    },
    {
      "id": "maritalValidRaw",
      "op": "lookup.exact",
      "args": [
        "$p.validMaritalTable",
        "$in.maritalStatus"
      ]
    },
    {
      "id": "guardMarital",
      "op": "round.clamp",
      "args": [
        "$n.maritalValidRaw"
      ],
      "hardMin": "1",
      "hardMax": "1",
      "errorField": "maritalStatus"
    },
    {
      "id": "guardDeps",
      "op": "round.clamp",
      "args": [
        "$in.dependents"
      ],
      "hardMin": "0",
      "hardMax": "10",
      "errorField": "dependents"
    },
    {
      "id": "annualBaseGrossEur",
      "op": "math.mul",
      "args": [
        "$in.grossMonthlyEur",
        "$p.fourteen"
      ],
      "requires": [
        "$n.guardGross",
        "$n.guardSchedule",
        "$n.guardMealType",
        "$n.guardMealDaily",
        "$n.guardMarital",
        "$n.guardDeps"
      ]
    },
    {
      "id": "mealActiveNum",
      "op": "lookup.exact",
      "args": [
        "$p.mealActiveTable",
        "$in.mealType"
      ]
    },
    {
      "id": "isMealActive",
      "op": "logic.eq",
      "args": [
        "$n.mealActiveNum",
        "$p.one"
      ]
    },
    {
      "id": "mealLimitDailyCents",
      "op": "lookup.exact",
      "args": [
        "$p.mealLimitDailyTable",
        "$in.mealType"
      ]
    },
    {
      "id": "effectiveMealDailyCents",
      "op": "logic.if",
      "args": [
        "$n.isMealActive",
        "$in.mealDailyEur",
        "$p.zero"
      ]
    },
    {
      "id": "dailyMealExemptCents",
      "op": "math.min",
      "args": [
        "$n.effectiveMealDailyCents",
        "$n.mealLimitDailyCents"
      ]
    },
    {
      "id": "monthlyMealExemptCents",
      "op": "math.mul",
      "args": [
        "$n.dailyMealExemptCents",
        "$p.twentyTwo"
      ]
    },
    {
      "id": "annualMealTotalEur",
      "op": "math.mul",
      "args": [
        "$n.effectiveMealDailyCents",
        "$p.twoFortyTwo"
      ]
    },
    {
      "id": "annualMealExemptEur",
      "op": "math.mul",
      "args": [
        "$n.monthlyMealExemptCents",
        "$p.eleven"
      ]
    },
    {
      "id": "annualMealTaxableEur",
      "op": "math.sub",
      "args": [
        "$n.annualMealTotalEur",
        "$n.annualMealExemptEur"
      ]
    },
    {
      "id": "annualTaxableGrossEur",
      "op": "math.add",
      "args": [
        "$n.annualBaseGrossEur",
        "$n.annualMealTaxableEur"
      ]
    },
    {
      "id": "annualTotalCompEur",
      "op": "math.add",
      "args": [
        "$n.annualBaseGrossEur",
        "$n.annualMealTotalEur"
      ]
    },
    {
      "id": "employeeSsMonthlyEur",
      "op": "math.mulDivRound",
      "args": [
        "$in.grossMonthlyEur",
        "$p.ssEmpBps",
        "$p.tenThousand"
      ],
      "rounding": "HALF_UP",
      "requires": [
        "$n.guardGross"
      ]
    },
    {
      "id": "employerSsMonthlyEur",
      "op": "math.mulDivRound",
      "args": [
        "$in.grossMonthlyEur",
        "$p.ssEmprBps",
        "$p.tenThousand"
      ],
      "rounding": "HALF_UP",
      "requires": [
        "$n.guardGross"
      ]
    },
    {
      "id": "employeeSsAnnualEur",
      "op": "math.mulDivRound",
      "args": [
        "$n.annualTaxableGrossEur",
        "$p.ssEmpBps",
        "$p.tenThousand"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "employerSsAnnualEur",
      "op": "math.mulDivRound",
      "args": [
        "$n.annualTaxableGrossEur",
        "$p.ssEmprBps",
        "$p.tenThousand"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "deducaoMaxFloor",
      "op": "math.max",
      "args": [
        "$p.deducaoEspMinCents",
        "$n.employeeSsAnnualEur"
      ]
    },
    {
      "id": "deducaoEspecificaEur",
      "op": "math.min",
      "args": [
        "$n.annualTaxableGrossEur",
        "$n.deducaoMaxFloor"
      ]
    },
    {
      "id": "taxableRaw",
      "op": "math.sub",
      "args": [
        "$n.annualTaxableGrossEur",
        "$n.deducaoEspecificaEur"
      ]
    },
    {
      "id": "annualTaxableIncomeEur",
      "op": "math.max",
      "args": [
        "$p.zero",
        "$n.taxableRaw"
      ]
    },
    {
      "id": "splitting",
      "op": "lookup.exact",
      "args": [
        "$p.splittingTable",
        "$in.maritalStatus"
      ]
    },
    {
      "id": "perHolderTaxable",
      "op": "math.divRound",
      "args": [
        "$n.annualTaxableIncomeEur",
        "$n.splitting"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "w1",
      "op": "math.min",
      "args": [
        "$n.perHolderTaxable",
        "$p.b1Cap"
      ]
    },
    {
      "id": "m2",
      "op": "math.min",
      "args": [
        "$n.perHolderTaxable",
        "$p.b2Cap"
      ]
    },
    {
      "id": "d2",
      "op": "math.sub",
      "args": [
        "$n.m2",
        "$p.b1Cap"
      ]
    },
    {
      "id": "w2",
      "op": "math.max",
      "args": [
        "$p.zero",
        "$n.d2"
      ]
    },
    {
      "id": "m3",
      "op": "math.min",
      "args": [
        "$n.perHolderTaxable",
        "$p.b3Cap"
      ]
    },
    {
      "id": "d3",
      "op": "math.sub",
      "args": [
        "$n.m3",
        "$p.b2Cap"
      ]
    },
    {
      "id": "w3",
      "op": "math.max",
      "args": [
        "$p.zero",
        "$n.d3"
      ]
    },
    {
      "id": "m4",
      "op": "math.min",
      "args": [
        "$n.perHolderTaxable",
        "$p.b4Cap"
      ]
    },
    {
      "id": "d4",
      "op": "math.sub",
      "args": [
        "$n.m4",
        "$p.b3Cap"
      ]
    },
    {
      "id": "w4",
      "op": "math.max",
      "args": [
        "$p.zero",
        "$n.d4"
      ]
    },
    {
      "id": "m5",
      "op": "math.min",
      "args": [
        "$n.perHolderTaxable",
        "$p.b5Cap"
      ]
    },
    {
      "id": "d5",
      "op": "math.sub",
      "args": [
        "$n.m5",
        "$p.b4Cap"
      ]
    },
    {
      "id": "w5",
      "op": "math.max",
      "args": [
        "$p.zero",
        "$n.d5"
      ]
    },
    {
      "id": "m6",
      "op": "math.min",
      "args": [
        "$n.perHolderTaxable",
        "$p.b6Cap"
      ]
    },
    {
      "id": "d6",
      "op": "math.sub",
      "args": [
        "$n.m6",
        "$p.b5Cap"
      ]
    },
    {
      "id": "w6",
      "op": "math.max",
      "args": [
        "$p.zero",
        "$n.d6"
      ]
    },
    {
      "id": "m7",
      "op": "math.min",
      "args": [
        "$n.perHolderTaxable",
        "$p.b7Cap"
      ]
    },
    {
      "id": "d7",
      "op": "math.sub",
      "args": [
        "$n.m7",
        "$p.b6Cap"
      ]
    },
    {
      "id": "w7",
      "op": "math.max",
      "args": [
        "$p.zero",
        "$n.d7"
      ]
    },
    {
      "id": "m8",
      "op": "math.min",
      "args": [
        "$n.perHolderTaxable",
        "$p.b8Cap"
      ]
    },
    {
      "id": "d8",
      "op": "math.sub",
      "args": [
        "$n.m8",
        "$p.b7Cap"
      ]
    },
    {
      "id": "w8",
      "op": "math.max",
      "args": [
        "$p.zero",
        "$n.d8"
      ]
    },
    {
      "id": "d9",
      "op": "math.sub",
      "args": [
        "$n.perHolderTaxable",
        "$p.b8Cap"
      ]
    },
    {
      "id": "w9",
      "op": "math.max",
      "args": [
        "$p.zero",
        "$n.d9"
      ]
    },
    {
      "id": "t1",
      "op": "math.mul",
      "args": [
        "$n.w1",
        "$p.r1Bps"
      ]
    },
    {
      "id": "t2",
      "op": "math.mul",
      "args": [
        "$n.w2",
        "$p.r2Bps"
      ]
    },
    {
      "id": "t3",
      "op": "math.mul",
      "args": [
        "$n.w3",
        "$p.r3Bps"
      ]
    },
    {
      "id": "t4",
      "op": "math.mul",
      "args": [
        "$n.w4",
        "$p.r4Bps"
      ]
    },
    {
      "id": "t5",
      "op": "math.mul",
      "args": [
        "$n.w5",
        "$p.r5Bps"
      ]
    },
    {
      "id": "t6",
      "op": "math.mul",
      "args": [
        "$n.w6",
        "$p.r6Bps"
      ]
    },
    {
      "id": "t7",
      "op": "math.mul",
      "args": [
        "$n.w7",
        "$p.r7Bps"
      ]
    },
    {
      "id": "t8",
      "op": "math.mul",
      "args": [
        "$n.w8",
        "$p.r8Bps"
      ]
    },
    {
      "id": "t9",
      "op": "math.mul",
      "args": [
        "$n.w9",
        "$p.r9Bps"
      ]
    },
    {
      "id": "s12",
      "op": "math.add",
      "args": [
        "$n.t1",
        "$n.t2"
      ]
    },
    {
      "id": "s34",
      "op": "math.add",
      "args": [
        "$n.t3",
        "$n.t4"
      ]
    },
    {
      "id": "s56",
      "op": "math.add",
      "args": [
        "$n.t5",
        "$n.t6"
      ]
    },
    {
      "id": "s78",
      "op": "math.add",
      "args": [
        "$n.t7",
        "$n.t8"
      ]
    },
    {
      "id": "s14",
      "op": "math.add",
      "args": [
        "$n.s12",
        "$n.s34"
      ]
    },
    {
      "id": "s58",
      "op": "math.add",
      "args": [
        "$n.s56",
        "$n.s78"
      ]
    },
    {
      "id": "s18",
      "op": "math.add",
      "args": [
        "$n.s14",
        "$n.s58"
      ]
    },
    {
      "id": "sAll",
      "op": "math.add",
      "args": [
        "$n.s18",
        "$n.t9"
      ]
    },
    {
      "id": "bracketTaxPerHolder",
      "op": "math.divRound",
      "args": [
        "$n.sAll",
        "$p.tenThousand"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "irsBracketTaxEur",
      "op": "math.mul",
      "args": [
        "$n.bracketTaxPerHolder",
        "$n.splitting"
      ]
    },
    {
      "id": "solMin",
      "op": "math.min",
      "args": [
        "$n.perHolderTaxable",
        "$p.sol2Cap"
      ]
    },
    {
      "id": "solDiff1",
      "op": "math.sub",
      "args": [
        "$n.solMin",
        "$p.sol1Cap"
      ]
    },
    {
      "id": "solBand1",
      "op": "math.max",
      "args": [
        "$p.zero",
        "$n.solDiff1"
      ]
    },
    {
      "id": "solDiff2",
      "op": "math.sub",
      "args": [
        "$n.perHolderTaxable",
        "$p.sol2Cap"
      ]
    },
    {
      "id": "solBand2",
      "op": "math.max",
      "args": [
        "$p.zero",
        "$n.solDiff2"
      ]
    },
    {
      "id": "solNum1",
      "op": "math.mul",
      "args": [
        "$n.solBand1",
        "$p.sol1Bps"
      ]
    },
    {
      "id": "solNum2",
      "op": "math.mul",
      "args": [
        "$n.solBand2",
        "$p.sol2Bps"
      ]
    },
    {
      "id": "solNumTotal",
      "op": "math.add",
      "args": [
        "$n.solNum1",
        "$n.solNum2"
      ]
    },
    {
      "id": "solPerHolder",
      "op": "math.divRound",
      "args": [
        "$n.solNumTotal",
        "$p.tenThousand"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "solidaritySurchargeEur",
      "op": "math.mul",
      "args": [
        "$n.solPerHolder",
        "$n.splitting"
      ]
    },
    {
      "id": "irsBeforeCredits",
      "op": "math.add",
      "args": [
        "$n.irsBracketTaxEur",
        "$n.solidaritySurchargeEur"
      ]
    },
    {
      "id": "depCreditTotal",
      "op": "math.mul",
      "args": [
        "$in.dependents",
        "$p.depCreditCents"
      ]
    },
    {
      "id": "irsSubDep",
      "op": "math.sub",
      "args": [
        "$n.irsBeforeCredits",
        "$n.depCreditTotal"
      ]
    },
    {
      "id": "irsAfterCredits",
      "op": "math.max",
      "args": [
        "$p.zero",
        "$n.irsSubDep"
      ]
    },
    {
      "id": "minExistDiff",
      "op": "math.sub",
      "args": [
        "$n.annualTaxableGrossEur",
        "$p.minExistenciaCents"
      ]
    },
    {
      "id": "maxAllowedByMinExist",
      "op": "math.max",
      "args": [
        "$p.zero",
        "$n.minExistDiff"
      ]
    },
    {
      "id": "annualIrsEur",
      "op": "math.min",
      "args": [
        "$n.irsAfterCredits",
        "$n.maxAllowedByMinExist"
      ]
    },
    {
      "id": "minExistApplied",
      "op": "logic.gt",
      "args": [
        "$n.irsAfterCredits",
        "$n.maxAllowedByMinExist"
      ]
    },
    {
      "id": "totalDedAnnual",
      "op": "math.add",
      "args": [
        "$n.employeeSsAnnualEur",
        "$n.annualIrsEur"
      ]
    },
    {
      "id": "annualNetCashEur",
      "op": "math.sub",
      "args": [
        "$n.annualTaxableGrossEur",
        "$n.totalDedAnnual"
      ]
    },
    {
      "id": "annualNetTotalEur",
      "op": "math.add",
      "args": [
        "$n.annualNetCashEur",
        "$n.annualMealExemptEur"
      ]
    },
    {
      "id": "avgMonthlyNet12Eur",
      "op": "math.divRound",
      "args": [
        "$n.annualNetTotalEur",
        "$p.twelve"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "schedMonthNum",
      "op": "lookup.exact",
      "args": [
        "$p.scheduleMonthNumTable",
        "$in.paySchedule"
      ]
    },
    {
      "id": "schedMonthDen",
      "op": "lookup.exact",
      "args": [
        "$p.scheduleMonthDenTable",
        "$in.paySchedule"
      ]
    },
    {
      "id": "workingMonthCash",
      "op": "math.mulDivRound",
      "args": [
        "$n.annualNetCashEur",
        "$n.schedMonthNum",
        "$n.schedMonthDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "workingMonthNetEur",
      "op": "math.add",
      "args": [
        "$n.workingMonthCash",
        "$n.monthlyMealExemptCents"
      ]
    },
    {
      "id": "schedSubNum",
      "op": "lookup.exact",
      "args": [
        "$p.scheduleSubNumTable",
        "$in.paySchedule"
      ]
    },
    {
      "id": "schedSubDen",
      "op": "lookup.exact",
      "args": [
        "$p.scheduleSubDenTable",
        "$in.paySchedule"
      ]
    },
    {
      "id": "subsidyNetEachEur",
      "op": "math.mulDivRound",
      "args": [
        "$n.annualNetCashEur",
        "$n.schedSubNum",
        "$n.schedSubDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "employerTotalCostEur",
      "op": "math.add",
      "args": [
        "$n.annualTotalCompEur",
        "$n.employerSsAnnualEur"
      ]
    },
    {
      "id": "gtB8",
      "op": "logic.gt",
      "args": [
        "$n.perHolderTaxable",
        "$p.b8Cap"
      ]
    },
    {
      "id": "gtB7",
      "op": "logic.gt",
      "args": [
        "$n.perHolderTaxable",
        "$p.b7Cap"
      ]
    },
    {
      "id": "gtB6",
      "op": "logic.gt",
      "args": [
        "$n.perHolderTaxable",
        "$p.b6Cap"
      ]
    },
    {
      "id": "gtB5",
      "op": "logic.gt",
      "args": [
        "$n.perHolderTaxable",
        "$p.b5Cap"
      ]
    },
    {
      "id": "gtB4",
      "op": "logic.gt",
      "args": [
        "$n.perHolderTaxable",
        "$p.b4Cap"
      ]
    },
    {
      "id": "gtB3",
      "op": "logic.gt",
      "args": [
        "$n.perHolderTaxable",
        "$p.b3Cap"
      ]
    },
    {
      "id": "gtB2",
      "op": "logic.gt",
      "args": [
        "$n.perHolderTaxable",
        "$p.b2Cap"
      ]
    },
    {
      "id": "gtB1",
      "op": "logic.gt",
      "args": [
        "$n.perHolderTaxable",
        "$p.b1Cap"
      ]
    },
    {
      "id": "mr12",
      "op": "logic.if",
      "args": [
        "$n.gtB1",
        "$p.r2Bps",
        "$p.r1Bps"
      ]
    },
    {
      "id": "mr13",
      "op": "logic.if",
      "args": [
        "$n.gtB2",
        "$p.r3Bps",
        "$n.mr12"
      ]
    },
    {
      "id": "mr14",
      "op": "logic.if",
      "args": [
        "$n.gtB3",
        "$p.r4Bps",
        "$n.mr13"
      ]
    },
    {
      "id": "mr15",
      "op": "logic.if",
      "args": [
        "$n.gtB4",
        "$p.r5Bps",
        "$n.mr14"
      ]
    },
    {
      "id": "mr16",
      "op": "logic.if",
      "args": [
        "$n.gtB5",
        "$p.r6Bps",
        "$n.mr15"
      ]
    },
    {
      "id": "mr17",
      "op": "logic.if",
      "args": [
        "$n.gtB6",
        "$p.r7Bps",
        "$n.mr16"
      ]
    },
    {
      "id": "mr18",
      "op": "logic.if",
      "args": [
        "$n.gtB7",
        "$p.r8Bps",
        "$n.mr17"
      ]
    },
    {
      "id": "mrAll",
      "op": "logic.if",
      "args": [
        "$n.gtB8",
        "$p.r9Bps",
        "$n.mr18"
      ]
    },
    {
      "id": "topMarginalRateBps",
      "op": "math.add",
      "args": [
        "$n.mrAll",
        "$p.zero"
      ]
    },
    {
      "id": "effectiveIrsRateBps",
      "op": "math.mulDivRound",
      "args": [
        "$n.annualIrsEur",
        "$p.tenThousand",
        "$n.annualTaxableGrossEur"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "takeHomePctBps",
      "op": "math.mulDivRound",
      "args": [
        "$n.annualNetTotalEur",
        "$p.tenThousand",
        "$n.annualTotalCompEur"
      ],
      "rounding": "HALF_UP"
    }
  ],
  "outputs": [
    {
      "id": "annualBaseGrossEur",
      "ref": "$n.annualBaseGrossEur",
      "type": "money",
      "role": "secondary"
    },
    {
      "id": "annualMealTotalEur",
      "ref": "$n.annualMealTotalEur",
      "type": "money",
      "role": "secondary"
    },
    {
      "id": "annualMealExemptEur",
      "ref": "$n.annualMealExemptEur",
      "type": "money",
      "role": "secondary"
    },
    {
      "id": "annualMealTaxableEur",
      "ref": "$n.annualMealTaxableEur",
      "type": "money",
      "role": "secondary"
    },
    {
      "id": "employeeSsMonthlyEur",
      "ref": "$n.employeeSsMonthlyEur",
      "type": "money",
      "role": "secondary"
    },
    {
      "id": "employerSsMonthlyEur",
      "ref": "$n.employerSsMonthlyEur",
      "type": "money",
      "role": "secondary"
    },
    {
      "id": "employeeSsAnnualEur",
      "ref": "$n.employeeSsAnnualEur",
      "type": "money",
      "role": "secondary"
    },
    {
      "id": "employerSsAnnualEur",
      "ref": "$n.employerSsAnnualEur",
      "type": "money",
      "role": "secondary"
    },
    {
      "id": "deducaoEspecificaEur",
      "ref": "$n.deducaoEspecificaEur",
      "type": "money",
      "role": "secondary"
    },
    {
      "id": "annualTaxableIncomeEur",
      "ref": "$n.annualTaxableIncomeEur",
      "type": "money",
      "role": "secondary"
    },
    {
      "id": "irsBracketTaxEur",
      "ref": "$n.irsBracketTaxEur",
      "type": "money",
      "role": "secondary"
    },
    {
      "id": "solidaritySurchargeEur",
      "ref": "$n.solidaritySurchargeEur",
      "type": "money",
      "role": "secondary"
    },
    {
      "id": "annualIrsEur",
      "ref": "$n.annualIrsEur",
      "type": "money",
      "role": "secondary"
    },
    {
      "id": "minExistApplied",
      "ref": "$n.minExistApplied",
      "type": "boolean",
      "role": "secondary"
    },
    {
      "id": "annualNetTotalEur",
      "ref": "$n.annualNetTotalEur",
      "type": "money",
      "role": "primary"
    },
    {
      "id": "workingMonthNetEur",
      "ref": "$n.workingMonthNetEur",
      "type": "money",
      "role": "secondary"
    },
    {
      "id": "subsidyNetEachEur",
      "ref": "$n.subsidyNetEachEur",
      "type": "money",
      "role": "secondary"
    },
    {
      "id": "avgMonthlyNet12Eur",
      "ref": "$n.avgMonthlyNet12Eur",
      "type": "money",
      "role": "secondary"
    },
    {
      "id": "employerTotalCostEur",
      "ref": "$n.employerTotalCostEur",
      "type": "money",
      "role": "secondary"
    },
    {
      "id": "topMarginalRateBps",
      "ref": "$n.topMarginalRateBps",
      "type": "integer",
      "role": "secondary"
    },
    {
      "id": "effectiveIrsRateBps",
      "ref": "$n.effectiveIrsRateBps",
      "type": "integer",
      "role": "secondary"
    },
    {
      "id": "takeHomePctBps",
      "ref": "$n.takeHomePctBps",
      "type": "integer",
      "role": "secondary"
    }
  ],
  "layout": {
    "blocks": [
      {
        "type": "header"
      },
      {
        "type": "quickInputs"
      },
      {
        "type": "kpi",
        "refs": [
          "annualNetTotalEur",
          "workingMonthNetEur",
          "annualIrsEur",
          "employeeSsAnnualEur"
        ]
      },
      {
        "type": "breakdown"
      },
      {
        "type": "actions"
      },
      {
        "type": "sources"
      }
    ]
  },
  "oracles": {
    "file": "tools/oracles/index.json"
  },
  "acceptance": {
    "desktopMaxWidth": 1280,
    "mobileMinWidth": 360,
    "capabilities": [
      "amount",
      "boundary",
      "field"
    ]
  }
});
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = descriptor;
  } else {
    root.CalculatorDescriptor = descriptor;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this));
