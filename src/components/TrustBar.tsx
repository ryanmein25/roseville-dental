import { Shield, Award, CheckCircle, CreditCard, Star, Clock } from 'lucide-react';

const trustItems = [
  { icon: Shield, label: 'GDC Registered Practice' },
  { icon: Award, label: 'BDA Member' },
  { icon: CheckCircle, label: 'CQC Regulated' },
  { icon: CreditCard, label: 'Denplan Provider' },
  { icon: Star, label: '4.9★ on Google' },
  { icon: Clock, label: 'Serving Gloucester 40+ Years' },
];

export default function TrustBar() {
  return (
    <section className="bg-surface py-6 lg:py-8" aria-label="Accreditations and trust indicators">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 lg:gap-6">
          {trustItems.map((item) => (
            <div key={item.label} className="flex items-center gap-2.5 justify-center text-center">
              <item.icon className="w-5 h-5 text-primary shrink-0" />
              <span className="text-xs sm:text-sm font-medium text-text-secondary">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
