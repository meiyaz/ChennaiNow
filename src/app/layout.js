import '@fontsource/catamaran/700.css';
import '@fontsource/catamaran/800.css';
import '@fontsource/mukta-malar/400.css';
import '@fontsource/mukta-malar/600.css';
import './globals.css';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export const metadata = {
  title: { default: 'ChennaiNow: gold rates, places, jobs and courses', template: '%s | ChennaiNow' },
  description: "Today's gold and silver rates in Chennai, places to visit, job sites, IT courses and a franchise guide.",
};

export const viewport = { themeColor: '#FFC72C' };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
