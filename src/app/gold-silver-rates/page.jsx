import GoldBill from '../../components/GoldBill';
import RateBoard from '../../components/RateBoard';
import RateHistory from '../../components/RateHistory';
import { getBoard } from '../../lib/board';
import { niceTime, rupees } from '../../lib/format';

export const metadata = { title: 'Gold and silver rates in Chennai today' };
export const revalidate = 300;

const guide = [
  ['24K, 22K or 18K?', '24K is almost pure and too soft for daily wear, so it is sold as coins and bars. Most Chennai jewellery is 22K, which is 91.6% gold and marked 916. 18K is 75% gold, used for stone and diamond work.'],
  ['How do I check a hallmark?', 'Look for three things on the piece: the BIS logo, the purity such as 22K916, and a six-character HUID code. Type the code into the BIS Care app to see the jeweller and the purity on record.'],
  ['Why is the shop price higher than the rate?', 'The rate is only for the metal. The bill adds making charges, wastage and GST. Making charges vary a lot between shops and designs, so that is the part to bargain on.'],
  ['What moves the price?', 'The world price in dollars, the rupee against the dollar, and India’s import duty.'],
];

export default async function GoldSilverRatesPage() {
  const { board, spot, history } = await getBoard();
  return (
    <div className="wrap py-12">
      <h1>Gold and silver rates in Chennai</h1>
      <div className="mt-8 grid gap-10 lg:grid-cols-[1.5fr_1fr]">
        <RateBoard board={board} />
        <section>
          <h2>World market</h2>
          {spot ? (
            <>
              <dl className="mt-4">
                {[['Gold, 1 ounce', `$${spot.goldUsd.toLocaleString('en-US', { maximumFractionDigits: 0 })}`], ['Silver, 1 ounce', `$${spot.silverUsd.toFixed(2)}`], ['1 US dollar', rupees(spot.usdInr, 2)], ['Silver you get for 1 g of gold', `${spot.ratio.toFixed(0)} g`]].map(([name, value]) => (
                  <div key={name} className="rule flex justify-between gap-4 py-3"><dt>{name}</dt><dd className="font-head text-xl font-bold tabular-nums">{value}</dd></div>
                ))}
              </dl>
              <p className="mt-2 text-sm text-ink/70">Updated {niceTime(spot.asOf)}. Prices from <a className="link" href="https://xaus.com" target="_blank" rel="noopener noreferrer">xaus.com</a>.</p>
            </>
          ) : <p className="mt-4">The world price is not available right now.</p>}
        </section>
      </div>

      <section className="mt-14">
        <h2>The last month</h2>
        <p className="mt-2 text-ink/80">Estimated from each day’s world closing price, that day’s dollar rate and today’s 15% import duty.</p>
        <RateHistory history={history} />
      </section>

      <GoldBill rates={board?.rates ?? null} />

      <section className="mt-14">
        <h2>Buying gold jewellery</h2>
        <div className="mt-4">
          {guide.map(([q, a]) => (
            <details key={q} className="rule group py-4">
              <summary className="cursor-pointer font-head text-xl font-bold">{q}</summary>
              <p className="mt-2 max-w-3xl">{a}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
