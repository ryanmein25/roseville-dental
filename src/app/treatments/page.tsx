import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Sparkles, CircleDot, Smile, AlignCenter, Shield, Baby, AlertCircle, Heart } from 'lucide-react';
import ScrollAnimator from '@/components/ScrollAnimator';
import { treatments } from '@/data/treatments';

export const metadata: Metadata = {
  title: 'Our Dental Treatments',
  description: 'Comprehensive dental treatments in Gloucester — from routine check-ups to cosmetic dentistry, implants, orthodontics, and emergency care.',
};

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Sparkles, CircleDot, Smile, AlignCenter, Shield, Baby, AlertCircle, Heart,
};

const categories = [
  { name: 'Cosmetic', description: 'Enhance your smile with professional whitening, veneers, bonding, and complete smile makeovers.', slugs: ['teeth-whitening', 'cosmetic-dentistry'] },
  { name: 'General', description: 'Comprehensive routine care including check-ups, cleanings, fillings, and preventive treatments.', slugs: ['general-dentistry'] },
  { name: 'Restorative', description: 'Repair and replace damaged or missing teeth with crowns, bridges, implants, and root canal treatment.', slugs: ['dental-implants', 'root-canal'] },
  { name: 'Specialist', description: 'Advanced treatments including orthodontics with clear aligners and fixed braces for straighter teeth.', slugs: ['orthodontics'] },
  { name: "Children's", description: 'Gentle, friendly dental care designed to give your child a positive start and build healthy habits.', slugs: ['childrens-dentistry'] },
  { name: 'Emergency', description: 'Urgent dental care when you need it most — same-day appointments available for dental emergencies.', slugs: ['emergency-dentistry'] },
];

export default function TreatmentsPage() {
  return (
    <>
      <section className="bg-surface py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="font-heading text-4xl sm:text-5xl font-bold text-text-primary mb-6">Our Dental Treatments</h1>
            <p className="text-text-secondary text-lg leading-relaxed">
              At Roseville House, we offer a comprehensive range of dental treatments to meet every need. Whether you are looking for routine care, cosmetic enhancements, or specialist treatment, our experienced team is here to help.
            </p>
          </div>
        </div>
      </section>

      {categories.map((category, index) => (
        <ScrollAnimator key={category.name}>
          <section className={`py-16 lg:py-20 ${index % 2 === 0 ? '' : 'bg-surface'}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-text-primary mb-3">{category.name}</h2>
              <p className="text-text-secondary mb-8 max-w-2xl">{category.description}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {category.slugs.map((slug) => {
                  const treatment = treatments.find((t) => t.slug === slug);
                  if (!treatment) return null;
                  const Icon = iconMap[treatment.icon] || Shield;
                  return (
                    <Link
                      key={slug}
                      href={`/treatments/${slug}`}
                      className="group bg-white rounded-2xl p-6 border border-gray-100 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                    >
                      <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                        <Icon className="w-6 h-6 text-primary" />
                      </div>
                      <h3 className="font-heading text-lg font-semibold text-text-primary mb-2">{treatment.name}</h3>
                      <p className="text-text-secondary text-sm leading-relaxed mb-4">{treatment.shortDescription}</p>
                      <span className="inline-flex items-center gap-1 text-primary text-sm font-medium group-hover:text-primary-light transition-colors">
                        Learn More <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>
          </section>
        </ScrollAnimator>
      ))}

      <section className="py-20 lg:py-28 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-3xl font-bold text-white mb-4">Not Sure Which Treatment You Need?</h2>
          <p className="text-white/70 text-lg mb-8 max-w-2xl mx-auto">
            Book a consultation and our experienced team will assess your needs and recommend the best treatment plan for you.
          </p>
          <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-3 bg-accent text-primary-dark font-semibold rounded-full hover:bg-accent-light transition-colors">
            Book a Consultation <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
