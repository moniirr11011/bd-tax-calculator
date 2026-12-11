# BD Income Tax Calculator 2026-27

A free mobile app for Bangladeshi taxpayers. You enter your salary and other income, and it works out your income tax for tax year 2026-27 under the Income Tax Act 2023 and the Finance Act 2026. It shows the full working, in English or Bangla.

**Web version:** https://moniirr11011.github.io/bd-tax-calculator/
**Android:** coming to Google Play.

## Why this project exists

Most salaried people and small taxpayers in Bangladesh don't know how much tax they owe until they sit down to file their return, and many pay someone just to do the sum. This app gives the answer in seconds, shows every step (salary exemption, slabs, investment rebate, minimum tax, wealth surcharge) and works offline. The aim is to help taxpayers plan their investments and their monthly tax deduction early in the year, not in a rush at the deadline.

The project is built and maintained by **Monirul Islam ACA**, a chartered accountant (ICAB) from Chattogram. It is the first app of **BD Tax Advisory**.

## What it calculates

| Step | Rule used (tax year 2026-27) |
|---|---|
| Salary exemption | Lower of 1/3 of gross salary or Tk 5,00,000 |
| Tax-free limit | General Tk 4,00,000 · Women and 65+ Tk 4,50,000 · Disability / third gender Tk 5,25,000 · War-wounded freedom fighters / July warriors Tk 5,50,000 · +Tk 50,000 per disabled child (one parent) |
| Slabs above the limit | Next 3 lakh 10% · next 4 lakh 15% · next 5 lakh 20% · next 20 lakh 25% · rest 30% |
| Investment rebate | Lowest of 3% of taxable income, 10% of eligible investment, or Tk 7,50,000 |
| Minimum tax | Tk 5,000 anywhere in Bangladesh (Tk 1,000 for a first-time taxpayer), only if income is above the tax-free limit |
| Wealth surcharge | 10% / 20% / 30% / 35% of tax, depending on net wealth (over Tk 4 crore, or more than one car, or a house over 8,000 sq ft) |

All figures live in one file, `www/rules.js`, so a new budget can be added in minutes. The calculation is in `www/calc.js`. `test/calc.test.js` checks it against worked examples, including a published one (income Tk 12,00,000 with Tk 2,00,000 investment gives Tk 90,000 tax).

**Not covered yet:** final-tax income (for example savings certificate interest already taxed at source), special rates, and tax credits other than investment. The app shows an estimate. Taxpayers should check with NBR guidance or an adviser before filing.

## Features

- English and Bangla, switch with one tap
- Works fully offline; nothing is sent to any server
- Remembers your last figures on your phone
- Slab-by-slab breakdown, monthly tax estimate and effective rate
- "Tax already paid" field shows what is still to pay or refundable
- Save as PDF / print, and share the result

## How it is built

- Plain HTML, CSS and JavaScript in `www/`, so the same code is the website and the app
- Wrapped as an Android app with [Capacitor](https://capacitorjs.com)
- **GitHub Actions** builds the signed Android App Bundle (`.aab`) for Google Play on every update (`.github/workflows/android.yml`)
- **GitHub Pages** publishes the web version and the privacy policy (`.github/workflows/pages.yml`)

## Sources for the tax rules

- Income Tax Act 2023 (ss. 18, 78, 167; Sixth Schedule Parts 1 and 3)
- Finance Act 2026 (Act No. 96 of 2026), Schedule 2
- The Daily Star, "Finance Bill passed, tax-free income threshold set at Tk 4 lakh for FY2026-27"
- BD Advocacy, "Income Tax Rates and Tax-Free Limit 2026-27" (worked example used in the tests)
- Smart Accountant BD, "Income tax FAQ 2026-27"

## Contact

Monirul Islam ACA, BD Tax Advisory, monir.islam.monirul@gmail.com

## Disclaimer

This app is a calculation aid, not tax advice. The publisher is not responsible for decisions made using it.
