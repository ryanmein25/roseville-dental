import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import ScrollAnimator from '@/components/ScrollAnimator';
import { nhsBands, privateFees, denplanInfo } from '@/data/fees';

export const metadata: Metadata = {
  title: 'Fees & Payment Options',
  description: 'Transparent dental fees at Roseville House Dental Practice in Gloucester. NHS and private pricing, Denplan monthly plans, and finance options.',
};

export default function FeesPage() {
  return (
    <>
      <section className="bg-surface py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="font-heading text-4xl sm:text-5xl font-bold text-text-primary mb-6">Fees & Payment Options</h1>
            <p className="text-text-secondary text-lg leading-relaxed">
              We believe in clear, upfront pricing with no hidden costs. Here is our complete guide to dental fees and payment options.
            </p>
          </div>
        </div>
      </section>

      <ScrollAnimator>
        <section className="py-16 lg:py-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-heading text-3xl font-bold text-text-primary mb-4">NHS Dental Charges</h2>
            <p className="text-text-secondary mb-8">NHS dental treatment in England is charged in three standard bands. The charges below are set by the government and are the same at every NHS dental practice.</p>
            <div className="space-y-4">
              {nhsBands.map((band) => (
                <div key={band.band} className="bg-surface rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h3 className="font-heading font-semibold text-text-primary">{band.band}</h3>
                    <p className="text-text-secondary text-sm">{band.description}</p>
                  </div>
                  <span className="font-heading text-xl font-bold text-primary shrink-0">{band.price}</span>
                </div>
              ))}
            </div>
            <p className="text-text-secondary text-sm mt-4">NHS dental treatment is free for children under 18, those under 19 in full-time education, pregnant women, and new mothers (within 12 months of birth).</p>
          </div>
        </section>
      </ScrollAnimator>

      <ScrollAnimator>
        <section className="py-16 lg:py-24 bg-surface">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-heading text-3xl font-bold text-text-primary mb-8">Private Fee Guide</h2>
            {privateFees.map((category) => (
              <div key={category.category} className="mb-8">
                <h3 className="font-heading text-xl font-semibold text-text-primary mb-4">{category.category}</h3>
                <div className="bg-white rounded-xl overflow-hidden border border-gray-100">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-gray-100">
                        <th className="text-left p-4 font-medium text-text-secondary">Treatment</th>
                        <th className="text-right p-4 font-medium text-text-secondary">Starting From</th>
                      </tr>
                    </thead>
                    <tbody>
                      {category.items.map((item) => (
                        <tr key={item.treatment} className="border-b border-gray-50 last:border-0">
                          <td className="p-4 text-text-primary">
                            {item.treatment}
                            {item.notes && <span className="block text-text-secondary text-xs mt-0.5">{item.notes}</span>}
                          </td>
                          <td className="p-4 text-right font-semibold text-primary">{item.startingFrom}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
            <p className="text-text-secondary text-sm italic">Prices shown are a guide. Final pricing will be provided following your consultation.</p>
          </div>
        </section>
      </ScrollAnimator>

      <ScrollAnimator>
        <section className="py-16 lg:py-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-heading text-3xl font-bold text-text-primary mb-6">Denplan Monthly Plans</h2>
            <div className="bg-primary/5 border border-primary/20 rounded-2xl p-8">
              <p className="text-text-secondary leading-relaxed mb-6">
                Denplan is a monthly payment plan that spreads the cost of your routine dental care. Plans are tailored to your individual needs and include:
              </p>
              <ul className="space-y-2 mb-6">
                {denplanInfo.includes.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-text-primary text-sm">
                    <span className="w-1.5 h-1.5 bg-primary rounded-full shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="text-2xl font-heading font-bold text-primary">
                {denplanInfo.monthlyFrom} – {denplanInfo.monthlyTo} <span className="text-base font-normal text-text-secondary">per month</span>
              </p>
              <p className="text-text-secondary text-sm mt-2">Your exact monthly cost will be determined following an assessment with your dentist.</p>
            </div>
          </div>
        </section>
      </ScrollAnimator>

      <section className="py-20 lg:py-28 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-3xl font-bold text-white mb-4">Not Sure What You Need?</h2>
          <p className="text-white/70 text-lg mb-8 max-w-2xl mx-auto">Book a consultation and we will provide a clear treatment plan with transparent pricing.</p>
          <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-3 bg-accent text-primary-dark font-semibold rounded-full hover:bg-accent-light transition-colors">
            Book a Consultation <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
