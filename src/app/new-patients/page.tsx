import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, HeartHandshake, Baby, CreditCard, HelpCircle, ChevronDown } from 'lucide-react';
import ScrollAnimator from '@/components/ScrollAnimator';

export const metadata: Metadata = {
  title: 'New Patients',
  description: 'Welcome to Roseville House Dental Practice. Find out how to register, what to expect at your first visit, and our approach to nervous patients.',
};

const faqs = [
  { q: 'Do I need to bring anything to my first appointment?', a: 'Just a form of photo ID and any current medications list. If you have recent dental X-rays from a previous dentist, these can be helpful but are not essential.' },
  { q: 'Can I register my whole family?', a: 'Absolutely! We are a family practice and welcome patients of all ages. You can register everyone at the same time and even book back-to-back appointments for convenience.' },
  { q: 'Do you offer NHS dentistry?', a: 'Yes, we offer both NHS and private dental care. We will always explain the options available to you and the differences in cost and treatment before proceeding.' },
  { q: 'What if I have not been to the dentist in years?', a: 'You are very welcome — we see many patients who have not visited a dentist for a long time and we will never judge. Our first priority is to make you feel comfortable and help you get back on track.' },
  { q: 'How long does the first appointment take?', a: 'Your first appointment typically lasts around 30 minutes. This allows time for a thorough examination, a discussion about your dental health, and planning any treatment you may need.' },
  { q: 'Can I choose my dentist?', a: 'Yes. We believe in continuity of care, so we will do our best to book you with the same dentist for every visit.' },
];

export default function NewPatientsPage() {
  return (
    <>
      <section className="bg-surface py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="font-heading text-4xl sm:text-5xl font-bold text-text-primary mb-6">
              New to Roseville House? Welcome.
            </h1>
            <p className="text-text-secondary text-lg leading-relaxed">
              We are delighted you are considering joining our practice. Here is everything you need to know about registering and your first visit.
            </p>
          </div>
        </div>
      </section>

      <ScrollAnimator>
        <section className="py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <h2 className="font-heading text-3xl font-bold text-text-primary mb-8">How to Register</h2>
              <div className="space-y-8">
                {[
                  { num: '1', title: 'Get in Touch', desc: 'Call us on 01452 371481 or use our online contact form to express your interest in registering. Our reception team will guide you through the process.' },
                  { num: '2', title: 'Complete Your Registration', desc: 'We will send you a simple registration form to fill in before your first visit. This includes your medical history and contact details.' },
                  { num: '3', title: 'Book Your First Appointment', desc: 'We will find a convenient time for your initial consultation. This is usually a 30-minute appointment with one of our dentists.' },
                  { num: '4', title: 'Attend Your Consultation', desc: 'At your first visit, your dentist will carry out a thorough examination, discuss any concerns you have, and create a personalised care plan.' },
                ].map((step) => (
                  <div key={step.num} className="flex gap-6">
                    <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center shrink-0">
                      <span className="text-white font-bold">{step.num}</span>
                    </div>
                    <div>
                      <h3 className="font-heading text-xl font-semibold text-text-primary mb-2">{step.title}</h3>
                      <p className="text-text-secondary leading-relaxed">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </ScrollAnimator>

      <ScrollAnimator>
        <section className="py-20 lg:py-28 bg-surface">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <HeartHandshake className="w-8 h-8 text-primary" />
                  <h2 className="font-heading text-3xl font-bold text-text-primary">Nervous Patients</h2>
                </div>
                <p className="text-text-secondary leading-relaxed mb-4">
                  We completely understand that visiting the dentist can feel daunting, especially if you have had a negative experience in the past or it has been a long time since your last visit. You are not alone — dental anxiety is incredibly common, and we are here to help.
                </p>
                <p className="text-text-secondary leading-relaxed mb-4">
                  At Roseville House, our team is trained to support anxious patients with patience, empathy, and understanding. We never rush, we explain everything before we do it, and you are always in control. If at any point you want to pause or stop, just raise your hand.
                </p>
                <p className="text-text-secondary leading-relaxed">
                  We offer a calm, relaxed environment and can discuss additional comfort options during your consultation. Your comfort and wellbeing are always our top priority.
                </p>
              </div>
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <Baby className="w-8 h-8 text-primary" />
                  <h2 className="font-heading text-3xl font-bold text-text-primary">Children</h2>
                </div>
                <p className="text-text-secondary leading-relaxed mb-4">
                  We love welcoming young patients to the practice! We recommend bringing your child for their first dental visit when their first teeth appear, usually around 6 months of age.
                </p>
                <p className="text-text-secondary leading-relaxed mb-4">
                  First visits are relaxed and fun — we go at your child&apos;s pace and focus on making the experience positive. Our team uses child-friendly language and plenty of praise. And yes, there are stickers!
                </p>
                <p className="text-text-secondary leading-relaxed">
                  NHS dental treatment is free for all children under 18. We also offer private options if you prefer. Building good dental habits early sets your child up for a lifetime of healthy smiles.
                </p>
              </div>
            </div>
          </div>
        </section>
      </ScrollAnimator>

      <ScrollAnimator>
        <section className="py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
              <div className="flex items-center gap-3 mb-6">
                <CreditCard className="w-8 h-8 text-primary" />
                <h2 className="font-heading text-3xl font-bold text-text-primary">Payment Options</h2>
              </div>
              <div className="space-y-4 text-text-secondary leading-relaxed">
                <p>
                  We offer both <strong className="text-text-primary">NHS and private dental care</strong>. For NHS patients, treatment charges are set by the government and are the same at every NHS dental practice. For private patients, we provide a clear fee guide so you always know the cost before treatment begins.
                </p>
                <p>
                  We are also a registered <strong className="text-text-primary">Denplan provider</strong>, offering monthly payment plans that spread the cost of your routine dental care. Denplan plans start from £14.50 per month and include your regular check-ups, hygiene appointments, and worldwide emergency cover.
                </p>
                <p>
                  For more details on our pricing, visit our <Link href="/fees" className="text-primary font-medium hover:text-primary-light">Fees & Payment Options</Link> page.
                </p>
              </div>
            </div>
          </div>
        </section>
      </ScrollAnimator>

      <ScrollAnimator>
        <section className="py-20 lg:py-28 bg-surface">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
              <div className="flex items-center gap-3 mb-8">
                <HelpCircle className="w-8 h-8 text-primary" />
                <h2 className="font-heading text-3xl font-bold text-text-primary">Frequently Asked Questions</h2>
              </div>
              <div className="space-y-3">
                {faqs.map((faq) => (
                  <details key={faq.q} className="group bg-white rounded-xl border border-gray-100">
                    <summary className="flex items-center justify-between p-5 cursor-pointer">
                      <span className="font-medium text-text-primary text-sm pr-4">{faq.q}</span>
                      <ChevronDown className="w-5 h-5 text-text-secondary shrink-0 transition-transform group-open:rotate-180" />
                    </summary>
                    <div className="px-5 pb-5 pt-0">
                      <p className="text-text-secondary text-sm leading-relaxed">{faq.a}</p>
                    </div>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>
      </ScrollAnimator>

      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-3xl font-bold text-text-primary mb-4">Ready to Join Us?</h2>
          <p className="text-text-secondary text-lg mb-8 max-w-2xl mx-auto">
            We would love to welcome you to Roseville House. Book your first appointment today.
          </p>
          <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-3 bg-primary text-white font-semibold rounded-full hover:bg-primary-light transition-colors">
            Book Your First Appointment <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
