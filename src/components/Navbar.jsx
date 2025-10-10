'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

function Navbar() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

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
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-primary focus:outline-none">
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden">
          <ul className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <li><Link href="/gold-silver-rates" className={`${linkClasses('/gold-silver-rates')} block px-3 py-2 rounded-md text-base font-medium`}>Gold & Silver</Link></li>
            <li><Link href="/tourism" className={`${linkClasses('/tourism')} block px-3 py-2 rounded-md text-base font-medium`}>Tourism</Link></li>
            <li><Link href="/franchise" className={`${linkClasses('/franchise')} block px-3 py-2 rounded-md text-base font-medium`}>Franchise</Link></li>
            <li><Link href="/jobs" className={`${linkClasses('/jobs')} block px-3 py-2 rounded-md text-base font-medium`}>Jobs</Link></li>
            <li><Link href="/trending-it-courses" className={`${linkClasses('/trending-it-courses')} block px-3 py-2 rounded-md text-base font-medium`}>IT Courses</Link></li>
            <li><Link href="/contact-us" className={`${linkClasses('/contact-us')} block px-3 py-2 rounded-md text-base font-medium`}>Contact</Link></li>
          </ul>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
