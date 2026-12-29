'use client';

import { useState } from 'react';
import NumberBox from './NumberBox';
import { jewelleryBill } from '../lib/sums';
import { rupees } from '../lib/format';

const NAMES = { '22K': '22K gold', '24K': '24K gold', '18K': '18K gold', silver: 'Silver' };

export default function GoldBill({ rates }) {
  const [metal, setMetal] = useState('22K');
  const [rate, setRate] = useState(rates ? rates['22K'].toFixed(0) : '');
  const [grams, setGrams] = useState('8');
  const [making, setMaking] = useState('10');
  const [gst, setGst] = useState('3');
  const bill = jewelleryBill({ rate, grams, making, gst });

  const pick = (next) => {
    setMetal(next);
    if (rates) setRate(rates[next].toFixed(next === 'silver' ? 2 : 0));
  };

  return (
    <section className="mt-14 rounded-lg border-2 border-ink/15 p-6">
      <h2>Check a jewellery bill</h2>
      <p className="mt-2 text-ink/80">Change the rate to the one on your shop’s board to match their bill.</p>
      <div className="mt-6 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="block">
            <span className="label">Metal</span>
            <select className="box" value={metal} onChange={(e) => pick(e.target.value)}>
              {Object.entries(NAMES).map(([key, name]) => <option key={key} value={key}>{name}</option>)}
            </select>
          </label>
          <NumberBox label="Rate (₹ per gram)" value={rate} onChange={setRate} />
          <NumberBox label="Weight (grams)" value={grams} onChange={setGrams} hint="1 pavun is 8 grams" />
          <NumberBox label="Making and wastage (%)" value={making} onChange={setMaking} hint="Ask for this number before you choose a design" />
          <NumberBox label="GST (%)" value={gst} onChange={setGst} />
        </div>
        <dl aria-live="polite" className="self-start rounded-lg bg-sea p-5">
          {[['Metal', bill.metal], ['Making and wastage', bill.makingCost], ['GST', bill.tax]].map(([name, value]) => (
            <div key={name} className="flex justify-between gap-4 py-1"><dt>{name}</dt><dd className="tabular-nums">{rupees(value, 2)}</dd></div>
          ))}
          <div className="mt-2 border-t border-ink/30 pt-3">
            <dt>Total</dt>
            <dd className="break-words font-head text-4xl font-extrabold text-leaf">{rupees(bill.total, 2)}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
