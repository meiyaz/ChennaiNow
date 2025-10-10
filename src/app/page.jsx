import { BarChart, Briefcase, Building, Code, Globe, Mail, Sun, Zap } from 'lucide-react';
import Link from 'next/link';
import ServiceCard from '../components/ServiceCard';

function HomePage() {
  return (
    <div className="bg-background">
      {/* Services Grid */}
      <section className="container mx-auto px-4 py-8 sm:py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
          <Link href="/gold-silver-rates">
            <ServiceCard
              icon={<BarChart size={40} className="text-secondary" />}
              title="Gold/Silver Rates"
              description="Get the latest market rates for gold and silver in Chennai."
            />
          </Link>
          <Link href="/tourism">
            <ServiceCard
              icon={<Sun size={40} className="text-secondary" />}
              title="Tourism"
              description="Explore the best tourism packages for your next getaway."
            />
          </Link>
          <Link href="/franchise">
            <ServiceCard
              icon={<Building size={40} className="text-secondary" />}
              title="Franchise"
              description="Discover exciting franchise opportunities to start your own business."
            />
          </Link>
          <Link href="/jobs">
            <ServiceCard
              icon={<Briefcase size={40} className="text-secondary" />}
              title="Jobs"
              description="Find the perfect job that matches your skills and experience."
            />
          </Link>
          <Link href="/trending-it-courses">
            <ServiceCard
              icon={<Code size={40} className="text-secondary" />}
              title="Trending IT Courses"
              description="Upskill yourself with our wide range of trending IT courses."
            />
          </Link>
          <Link href="/contact-us">
            <ServiceCard
              icon={<Mail size={40} className="text-secondary" />}
              title="Contact"
              description="Get in touch with us for any inquiries or support."
            />
          </Link>
        </div>
      </section>
    </div>
  );
}

export default HomePage;
