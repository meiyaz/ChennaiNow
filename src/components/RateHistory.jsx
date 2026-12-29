'use client';

import { useState } from 'react';
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { rupees, shortDate } from '../lib/format';

const VIEWS = [['22K', '22K gold'], ['24K', '24K gold'], ['silver', 'Silver']];

export default function RateHistory({ history }) {
  const [view, setView] = useState('22K');
  if (history.length < 2) return <p className="mt-4">The past rates are not available right now. Please check again later.</p>;

  const digits = view === 'silver' ? 2 : 0;
  const days = history.filter((d) => d[view]);
  const last = days.slice(-10).reverse();
  const values = days.map((d) => d[view]);
  const name = VIEWS.find(([key]) => key === view)[1];

  return (
    <>
      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Metal">
        {VIEWS.map(([key, label]) => (
          <button key={key} onClick={() => setView(key)} aria-pressed={view === key} className={`rounded border-2 px-3 py-1 font-semibold ${view === key ? 'border-ink bg-plate' : 'border-ink/20 hover:border-ink'}`}>{label}</button>
        ))}
      </div>
      {days.length > 1 && (
        <p className="mt-4">
          {name} went from {rupees(values[0], digits)} on {shortDate(days[0].date)} to {rupees(values.at(-1), digits)} on {shortDate(days.at(-1).date)}.
          {' '}Lowest {rupees(Math.min(...values), digits)}, highest {rupees(Math.max(...values), digits)}.
        </p>
      )}
      <div className="mt-6 grid gap-10 lg:grid-cols-[1.6fr_1fr]">
        <div className="h-80" role="img" aria-label={`Line chart of ${name} per gram`}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={days} margin={{ top: 8, right: 12, left: 4, bottom: 0 }}>
              <CartesianGrid stroke="#17302A" strokeOpacity={0.12} vertical={false} />
              <XAxis dataKey="date" tickFormatter={shortDate} tick={{ fill: '#17302A', fontSize: 13 }} minTickGap={36} tickLine={false} axisLine={{ stroke: '#17302A', strokeOpacity: 0.3 }} />
              <YAxis domain={['auto', 'auto']} width={70} tickFormatter={(v) => rupees(v)} tick={{ fill: '#17302A', fontSize: 13 }} tickLine={false} axisLine={false} />
              <Tooltip labelFormatter={shortDate} formatter={(v) => [rupees(v, digits), `${name}, 1 g`]} contentStyle={{ borderRadius: 6, borderColor: '#17302A' }} />
              <Line type="linear" dataKey={view} stroke="#0B6E4F" strokeWidth={2.5} dot={false} activeDot={{ r: 5 }} isAnimationActive={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <table className="w-full self-start">
          <caption className="pb-2 text-left font-semibold">{name}, last {last.length} trading days</caption>
          <thead><tr className="text-sm text-ink/70"><th scope="col" className="text-left font-normal">Date</th><th scope="col" className="text-right font-normal">1 gram</th><th scope="col" className="text-right font-normal">1 pavun</th></tr></thead>
          <tbody>
            {last.map((d) => (
              <tr key={d.date} className="rule tabular-nums"><td className="py-1.5">{shortDate(d.date)}</td><td className="py-1.5 text-right">{rupees(d[view], digits)}</td><td className="py-1.5 text-right">{rupees(d[view] * 8)}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
