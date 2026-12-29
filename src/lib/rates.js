// Gold and silver prices in rupees per gram.
// Prices: xaus.com (free, no key). Past USD/INR rates: frankfurter.dev (free, no key).

const OUNCE = 31.1034768; // grams in a troy ounce
const DAY = 24 * 60 * 60 * 1000;

// India's import duty on gold and silver: 10% customs duty + 5% AIDC, since 13 May 2026.
// Change this when the government changes the duty.
export const IMPORT_DUTY = 0.15;

export const PURITY = { '24K': 1, '22K': 22 / 24, '18K': 18 / 24 };

async function getJson(url, seconds) {
  try {
    const res = await fetch(url, { next: { revalidate: seconds }, signal: AbortSignal.timeout(8000) });
    return res.ok ? await res.json() : null;
  } catch {
    return null;
  }
}

const perGram = (usdPerOunce, inr) => (usdPerOunce / OUNCE) * inr * (1 + IMPORT_DUTY);

// Gold and silver for one day, from the 24K price
function rates(gold24, silver) {
  return { '24K': gold24, '22K': gold24 * PURITY['22K'], '18K': gold24 * PURITY['18K'], silver };
}

// The exchange rate has no weekend values, so use the last one before that day
function rateOn(date, table, dates) {
  let found = null;
  for (const d of dates) {
    if (d > date) break;
    found = table[d];
  }
  return found;
}

// If the source stops answering for a while, keep showing the last price with its own time on it
let last = null;

export async function getSpot() {
  const spot = await getJson('https://xaus.com/api/v1/spot?currency=INR&unit=gram&compact=1', 300);
  if (!spot?.xau?.price || !spot.fx_rate || !spot.silver_usd_oz) {
    return last && Date.now() - Date.parse(last.asOf) < DAY ? last : null;
  }
  last = {
    ...rates(spot.xau.price * (1 + IMPORT_DUTY), perGram(spot.silver_usd_oz, spot.fx_rate)),
    goldUsd: spot.spot_usd_oz,
    silverUsd: spot.silver_usd_oz,
    usdInr: spot.fx_rate,
    ratio: spot.gold_silver_ratio,
    asOf: spot.price_as_of || spot.updated_at,
  };
  return last;
}

// Daily closing prices for about the last month, oldest first
export async function getHistory() {
  const from = new Date(Date.now() - 60 * DAY).toISOString().slice(0, 10);
  const [gold, silver, fx] = await Promise.all([
    getJson('https://xaus.com/api/v1/history?days=30&compact=1', 3600),
    getJson('https://xaus.com/api/v1/chart?symbol=silver&range=3mo&interval=1d', 3600),
    getJson(`https://api.frankfurter.dev/v1/${from}..?base=USD&symbols=INR`, 3600),
  ]);
  if (!gold?.points?.length || !fx?.rates) return [];

  const inr = Object.fromEntries(Object.entries(fx.rates).map(([d, r]) => [d, r.INR]));
  const inrDates = Object.keys(inr).sort();
  const silverUsd = Object.fromEntries(
    (silver?.points || []).filter((p) => p.c).map((p) => [new Date(p.t * 1000).toISOString().slice(0, 10), p.c])
  );
  const silverDates = Object.keys(silverUsd).sort();

  return gold.points
    .map(({ d, c }) => {
      const dayInr = rateOn(d, inr, inrDates);
      const daySilver = rateOn(d, silverUsd, silverDates);
      if (!c || !dayInr) return null;
      return { date: d, ...rates(perGram(c, dayInr), daySilver ? perGram(daySilver, dayInr) : null) };
    })
    .filter(Boolean);
}
