'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import Plate from './Plate';
import { links } from '../data/links';

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const close = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', close);
    return () => document.removeEventListener('keydown', close);
  }, [open]);

  const item = (link, extra) => (
    <li key={link.href}>
      <Link
        href={link.href}
        aria-current={pathname === link.href ? 'page' : undefined}
        className={`${extra} border-plate font-semibold hover:border-b-4 ${pathname === link.href ? 'border-b-4' : ''}`}
      >
        {link.label}
      </Link>
    </li>
  );

  return (
    <header className="sticky top-0 z-50 border-b border-ink/15 bg-white">
      <nav className="wrap" aria-label="Main">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" aria-label="ChennaiNow home"><Plate /></Link>
          <ul className="hidden h-full items-center gap-7 lg:flex">{links.map((link) => item(link, 'flex h-16 items-center'))}</ul>
          <button className="p-2 lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="menu" aria-label={open ? 'Close menu' : 'Open menu'}>
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
        {open && <ul id="menu" className="pb-4 lg:hidden">{links.map((link) => item(link, 'inline-block py-2 text-lg'))}</ul>}
      </nav>
    </header>
  );
}
