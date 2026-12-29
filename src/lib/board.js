// Decides what the rate board shows: a shop rate posted by the admin in the last three days,
// or an estimate from the live international price.

import { getHistory, getSpot, PURITY } from './rates';
import { listOrEmpty } from './store';
import { today } from './format';

const KEYS = ['22K', '24K', '18K', 'silver'];
const daysBetween = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 86400000);
const fromShop = (d) => ({ '22K': d.gold22, '24K': d.gold24, '18K': d.gold24 * PURITY['18K'], silver: d.silver });

export async function getBoard() {
  const [spot, history, posted] = await Promise.all([getSpot(), getHistory(), listOrEmpty('rate')]);
  const now = today();
  const shop = posted.map((item) => item.data).filter((d) => d.date <= now).sort((a, b) => b.date.localeCompare(a.date));

  let board = null;
  if (shop[0] && daysBetween(shop[0].date, now) < 3) {
    const before = shop.find((d) => d.date < shop[0].date && daysBetween(d.date, shop[0].date) < 5);
    board = { kind: 'shop', rates: fromShop(shop[0]), before: before && fromShop(before), date: shop[0].date, source: shop[0].source };
  } else if (spot) {
    const before = history.filter((d) => d.date < now).at(-1);
    board = { kind: 'estimate', rates: spot, before, asOf: spot.asOf };
  }

  if (board) {
    board.change = Object.fromEntries(KEYS.map((k) => [k, board.before?.[k] ? board.rates[k] - board.before[k] : null]));
  }
  return { board, spot, history };
}
