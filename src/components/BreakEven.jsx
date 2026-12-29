'use client';

import { useState } from 'react';
import NumberBox from './NumberBox';
import { breakEven } from '../lib/sums';
import { rupees } from '../lib/format';

export default function BreakEven() {
  const [form, setForm] = useState({ invest: '1500000', sales: '400000', margin: '55', royalty: '6', fixed: '150000' });
  const set = (name) => (value) => setForm({ ...form, [name]: value });
  const { profit, months, salesNeeded } = breakEven(form);

  return (
    <section className="mt-14 rounded-lg border-2 border-ink/15 p-6">
      <h2>When do I get my money back?</h2>
      <p className="mt-2 text-ink/80">These are sample numbers. Put in what the owners told you, not what the brochure says.</p>
      <div className="mt-6 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <div className="grid gap-5 sm:grid-cols-2">
          <NumberBox label="Total investment (₹)" value={form.invest} onChange={set('invest')} />
          <NumberBox label="Sales in a month (₹)" value={form.sales} onChange={set('sales')} />
          <NumberBox label="Left after buying stock (%)" value={form.margin} onChange={set('margin')} hint="Sell at ₹100 what cost ₹45, and 55% is left" max="100" />
          <NumberBox label="Royalty to the brand (%)" value={form.royalty} onChange={set('royalty')} max="100" />
          <NumberBox label="Rent, salaries, power and other (₹ a month)" value={form.fixed} onChange={set('fixed')} />
        </div>
        <div aria-live="polite" className="self-start rounded-lg bg-sea p-5">
          <p>{profit >= 0 ? 'Profit in a month' : 'Loss in a month'}</p>
          <p className={`font-head text-4xl font-extrabold ${profit >= 0 ? 'text-leaf' : 'text-brick'}`}>{rupees(Math.abs(profit))}</p>
          <p className="mt-4">{months ? `Your investment comes back in about ${months} month${months === 1 ? '' : 's'}, before tax and loan interest.` : 'At these numbers the investment never comes back.'}</p>
          {salesNeeded !== null && <p className="mt-2">You need {rupees(salesNeeded)} of sales a month just to cover costs.</p>}
        </div>
      </div>
    </section>
  );
}
