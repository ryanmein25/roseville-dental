import Link from 'next/link';
import { Phone, Mail, MapPin, Facebook, Instagram } from 'lucide-react';

const quickLinks = [
  { name: 'About Us', href: '/about' },
  { name: 'Meet the Team', href: '/team' },
  { name: 'New Patients', href: '/new-patients' },
  { name: 'Fees & Payments', href: '/fees' },
  { name: 'Patient Reviews', href: '/patient-reviews' },
  { name: 'Blog', href: '/blog' },
  { name: 'Contact Us', href: '/contact' },
];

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

const openingHours = [
  { day: 'Monday – Friday', hours: '08:30 – 17:30' },
  { day: 'Lunch', hours: '12:30 – 13:30 (closed)' },
  { day: 'Saturday – Sunday', hours: 'Closed' },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-surface-dark text-white pb-16 lg:pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-heading font-bold text-base">R</span>
              </div>
              <div>
                <p className="font-heading font-bold text-white text-base leading-tight">Roseville House</p>
                <p className="text-gray-400 text-xs leading-tight">Dental Practice</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Caring for Gloucester smiles for over 40 years. A friendly, family dental practice in Hucclecote providing exceptional care for patients of all ages.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://www.facebook.com/rosevillehousedental"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-primary transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://www.instagram.com/rosevillehousedental"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-primary transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-heading font-semibold text-white text-base mb-4">Quick Links</h3>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-gray-400 text-sm hover:text-white transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
            <h3 className="font-heading font-semibold text-white text-base mt-8 mb-4">Treatments</h3>
            <ul className="space-y-2.5">
              {treatmentLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-gray-400 text-sm hover:text-white transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading font-semibold text-white text-base mb-4">Contact Us</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-accent mt-0.5 shrink-0" />
                <div className="text-gray-400 text-sm">
                  <p>Roseville House</p>
                  <p>Hucclecote Road</p>
                  <p>Hucclecote, Gloucester</p>
                  <p>GL3 3TL</p>
                </div>
              </div>
              <a href="tel:01452371481" className="flex items-center gap-3 text-gray-400 text-sm hover:text-white transition-colors">
                <Phone className="w-5 h-5 text-accent shrink-0" />
                01452 371481
              </a>
              <a href="mailto:info@rosevilledental.co.uk" className="flex items-center gap-3 text-gray-400 text-sm hover:text-white transition-colors">
                <Mail className="w-5 h-5 text-accent shrink-0" />
                info@rosevilledental.co.uk
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-heading font-semibold text-white text-base mb-4">Opening Hours</h3>
            <table className="w-full text-sm">
              <tbody>
                {openingHours.map((row) => (
                  <tr key={row.day} className="border-b border-white/10">
                    <td className="py-2.5 text-gray-400">{row.day}</td>
                    <td className="py-2.5 text-white text-right">{row.hours}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="mt-6 p-4 bg-white/5 rounded-lg">
              <p className="text-sm font-medium text-white mb-1">Emergency Out of Hours</p>
              <p className="text-sm text-gray-400">
                Call <a href="tel:03300012179" className="text-accent hover:text-accent-light">0330 001 2179</a>
              </p>
              <p className="text-sm text-gray-400">
                or visit{' '}
                <a href="https://www.the247dentist.com" target="_blank" rel="noopener noreferrer" className="text-accent hover:text-accent-light">
                  the247dentist.com
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-gray-500">
            <span><span className="font-semibold text-gray-400">GDC</span> Registered Practice</span>
            <span className="hidden sm:inline text-gray-600">|</span>
            <span><span className="font-semibold text-gray-400">BDA</span> Member</span>
            <span className="hidden sm:inline text-gray-600">|</span>
            <span><span className="font-semibold text-gray-400">CQC</span> Regulated</span>
            <span className="hidden sm:inline text-gray-600">|</span>
            <span><span className="font-semibold text-gray-400">Denplan</span> Provider</span>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-gray-500">
            <p>&copy; {currentYear} Roseville House Dental Practice. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <Link href="/privacy-policy" className="hover:text-gray-300 transition-colors">Privacy Policy</Link>
              <Link href="/complaints" className="hover:text-gray-300 transition-colors">Complaints Procedure</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
