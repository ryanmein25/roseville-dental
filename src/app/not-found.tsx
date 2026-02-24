import Link from 'next/link';
import { ArrowRight, Home, Search } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="py-28 lg:py-40">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-8xl font-heading font-bold text-primary/20 mb-6">404</p>
        <h1 className="font-heading text-3xl sm:text-4xl font-bold text-text-primary mb-4">Page Not Found</h1>
        <p className="text-text-secondary text-lg mb-8">
          Sorry, we could not find the page you are looking for. It may have been moved or no longer exists.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary text-white font-semibold rounded-full hover:bg-primary-light transition-colors"
          >
            <Home className="w-4 h-4" /> Go Home
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 border-2 border-primary text-primary font-semibold rounded-full hover:bg-primary hover:text-white transition-colors"
          >
            Contact Us <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="text-left">
          <p className="text-text-secondary text-sm font-medium mb-3">Popular pages:</p>
          <div className="grid grid-cols-2 gap-2">
            {[
              { name: 'Treatments', href: '/treatments' },
              { name: 'Book Appointment', href: '/contact' },
              { name: 'New Patients', href: '/new-patients' },
              { name: 'Fees & Pricing', href: '/fees' },
              { name: 'Meet the Team', href: '/team' },
              { name: 'Patient Reviews', href: '/patient-reviews' },
            ].map((link) => (
              <Link key={link.href} href={link.href} className="text-primary text-sm hover:text-primary-light transition-colors">
                {link.name} &rarr;
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
