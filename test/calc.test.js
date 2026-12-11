// Checks the calculator against worked examples. Run: npm test
const assert = require("assert");
globalThis.window = globalThis;
require("../www/rules.js");
const calc = require("../www/calc.js");
const R = TAX_RULES["2026-27"];
// Published example (BD Advocacy): income 12,00,000, investment 2,00,000 -> tax 90,000
let r = calc({ otherIncome: 1200000, investment: 200000, category: "general" }, R);
assert.strictEqual(r.grossTax, 110000); assert.strictEqual(r.rebate, 20000); assert.strictEqual(r.totalTax, 90000);
// Salary 6,00,000 -> exempt 2,00,000 -> 4,00,000 = limit -> no tax
r = calc({ salary: 600000, category: "general" }, R);
assert.strictEqual(r.totalIncome, 400000); assert.strictEqual(r.totalTax, 0);
// Just above limit, first-time taxpayer -> minimum Tk 1,000
r = calc({ otherIncome: 405000, category: "general", firstTime: true }, R);
assert.strictEqual(r.totalTax, 1000); assert.ok(r.minTaxApplied);
// Just above limit, regular -> minimum Tk 5,000 (slab tax 500)
r = calc({ otherIncome: 405000, category: "general" }, R);
assert.strictEqual(r.totalTax, 5000);
// Woman 4,50,000 -> no tax; disabled child adds 50,000
assert.strictEqual(calc({ otherIncome: 450000, category: "woman_senior" }, R).totalTax, 0);
assert.strictEqual(calc({ otherIncome: 450000, category: "general", disabledChildren: 1 }, R).totalTax, 0);
// 50 lakh with 10% surcharge: slab tax 11,10,000 + 1,11,000
r = calc({ otherIncome: 5000000, category: "general", wealth: "w4_10" }, R);
assert.strictEqual(r.grossTax, 1110000); assert.strictEqual(r.surcharge, 111000);
// Rebate cap Tk 7,50,000
r = calc({ otherIncome: 100000000, investment: 20000000, category: "general" }, R);
assert.strictEqual(r.rebate, 750000);
console.log("All tax tests passed");
