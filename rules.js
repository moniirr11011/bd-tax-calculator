// Tax rules for Bangladesh individual income tax.
// Every figure here comes from the Finance Act 2026 (Act No. 96 of 2026) and the
// Income Tax Act 2023 as summarised by the sources listed in README.md.
// To update for a new year: copy the "2026-27" block, change the figures, and add
// the new key to YEARS.
window.TAX_RULES = {
  YEARS: ["2026-27"],
  "2026-27": {
    label: { en: "Tax year 2026-27", bn: "করবর্ষ ২০২৬-২৭" },
    // Tax-free limits by taxpayer category (ITA 2023 s.18; Finance Act 2026)
    thresholds: {
      general: 400000,
      woman_senior: 450000,   // women, and anyone aged 65 or over
      disabled: 525000,       // persons with disability, third-gender
      freedom_fighter: 550000 // gazetted war-wounded freedom fighters, July warriors
    },
    disabledChildExtra: 50000, // per disabled child; only one parent may claim
    // Slabs applied above the tax-free limit
    slabs: [
      { width: 300000, rate: 0.10 },
      { width: 400000, rate: 0.15 },
      { width: 500000, rate: 0.20 },
      { width: 2000000, rate: 0.25 },
      { width: Infinity, rate: 0.30 }
    ],
    minimumTax: 5000,          // flat, nationwide, only if income exceeds the limit
    minimumTaxFirstTime: 1000, // first-time taxpayer
    // Investment tax rebate (s.78, Sixth Schedule Part 3): lowest of these
    rebate: { pctOfIncome: 0.03, pctOfInvestment: 0.10, cap: 750000 },
    // Salary exemption (Sixth Schedule Part 1 para 27): lower of 1/3 of salary or cap
    salaryExemption: { fraction: 1 / 3, cap: 500000 },
    // Net wealth surcharge, % of income tax (s.167)
    surcharge: [
      { key: "none", rate: 0 },
      { key: "w4_10", rate: 0.10 },
      { key: "w10_20", rate: 0.20 },
      { key: "w20_50", rate: 0.30 },
      { key: "w50", rate: 0.35 }
    ]
  }
};
