import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, User } from 'lucide-react';
import ScrollAnimator from '@/components/ScrollAnimator';
import { dentists, supportStaff } from '@/data/team';

export const metadata: Metadata = {
  title: 'Meet the Team',
  description: 'Meet the experienced dental team at Roseville House Dental Practice in Gloucester. Dedicated professionals providing exceptional care.',
};

export default function TeamPage() {
  return (
    <>
      <section className="bg-surface py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="font-heading text-4xl sm:text-5xl font-bold text-text-primary mb-6">Meet Our Team</h1>
            <p className="text-text-secondary text-lg leading-relaxed">
              At Roseville House, we believe in building lasting relationships. You will see the same dentist at every visit — someone who truly knows you and your dental history.
            </p>
          </div>
        </div>
      </section>

      <ScrollAnimator>
        <section className="py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-heading text-3xl font-bold text-text-primary mb-12">Our Dentists</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {dentists.map((member) => (
                <div key={member.name} className="bg-white rounded-2xl overflow-hidden border border-gray-100">
                  <div className="aspect-[3/4] bg-surface flex items-center justify-center relative">
                    <div className="text-center">
                      <User className="w-16 h-16 text-primary/20 mx-auto mb-2" />
                      <p className="text-text-secondary/60 text-xs">
                        {member.isPlaceholder ? '[Placeholder — real photo needed]' : '[Photo placeholder]'}
                      </p>
                    </div>
                    {member.isPlaceholder && (
                      <div className="absolute top-3 right-3 px-2 py-1 bg-amber-100 text-amber-800 text-xs font-medium rounded">
                        Placeholder
                      </div>
                    )}
                  </div>
                  <div className="p-6">
                    <h3 className="font-heading text-xl font-semibold text-text-primary mb-1">{member.name}</h3>
                    <p className="text-primary font-medium text-sm mb-1">{member.role}</p>
                    {member.gdcNumber && (
                      <p className="text-text-secondary text-xs mb-4">GDC No: {member.gdcNumber}</p>
                    )}
                    <p className="text-text-secondary text-sm leading-relaxed mb-4">{member.bio}</p>
                    {member.specialisms && (
                      <div className="flex flex-wrap gap-2 mb-4">
                        {member.specialisms.map((s) => (
                          <span key={s} className="px-2.5 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full">{s}</span>
                        ))}
                      </div>
                    )}
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-1 text-primary text-sm font-medium hover:text-primary-light transition-colors"
                    >
                      Book with {member.name.split(' ')[0]} <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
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
            <h2 className="font-heading text-3xl font-bold text-text-primary mb-12">Support Team</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {supportStaff.map((member) => (
                <div key={member.name} className="bg-white rounded-2xl p-6 border border-gray-100">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                    <User className="w-8 h-8 text-primary/40" />
                  </div>
                  <h3 className="font-heading text-lg font-semibold text-text-primary mb-1">{member.name}</h3>
                  <p className="text-primary font-medium text-sm mb-3">{member.role}</p>
                  <p className="text-text-secondary text-sm leading-relaxed">{member.bio}</p>
                  {member.isPlaceholder && (
                    <p className="text-amber-600 text-xs mt-3">[Placeholder content — to be updated by practice]</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      </ScrollAnimator>

      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-3xl font-bold text-text-primary mb-4">Join Our Patient Family</h2>
          <p className="text-text-secondary text-lg mb-8 max-w-2xl mx-auto">
            We are always welcoming new patients. Book your first appointment and experience the Roseville House difference.
          </p>
          <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-3 bg-primary text-white font-semibold rounded-full hover:bg-primary-light transition-colors">
            Book Your Appointment <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
