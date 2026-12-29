import Link from 'next/link';

export const metadata = { title: 'About us' };

export default function AboutUsPage() {
  return (
    <div className="wrap max-w-3xl py-12">
      <h1>About ChennaiNow</h1>
      <p className="mt-4 text-lg">ChennaiNow is a small independent site, built and looked after by Meiyazhagan, a software engineer from Tamil Nadu.</p>
      <h2 className="mt-10">Where the information comes from</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5">
        <li>Gold and silver: the world price from xaus.com, the dollar rate from the European Central Bank through Frankfurter, plus India’s import duty. When we have a rate from a shop, the board says so.</li>
        <li>Places, courses and licences: written by us, with links to the official site wherever there is one.</li>
        <li>Jobs and franchise openings: sent in by companies. We read them, but we do not verify the company.</li>
      </ul>
      <h2 className="mt-10">Found a mistake?</h2>
      <p className="mt-3">Timings and rules change. <Link href="/contact-us" className="link">Tell us</Link> and we will fix it.</p>
    </div>
  );
}
