const num = (v) => Math.max(0, Number(v) || 0);

// Monthly result of an outlet, and how long until the money put in comes back
export function breakEven({ invest, sales, margin, royalty, fixed }) {
  const keep = Math.min(100, num(margin)) / 100 - num(royalty) / 100; // part of each rupee of sales left for fixed costs
  const profit = num(sales) * keep - num(fixed);
  return {
    profit,
    months: profit > 0 ? Math.ceil(num(invest) / profit) : null,
    salesNeeded: keep > 0 ? num(fixed) / keep : null,
  };
}

// A jewellery bill: metal, making charges and wastage, then GST on both
export function jewelleryBill({ rate, grams, making, gst }) {
  const metal = num(rate) * num(grams);
  const makingCost = (metal * num(making)) / 100;
  const tax = ((metal + makingCost) * num(gst)) / 100;
  return { metal, makingCost, tax, total: metal + makingCost + tax };
}
