// Pure calculation logic - no screen code here, so it can be tested on its own.
(function (root) {
  function round(n) { return Math.round(n); }

  function calculate(input, rules) {
    const r = rules;
    const salary = Math.max(0, +input.salary || 0);
    const other = Math.max(0, +input.otherIncome || 0);
    const investment = Math.max(0, +input.investment || 0);
    const paid = Math.max(0, +input.taxPaid || 0);

    const salaryExempt = round(Math.min(salary * r.salaryExemption.fraction, r.salaryExemption.cap));
    const taxableSalary = salary - salaryExempt;
    const totalIncome = taxableSalary + other;

    const threshold = (r.thresholds[input.category] || r.thresholds.general)
      + (input.disabledChildren > 0 ? r.disabledChildExtra * input.disabledChildren : 0);

    // Slab-by-slab tax
    const rows = [{ from: 0, amount: Math.min(totalIncome, threshold), rate: 0, tax: 0 }];
    let remaining = Math.max(0, totalIncome - threshold);
    let grossTax = 0;
    for (const s of r.slabs) {
      if (remaining <= 0) break;
      const portion = Math.min(remaining, s.width);
      const tax = portion * s.rate;
      rows.push({ amount: portion, rate: s.rate, tax: round(tax) });
      grossTax += tax;
      remaining -= portion;
    }
    grossTax = round(grossTax);

    // Investment rebate
    const rebateLimits = {
      income: round(totalIncome * r.rebate.pctOfIncome),
      investment: round(investment * r.rebate.pctOfInvestment),
      cap: r.rebate.cap
    };
    let rebate = Math.min(rebateLimits.income, rebateLimits.investment, rebateLimits.cap, grossTax);

    let taxAfterRebate = grossTax - rebate;

    // Minimum tax applies only when income is above the tax-free limit
    const aboveLimit = totalIncome > threshold;
    const minTax = aboveLimit ? (input.firstTime ? r.minimumTaxFirstTime : r.minimumTax) : 0;
    let minTaxApplied = false;
    if (aboveLimit && taxAfterRebate < minTax) {
      taxAfterRebate = minTax;
      minTaxApplied = true;
    }

    const sRate = (r.surcharge.find(s => s.key === input.wealth) || r.surcharge[0]).rate;
    const surcharge = round(taxAfterRebate * sRate);
    const totalTax = taxAfterRebate + surcharge;
    const balance = totalTax - paid; // positive = still to pay, negative = refundable

    return {
      salary, salaryExempt, taxableSalary, other, totalIncome, threshold,
      rows, grossTax, rebateLimits, rebate, minTax, minTaxApplied,
      taxAfterRebate, surchargeRate: sRate, surcharge, totalTax, paid, balance,
      monthly: round(totalTax / 12),
      effectiveRate: totalIncome > 0 ? totalTax / totalIncome : 0
    };
  }

  root.calculateTax = calculate;
  if (typeof module !== "undefined") module.exports = calculate;
})(typeof window !== "undefined" ? window : globalThis);
