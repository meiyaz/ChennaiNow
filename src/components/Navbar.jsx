'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';

function Navbar() {
  const pathname = usePathname();

  const linkClasses = (path) => {
    return pathname === path
      ? 'text-secondary font-bold'
      : 'text-text hover:text-secondary';
  };

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <Link href="/" className="text-2xl font-bold text-primary">ChennaiNow</Link>
          
          {/* Desktop Menu */}
          <ul className="hidden md:flex items-center space-x-8">
            <li><Link href="/gold-silver-rates" className={linkClasses('/gold-silver-rates')}>Gold & Silver</Link></li>
            <li><Link href="/tourism" className={linkClasses('/tourism')}>Tourism</Link></li>
            <li><Link href="/franchise" className={linkClasses('/franchise')}>Franchise</Link></li>
            <li><Link href="/jobs" className={linkClasses('/jobs')}>Jobs</Link></li>
            <li><Link href="/trending-it-courses" className={linkClasses('/trending-it-courses')}>IT Courses</Link></li>
            <li><Link href="/contact-us" className={linkClasses('/contact-us')}>Contact</Link></li>
          </ul>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button className="text-primary focus:outline-none">
              <Menu size={24} />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
