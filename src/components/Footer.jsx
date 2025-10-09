import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-bold mb-4">Company</h3>
            <ul className="space-y-2">
              <li><Link href="/about-us" className="text-gray-400 hover:text-white">About Us</Link></li>
              <li><Link href="/our-vision" className="text-gray-400 hover:text-white">Our Vision</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-4">Services</h3>
            <ul className="space-y-2">
              <li><Link href="/franchise" className="text-gray-400 hover:text-white">Franchise</Link></li>
              <li><Link href="/jobs" className="text-gray-400 hover:text-white">Jobs</Link></li>
              <li><Link href="/trending-it-courses" className="text-gray-400 hover:text-white">IT Courses</Link></li>
              <li><Link href="/tourism" className="text-gray-400 hover:text-white">Tourism</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-4">ChennaiNow</h3>
            <p className="text-gray-400">123, Mint Street, Chennai, Tamil Nadu 600001</p>
          </div>
        </div>
        <div className="text-center text-gray-500 pt-8 mt-8 border-t border-gray-700">
          <p>&copy; 2024 ChennaiNow. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
