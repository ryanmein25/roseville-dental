import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, ChevronDown, CheckCircle, Sparkles, CircleDot, Smile, AlignCenter, Shield, Baby, AlertCircle, Heart } from 'lucide-react';
import ScrollAnimator from '@/components/ScrollAnimator';
import { treatments, getTreatment, getRelatedTreatments } from '@/data/treatments';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Sparkles, CircleDot, Smile, AlignCenter, Shield, Baby, AlertCircle, Heart,
};

export async function generateStaticParams() {
  return treatments.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const treatment = getTreatment(slug);
  if (!treatment) return {};
  return {
    title: treatment.metaTitle,
    description: treatment.metaDescription,
  };
}

export default async function TreatmentPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const treatment = getTreatment(slug);
  if (!treatment) notFound();

  const related = getRelatedTreatments(treatment.relatedSlugs);

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-dark via-primary to-primary-light py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="font-heading text-4xl sm:text-5xl font-bold text-white mb-4">
              {treatment.name} in Gloucester
            </h1>
            <p className="text-white/80 text-lg leading-relaxed mb-8">{treatment.heroDescription}</p>
            <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-3 bg-accent text-primary-dark font-semibold rounded-full hover:bg-accent-light transition-colors">
              Book a Consultation <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* What Is It */}
      <ScrollAnimator>
        <section className="py-16 lg:py-24">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-heading text-3xl font-bold text-text-primary mb-6">What Is {treatment.name}?</h2>
            {treatment.whatIsIt.map((p, i) => (
              <p key={i} className="text-text-secondary leading-relaxed mb-4">{p}</p>
            ))}
          </div>
        </section>
      </ScrollAnimator>

      {/* Who Is It For */}
      <ScrollAnimator>
        <section className="py-16 lg:py-24 bg-surface">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-heading text-3xl font-bold text-text-primary mb-6">Who Is It For?</h2>
            <ul className="space-y-3">
              {treatment.whoIsItFor.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                  <span className="text-text-secondary">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </ScrollAnimator>

      {/* What to Expect */}
      <ScrollAnimator>
        <section className="py-16 lg:py-24">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-heading text-3xl font-bold text-text-primary mb-8">What to Expect</h2>
            <div className="space-y-8">
              {treatment.whatToExpect.map((step) => (
                <div key={step.step} className="flex gap-6">
                  <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center shrink-0">
                    <span className="text-white font-bold text-sm">{step.step}</span>
                  </div>
                  <div>
                    <h3 className="font-heading text-lg font-semibold text-text-primary mb-1">{step.title}</h3>
                    <p className="text-text-secondary leading-relaxed">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </ScrollAnimator>

      {/* Benefits */}
      <ScrollAnimator>
        <section className="py-16 lg:py-24 bg-surface">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-heading text-3xl font-bold text-text-primary mb-8 text-center">Benefits</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
              {treatment.benefits.map((benefit) => (
                <div key={benefit.title} className="bg-white rounded-xl p-5">
                  <h3 className="font-heading font-semibold text-text-primary mb-2">{benefit.title}</h3>
                  <p className="text-text-secondary text-sm leading-relaxed">{benefit.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </ScrollAnimator>

      {/* Cost Guide */}
      <ScrollAnimator>
        <section className="py-16 lg:py-24">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-heading text-3xl font-bold text-text-primary mb-4">Cost Guide</h2>
            <div className="bg-surface rounded-xl p-6">
              <p className="text-2xl font-heading font-bold text-primary mb-2">{treatment.costGuide}</p>
              <p className="text-text-secondary text-sm">
                Prices shown are a guide. Final pricing will be provided following your consultation.{' '}
                <Link href="/fees" className="text-primary font-medium hover:text-primary-light">View full fee guide &rarr;</Link>
              </p>
            </div>
          </div>
        </section>
      </ScrollAnimator>

      {/* FAQs */}
      <ScrollAnimator>
        <section className="py-16 lg:py-24 bg-surface">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-heading text-3xl font-bold text-text-primary mb-8">Frequently Asked Questions</h2>
            <div className="space-y-3">
              {treatment.faqs.map((faq) => (
                <details key={faq.question} className="group bg-white rounded-xl border border-gray-100">
                  <summary className="flex items-center justify-between p-5 cursor-pointer">
                    <span className="font-medium text-text-primary text-sm pr-4">{faq.question}</span>
                    <ChevronDown className="w-5 h-5 text-text-secondary shrink-0 transition-transform group-open:rotate-180" />
                  </summary>
                  <div className="px-5 pb-5 pt-0">
                    <p className="text-text-secondary text-sm leading-relaxed">{faq.answer}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>
      </ScrollAnimator>

      {/* Related Treatments */}
      {related.length > 0 && (
        <ScrollAnimator>
          <section className="py-16 lg:py-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="font-heading text-3xl font-bold text-text-primary mb-8 text-center">Related Treatments</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
                {related.map((t) => {
                  const Icon = iconMap[t.icon] || Shield;
                  return (
                    <Link key={t.slug} href={`/treatments/${t.slug}`} className="group bg-surface rounded-2xl p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                      <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                        <Icon className="w-6 h-6 text-primary" />
                      </div>
                      <h3 className="font-heading text-lg font-semibold text-text-primary mb-2">{t.name}</h3>
                      <p className="text-text-secondary text-sm mb-3">{t.shortDescription}</p>
                      <span className="text-primary text-sm font-medium">Learn More &rarr;</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          </section>
        </ScrollAnimator>
      )}

      {/* CTA */}
      <section className="py-20 lg:py-28 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-3xl font-bold text-white mb-4">Ready to Get Started?</h2>
          <p className="text-white/70 text-lg mb-8">Book your consultation today and take the first step towards a healthier smile.</p>
          <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-3 bg-accent text-primary-dark font-semibold rounded-full hover:bg-accent-light transition-colors">
            Book a Consultation <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
