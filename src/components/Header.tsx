'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, Phone, ChevronDown } from 'lucide-react';

const treatmentLinks = [
  { name: 'Teeth Whitening', href: '/treatments/teeth-whitening' },
  { name: 'Dental Implants', href: '/treatments/dental-implants' },
  { name: 'Cosmetic Dentistry', href: '/treatments/cosmetic-dentistry' },
  { name: 'Orthodontics', href: '/treatments/orthodontics' },
  { name: 'General Dentistry', href: '/treatments/general-dentistry' },
  { name: "Children's Dentistry", href: '/treatments/childrens-dentistry' },
  { name: 'Emergency Dentistry', href: '/treatments/emergency-dentistry' },
  { name: 'Root Canal Treatment', href: '/treatments/root-canal' },
];

const navLinks = [
  { name: 'About', href: '/about' },
  { name: 'Treatments', href: '/treatments', hasDropdown: true },
  { name: 'New Patients', href: '/new-patients' },
  { name: 'Fees', href: '/fees' },
  { name: 'Reviews', href: '/patient-reviews' },
  { name: 'Blog', href: '/blog' },
  { name: 'Contact', href: '/contact' },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isTreatmentsOpen, setIsTreatmentsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isMobileMenuOpen]);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-white/90 header-blur shadow-sm' : 'bg-white'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            <Link href="/" className="flex items-center gap-2 shrink-0">
              <div className="w-8 h-8 lg:w-10 lg:h-10 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-heading font-bold text-sm lg:text-base">R</span>
              </div>
              <div className="hidden sm:block">
                <p className="font-heading font-bold text-primary text-sm lg:text-base leading-tight">Roseville House</p>
                <p className="text-text-secondary text-xs leading-tight">Dental Practice</p>
              </div>
            </Link>

            <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
              {navLinks.map((link) => (
                <div key={link.name} className="relative group">
                  {link.hasDropdown ? (
                    <button
                      className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-text-primary hover:text-primary transition-colors rounded-lg hover:bg-surface"
                      onMouseEnter={() => setIsTreatmentsOpen(true)}
                      onMouseLeave={() => setIsTreatmentsOpen(false)}
                      aria-expanded={isTreatmentsOpen}
                      aria-haspopup="true"
                    >
                      {link.name}
                      <ChevronDown className="w-3.5 h-3.5" />
                    </button>
                  ) : (
                    <Link
                      href={link.href}
                      className="px-3 py-2 text-sm font-medium text-text-primary hover:text-primary transition-colors rounded-lg hover:bg-surface"
                    >
                      {link.name}
                    </Link>
                  )}

                  {link.hasDropdown && (
                    <div
                      className={`absolute top-full left-0 pt-2 transition-all duration-200 ${
                        isTreatmentsOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2'
                      }`}
                      onMouseEnter={() => setIsTreatmentsOpen(true)}
                      onMouseLeave={() => setIsTreatmentsOpen(false)}
                    >
                      <div className="bg-white rounded-xl shadow-lg border border-gray-100 py-2 w-64">
                        {treatmentLinks.map((treatment) => (
                          <Link
                            key={treatment.href}
                            href={treatment.href}
                            className="block px-4 py-2.5 text-sm text-text-primary hover:bg-surface hover:text-primary transition-colors"
                          >
                            {treatment.name}
                          </Link>
                        ))}
                        <div className="border-t border-gray-100 mt-1 pt-1">
                          <Link
                            href="/treatments"
                            className="block px-4 py-2.5 text-sm font-medium text-primary hover:bg-surface transition-colors"
                          >
                            View All Treatments &rarr;
                          </Link>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </nav>

            <div className="hidden lg:flex items-center gap-4">
              <a
                href="tel:01452371481"
                className="flex items-center gap-2 text-sm font-medium text-text-secondary hover:text-primary transition-colors"
              >
                <Phone className="w-4 h-4" />
                01452 371481
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center px-5 py-2.5 bg-primary text-white text-sm font-semibold rounded-full hover:bg-primary-light transition-colors duration-200"
              >
                Book Appointment
              </Link>
            </div>

            <button
              className="lg:hidden p-2 -mr-2 text-text-primary"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-white lg:hidden overflow-y-auto" role="dialog" aria-modal="true">
          <div className="pt-20 pb-32 px-6">
            <nav className="space-y-1" aria-label="Mobile navigation">
              {navLinks.map((link) => (
                <div key={link.name}>
                  {link.hasDropdown ? (
                    <>
                      <Link
                        href={link.href}
                        className="block py-3 text-lg font-medium text-text-primary border-b border-gray-100"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {link.name}
                      </Link>
                      <div className="pl-4 py-2 space-y-1">
                        {treatmentLinks.map((treatment) => (
                          <Link
                            key={treatment.href}
                            href={treatment.href}
                            className="block py-2 text-base text-text-secondary hover:text-primary transition-colors"
                            onClick={() => setIsMobileMenuOpen(false)}
                          >
                            {treatment.name}
                          </Link>
                        ))}
                      </div>
                    </>
                  ) : (
                    <Link
                      href={link.href}
                      className="block py-3 text-lg font-medium text-text-primary border-b border-gray-100"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {link.name}
                    </Link>
                  )}
                </div>
              ))}
            </nav>
            <div className="mt-8 space-y-4">
              <a
                href="tel:01452371481"
                className="flex items-center justify-center gap-2 w-full py-3 text-lg font-medium text-primary border-2 border-primary rounded-full"
              >
                <Phone className="w-5 h-5" />
                01452 371481
              </a>
              <Link
                href="/contact"
                className="flex items-center justify-center w-full py-3 text-lg font-semibold text-white bg-primary rounded-full"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Book Appointment
              </Link>
            </div>
          </div>
        </div>
      )}

      <div className="fixed bottom-0 left-0 right-0 z-50 lg:hidden bg-white border-t border-gray-200">
        <div className="grid grid-cols-2 divide-x divide-gray-200">
          <a
            href="tel:01452371481"
            className="flex items-center justify-center gap-2 py-3 min-h-[48px] text-primary font-semibold text-sm"
          >
            <Phone className="w-4 h-4" />
            Call Us
          </a>
          <Link
            href="/contact"
            className="flex items-center justify-center gap-2 py-3 min-h-[48px] bg-primary text-white font-semibold text-sm"
          >
            Book Now
          </Link>
        </div>
      </div>

      <div className="h-16 lg:h-20" />
    </>
  );
}
