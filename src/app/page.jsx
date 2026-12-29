import Link from 'next/link';
import RateBoard from '../components/RateBoard';
import PlaceList from '../components/PlaceList';
import { getBoard } from '../lib/board';
import { links } from '../data/links';
import { places } from '../data/places';
import { today } from '../lib/format';

export const revalidate = 300;

export default async function HomePage() {
  const { board } = await getBoard();
  const date = new Date(today() + 'T00:00:00Z');
  const weekday = date.getUTCDay();
  // A different set of open places each day
  const open = places.filter((p) => p.closed !== weekday);
  const start = Math.floor(date.getTime() / 86400000) * 3;
  const picks = [0, 1, 2].map((i) => open[(start + i) % open.length]);

  return (
    <>
      <section className="bg-sea">
        <div className="wrap grid items-center gap-10 py-10 lg:grid-cols-2 lg:py-16">
          <div>
            <p lang="ta" className="font-head text-2xl font-bold text-leaf">வணக்கம் சென்னை</p>
            <h1 className="mt-2">Gold rates, places, jobs and courses in Chennai</h1>
            <p className="mt-4 max-w-md text-lg">The things people here look up every week, on one site, with links to the official source.</p>
            <Link href="/gold-silver-rates" className="button mt-6">See the last month of rates</Link>
          </div>
          <RateBoard board={board} rows={2} />
        </div>
      </section>

      <section className="wrap py-14">
        <h2>What you can find here</h2>
        <ul className="mt-6 grid gap-x-12 md:grid-cols-2">
          {links.map((link) => (
            <li key={link.href} className="rule">
              <Link href={link.href} className="group block py-5">
                <span className="flex items-baseline justify-between gap-4">
                  <span className="font-head text-2xl font-bold group-hover:text-leaf group-hover:underline">{link.label}</span>
                  <span lang="ta" className="text-leaf">{link.tamil}</span>
                </span>
                <span className="mt-1 block text-ink/80">{link.about}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap">
        <h2>Three places to go today</h2>
        <p className="mt-2 text-ink/80">Picked from the ones that do not have their weekly holiday today.</p>
        <PlaceList places={picks} weekday={weekday} />
        <Link href="/tourism" className="link mt-6 inline-block font-semibold">All places and day trips</Link>
      </section>
    </>
  );
}
