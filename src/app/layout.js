import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import '../app/globals.css';

export const metadata = {
  title: 'ChennaiNow',
  description: 'Your source for the latest information and services in Chennai.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
