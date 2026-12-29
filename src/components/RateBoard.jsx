import { niceDate, niceTime, rupees } from '../lib/format';

const ROWS = [
  ['22K', '22K gold'],
  ['24K', '24K gold'],
  ['18K', '18K gold'],
  ['silver', 'Silver'],
];

function Change({ value, digits }) {
  if (value === null || value === undefined) return <span className="text-white/60">no earlier rate</span>;
  const n = Number(value.toFixed(digits));
  if (n === 0) return <span className="text-white/80">no change</span>;
  return <span className={n > 0 ? 'text-plate' : 'text-[#FFB4A5]'}>{n > 0 ? 'up' : 'down'} {rupees(Math.abs(n), digits)}</span>;
}

// Laid out like the rate board on a jeweller's wall in T Nagar
export default function RateBoard({ board, rows = 4 }) {
  if (!board) {
    return (
      <div className="rounded-lg border-4 border-plate bg-ink p-6 text-white">
        <p className="font-head text-2xl font-bold">Rates are not available right now</p>
        <p className="mt-2 text-white/80">The price source did not answer. Please check again in a few minutes.</p>
      </div>
    );
  }

  return (
    <div className="rounded-lg border-4 border-plate bg-ink p-4 text-white sm:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
        <p className="font-head text-xl font-bold text-plate"><span lang="ta">இன்றைய விலை</span> <span className="text-white">Rate board</span></p>
        <p className="text-sm text-white/80">{board.kind === 'shop' ? niceDate(board.date) : niceTime(board.asOf)}</p>
      </div>
      <table className="mt-3 w-full">
        <thead>
          <tr className="text-left text-sm text-white/70">
            <th scope="col" className="py-1 font-normal"><span className="sr-only">Metal</span></th>
            <th scope="col" className="py-1 text-right font-normal">1 gram</th>
            <th scope="col" className="py-1 text-right font-normal">1 pavun (8 g)</th>
          </tr>
        </thead>
        <tbody>
          {ROWS.slice(0, rows).map(([key, label]) => {
            const digits = key === 'silver' ? 2 : 0;
            return (
              <tr key={key} className="border-t border-white/20 align-top">
                <th scope="row" className="py-2 text-left font-semibold">
                  {label}
                  <span className="block text-sm font-normal"><Change value={board.change[key]} digits={digits} /></span>
                </th>
                <td className="py-2 text-right font-head text-2xl font-extrabold tabular-nums text-plate sm:text-3xl">{rupees(board.rates[key], digits)}</td>
                <td className="py-2 text-right font-head text-lg font-bold tabular-nums sm:text-2xl">{rupees(board.rates[key] * 8)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <p className="mt-3 text-sm text-white/80">
        {board.kind === 'shop'
          ? `Shop rate from ${board.source}, without GST and making charges.`
          : 'Estimate: international price in rupees plus 15% import duty. Shops usually charge a little more. GST and making charges are extra.'}
      </p>
    </div>
  );
}
