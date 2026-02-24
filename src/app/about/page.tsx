import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Shield, Award, CheckCircle, CreditCard } from 'lucide-react';
import ScrollAnimator from '@/components/ScrollAnimator';

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about Roseville House Dental Practice — serving the Gloucester and Hucclecote community with trusted dental care for over 40 years.',
};

const accreditations = [
  { icon: Shield, name: 'GDC Registered', description: 'All our dentists are registered with the General Dental Council, ensuring the highest standards of professional care.' },
  { icon: Award, name: 'BDA Member', description: 'We are proud members of the British Dental Association, committed to upholding the profession\'s highest ethical standards.' },
  { icon: CheckCircle, name: 'CQC Regulated', description: 'Our practice is regulated by the Care Quality Commission, ensuring we meet essential standards of quality and safety.' },
  { icon: CreditCard, name: 'Denplan Provider', description: 'As a registered Denplan provider, we offer affordable monthly payment plans that make quality dental care accessible to all.' },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-surface py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="font-heading text-4xl sm:text-5xl font-bold text-text-primary mb-6">
              About Roseville House Dental Practice
            </h1>
            <p className="text-text-secondary text-lg leading-relaxed">
              A family dental practice in the heart of Hucclecote, caring for the Gloucester community since 1984.
            </p>
          </div>
        </div>
      </section>

      <ScrollAnimator>
        <section className="py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <h2 className="font-heading text-3xl font-bold text-text-primary mb-8">Our Story</h2>
              <div className="prose prose-lg text-text-secondary">
                <p className="mb-4">
                  Roseville House Dental Practice has been a trusted part of the Hucclecote and Gloucester community for over 40 years. What started as a small family practice has grown into one of the most respected dental surgeries in the area, while never losing the personal touch that our patients value most.
                </p>
                <p className="mb-4">
                  Throughout our four decades of service, we have remained committed to one simple principle: treating every patient with the same care and attention we would want for our own families. This philosophy has been at the heart of everything we do, from the warm welcome you receive at reception to the quality of clinical care you experience in the treatment room.
                </p>
                <p className="mb-4">
                  Under the leadership of Dr Mahesh Patel, our practice has continued to evolve and invest in the latest dental technologies and techniques, while maintaining the personal, unhurried approach that sets us apart. We are proud to offer both NHS and private dental care, ensuring that excellent dentistry is accessible to everyone in our community.
                </p>
                <p>
                  Today, we care for patients of all ages — from babies attending their very first appointment to long-standing patients who have been with us since the beginning. Many of our patients bring their children and grandchildren to the practice, and there is no greater compliment than that kind of trust.
                </p>
              </div>
            </div>
          </div>
        </section>
      </ScrollAnimator>

      <ScrollAnimator>
        <section className="py-20 lg:py-28 bg-surface">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center mb-16">
              <h2 className="font-heading text-3xl font-bold text-text-primary mb-6">Our Mission</h2>
            </div>
            <blockquote className="max-w-4xl mx-auto text-center">
              <p className="font-heading text-2xl sm:text-3xl text-primary font-medium leading-relaxed italic">
                &ldquo;To provide exceptional dental care in a warm, welcoming environment where every patient feels valued, informed, and confident in their smile.&rdquo;
              </p>
            </blockquote>
          </div>
        </section>
      </ScrollAnimator>

      <ScrollAnimator>
        <section className="py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-heading text-3xl font-bold text-text-primary mb-12 text-center">The Practice</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {['Reception & Waiting Area', 'Treatment Room', 'Modern Equipment'].map((caption) => (
                <div key={caption} className="aspect-[4/3] bg-surface rounded-2xl flex items-center justify-center">
                  <div className="text-center p-4">
                    <p className="text-text-secondary text-sm font-medium">{caption}</p>
                    <p className="text-text-secondary/60 text-xs mt-1">[Placeholder — replace with real photography]</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </ScrollAnimator>

      <ScrollAnimator>
        <section className="py-20 lg:py-28 bg-surface">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-heading text-3xl font-bold text-text-primary mb-12 text-center">Our Accreditations</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {accreditations.map((item) => (
                <div key={item.name} className="bg-white rounded-2xl p-6 text-center">
                  <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <item.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="font-heading font-semibold text-text-primary mb-2">{item.name}</h3>
                  <p className="text-text-secondary text-sm leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </ScrollAnimator>

      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-3xl font-bold text-text-primary mb-8">Ready to Visit?</h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/team" className="inline-flex items-center justify-center gap-2 px-8 py-3 border-2 border-primary text-primary font-semibold rounded-full hover:bg-primary hover:text-white transition-colors">
              Meet Our Team <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/contact" className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-primary text-white font-semibold rounded-full hover:bg-primary-light transition-colors">
              Book an Appointment <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
