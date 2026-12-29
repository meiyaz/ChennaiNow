import Link from 'next/link';
import { links } from '../data/links';

export default function Footer() {
  return (
    <footer className="mt-20 bg-ink text-white">
      <div className="wrap flex flex-col gap-6 py-10 sm:flex-row sm:justify-between">
        <div className="max-w-sm">
          <p className="font-head text-xl font-bold">ChennaiNow <span lang="ta">சென்னை</span></p>
          <p className="mt-2 text-white/80">An independent site made in Tamil Nadu. Not run by the government or any jeweller.</p>
        </div>
        <ul className="grid grid-cols-2 gap-x-10 gap-y-2">
          {[...links, { href: '/about-us', label: 'About us' }, { href: '/our-vision', label: 'Our vision' }].map((link) => (
            <li key={link.href}><Link href={link.href} className="text-white/90 hover:underline">{link.label}</Link></li>
          ))}
        </ul>
      </div>
      <p className="wrap border-t border-white/20 py-4 text-sm text-white/70">© {new Date().getFullYear()} ChennaiNow</p>
    </footer>
  );
}
