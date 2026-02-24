import Link from 'next/link';
import { Phone, Sparkles, CircleDot, Smile, AlignCenter, Shield, Baby, AlertCircle, Heart, Clock, Users, Stethoscope, CreditCard, HeartHandshake, Monitor, ArrowRight, Star, MapPin, Mail } from 'lucide-react';
import TrustBar from '@/components/TrustBar';
import ScrollAnimator from '@/components/ScrollAnimator';
import { treatments } from '@/data/treatments';
import { reviews, googleRating } from '@/data/reviews';
import { blogPosts } from '@/data/blog';
import { formatDate } from '@/lib/utils';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Sparkles, CircleDot, Smile, AlignCenter, Shield, Baby, AlertCircle, Heart,
};

const whyChooseUs = [
  { icon: Clock, title: '40+ Years of Experience', description: 'Established in 1984, we have been caring for the Gloucester community for over four decades. Our experience means you are in safe hands.' },
  { icon: HeartHandshake, title: 'Anxiety-Friendly Approach', description: 'We understand dental anxiety and take extra care to ensure every patient feels relaxed and comfortable. Your wellbeing is our priority.' },
  { icon: Monitor, title: 'Modern Technology', description: 'We invest in the latest dental technology including digital X-rays and advanced imaging for more accurate, comfortable treatments.' },
  { icon: Users, title: 'Full Family Care', description: 'From your child\'s first tooth to your grandparents\' check-ups — we provide comprehensive care for every member of the family.' },
  { icon: CreditCard, title: 'Denplan Payment Plans', description: 'Spread the cost of your dental care with our Denplan monthly payment plans. Affordable, predictable, and stress-free.' },
  { icon: Stethoscope, title: 'Named Dentist Relationships', description: 'See the same dentist at every visit. We believe in building lasting relationships so we truly understand your dental needs.' },
];

export default function HomePage() {
  const featuredReviews = reviews.slice(0, 3);
  const latestPosts = blogPosts.slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center bg-gradient-to-br from-primary-dark via-primary to-primary-light overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary-dark/90 via-primary/70 to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="max-w-2xl">
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              Caring for Gloucester Smiles for Over 40 Years
            </h1>
            <p className="text-lg sm:text-xl text-white/80 mb-8 leading-relaxed">
              A friendly, family dental practice in Hucclecote providing exceptional care from routine check-ups to advanced cosmetic treatments.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-8 py-4 bg-accent text-primary-dark font-semibold rounded-full text-base hover:bg-accent-light transition-colors duration-200"
              >
                Book Your Appointment
              </Link>
              <Link
                href="/treatments"
                className="inline-flex items-center justify-center px-8 py-4 border-2 border-white/30 text-white font-semibold rounded-full text-base hover:bg-white/10 transition-colors duration-200"
              >
                Explore Our Treatments
              </Link>
            </div>
            <a href="tel:01452371481" className="inline-flex items-center gap-2 text-white/70 hover:text-white transition-colors text-base">
              <Phone className="w-4 h-4" />
              Or call us: 01452 371481
            </a>
          </div>
        </div>
      </section>

      <TrustBar />

      {/* Introduction */}
      <ScrollAnimator>
        <section className="py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              <div>
                <h2 className="font-heading text-3xl sm:text-4xl font-bold text-text-primary mb-6">A Practice Built on Trust</h2>
                <p className="text-text-secondary text-base leading-relaxed mb-4">
                  For over 40 years, Roseville House Dental Practice has been a cornerstone of dental care in Hucclecote and the wider Gloucester community. Founded on the principle that every patient deserves compassionate, high-quality care, we have grown from a small family practice into one of the most trusted dental surgeries in the area.
                </p>
                <p className="text-text-secondary text-base leading-relaxed mb-4">
                  Led by Dr Mahesh Patel, our team combines decades of experience with a genuine passion for helping patients achieve and maintain healthy, beautiful smiles. We take the time to listen, explain, and ensure you feel comfortable at every stage of your care.
                </p>
                <p className="text-text-secondary text-base leading-relaxed mb-8">
                  Whether you are visiting for a routine check-up, exploring cosmetic options, or need urgent care — you will always be treated as an individual, never a number.
                </p>
                <Link href="/team" className="inline-flex items-center gap-2 text-primary font-semibold hover:text-primary-light transition-colors">
                  Meet Our Team <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              <div className="aspect-[4/3] bg-surface rounded-2xl flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="w-8 h-8 text-primary" />
                  </div>
                  <p className="text-text-secondary text-sm">Practice interior photo</p>
                  <p className="text-text-secondary/60 text-xs mt-1">[Placeholder — replace with real photography]</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </ScrollAnimator>

      {/* Treatments Grid */}
      <ScrollAnimator>
        <section className="py-20 lg:py-28 bg-surface">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-text-primary mb-4">Our Treatments</h2>
              <p className="text-text-secondary text-lg max-w-2xl mx-auto">Everything from routine care to life-changing smile transformations.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {treatments.map((treatment) => {
                const Icon = iconMap[treatment.icon] || Shield;
                return (
                  <Link key={treatment.slug} href={`/treatments/${treatment.slug}`} className="group bg-white rounded-2xl p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="font-heading text-lg font-semibold text-text-primary mb-2">{treatment.name}</h3>
                    <p className="text-text-secondary text-sm leading-relaxed mb-4">{treatment.shortDescription}</p>
                    <span className="text-primary text-sm font-medium group-hover:text-primary-light transition-colors">Learn More &rarr;</span>
                  </Link>
                );
              })}
            </div>
            <div className="text-center mt-12">
              <Link href="/treatments" className="inline-flex items-center gap-2 px-8 py-3 bg-primary text-white font-semibold rounded-full hover:bg-primary-light transition-colors">
                View All Treatments <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </ScrollAnimator>

      {/* Why Choose Us */}
      <ScrollAnimator>
        <section className="py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-text-primary mb-4">Why Patients Choose Roseville House</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
              {whyChooseUs.map((item) => (
                <div key={item.title} className="text-center lg:text-left">
                  <div className="w-14 h-14 bg-accent/10 rounded-2xl flex items-center justify-center mx-auto lg:mx-0 mb-4">
                    <item.icon className="w-7 h-7 text-accent-dark" />
                  </div>
                  <h3 className="font-heading text-xl font-semibold text-text-primary mb-3">{item.title}</h3>
                  <p className="text-text-secondary text-sm leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </ScrollAnimator>

      {/* Patient Reviews */}
      <ScrollAnimator>
        <section className="py-20 lg:py-28 bg-surface-dark">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white mb-4">What Our Patients Say</h2>
              <div className="flex items-center justify-center gap-2 mb-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-6 h-6 text-star fill-star" />
                ))}
              </div>
              <p className="text-gray-400 text-sm">{googleRating.average} out of 5 based on {googleRating.total} Google reviews</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {featuredReviews.map((review, index) => (
                <div key={index} className="bg-white/5 backdrop-blur rounded-2xl p-6 lg:p-8">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-star fill-star" />
                    ))}
                  </div>
                  <p className="text-white/80 text-sm leading-relaxed mb-6">&ldquo;{review.text}&rdquo;</p>
                  <div>
                    <p className="text-white font-medium text-sm">{review.name}</p>
                    <p className="text-gray-500 text-xs">{review.date} &middot; {review.source}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="text-center mt-12">
              <Link href="/patient-reviews" className="inline-flex items-center gap-2 text-accent font-semibold hover:text-accent-light transition-colors">
                Read All Reviews <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </ScrollAnimator>

      {/* New Patients */}
      <ScrollAnimator>
        <section className="py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              <div className="aspect-[4/3] bg-surface rounded-2xl flex items-center justify-center order-2 lg:order-1">
                <div className="text-center p-8">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <HeartHandshake className="w-8 h-8 text-primary" />
                  </div>
                  <p className="text-text-secondary text-sm">Welcoming reception area</p>
                  <p className="text-text-secondary/60 text-xs mt-1">[Placeholder — replace with real photography]</p>
                </div>
              </div>
              <div className="order-1 lg:order-2">
                <h2 className="font-heading text-3xl sm:text-4xl font-bold text-text-primary mb-6">New to the Practice?</h2>
                <p className="text-text-secondary text-base leading-relaxed mb-8">
                  We are always welcoming new patients to Roseville House. Whether you are new to the area, looking for a change, or visiting the dentist for the first time in a while — we will make you feel right at home.
                </p>
                <div className="space-y-6 mb-8">
                  {[
                    { num: '1', title: 'Book Online or Call Us', desc: 'Get in touch to arrange your first appointment at a time that suits you.' },
                    { num: '2', title: 'Complete Your Registration', desc: 'We will send you a simple form to fill in before your visit.' },
                    { num: '3', title: 'Attend Your Consultation', desc: 'Meet your dentist, have a thorough check-up, and discuss your dental goals.' },
                  ].map((step) => (
                    <div key={step.num} className="flex gap-4">
                      <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center shrink-0">
                        <span className="text-white font-bold text-sm">{step.num}</span>
                      </div>
                      <div>
                        <h3 className="font-heading font-semibold text-text-primary mb-1">{step.title}</h3>
                        <p className="text-text-secondary text-sm">{step.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <Link href="/new-patients" className="inline-flex items-center gap-2 px-8 py-3 bg-primary text-white font-semibold rounded-full hover:bg-primary-light transition-colors">
                  Register as a New Patient <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </ScrollAnimator>

      {/* Emergency Banner */}
      <section className="bg-emergency text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
            <div className="flex items-center gap-3">
              <AlertCircle className="w-8 h-8 shrink-0" />
              <h2 className="font-heading text-xl sm:text-2xl font-bold">Dental Emergency? We&apos;re Here to Help.</h2>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-6">
              <a href="tel:01452371481" className="text-white font-semibold text-lg hover:underline">01452 371481</a>
              <span className="hidden sm:inline text-white/50">|</span>
              <a href="https://www.the247dentist.com" target="_blank" rel="noopener noreferrer" className="text-white/80 hover:text-white text-sm">Out of hours: the247dentist.com</a>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Preview */}
      <ScrollAnimator>
        <section className="py-20 lg:py-28 bg-surface">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-text-primary mb-4">Dental Advice & News</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {latestPosts.map((post) => (
                <Link key={post.slug} href={`/blog/${post.slug}`} className="group bg-white rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-300">
                  <div className="aspect-[16/9] bg-primary/5 flex items-center justify-center">
                    <p className="text-text-secondary/40 text-xs">[Featured image]</p>
                  </div>
                  <div className="p-6">
                    <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full mb-3">{post.category}</span>
                    <h3 className="font-heading text-lg font-semibold text-text-primary mb-2 group-hover:text-primary transition-colors">{post.title}</h3>
                    <p className="text-text-secondary text-sm mb-4 leading-relaxed">{post.excerpt}</p>
                    <div className="flex items-center justify-between text-xs text-text-secondary">
                      <span>{formatDate(post.date)}</span>
                      <span>{post.readingTime}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
            <div className="text-center mt-12">
              <Link href="/blog" className="inline-flex items-center gap-2 text-primary font-semibold hover:text-primary-light transition-colors">
                Visit Our Blog <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </ScrollAnimator>

      {/* Location & Contact */}
      <ScrollAnimator>
        <section className="py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div className="aspect-[4/3] bg-surface rounded-2xl overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2456.8!2d-2.1928!3d51.8462!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNTHCsDUwJzQ2LjMiTiAywrAxMSczNS40Ilc!5e0!3m2!1sen!2suk!4v1"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Roseville House Dental Practice location"
                  className="w-full h-full min-h-[300px]"
                />
              </div>
              <div>
                <h2 className="font-heading text-3xl sm:text-4xl font-bold text-text-primary mb-8">Find Us</h2>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <MapPin className="w-5 h-5 text-primary mt-1 shrink-0" />
                    <div>
                      <p className="font-medium text-text-primary">Address</p>
                      <p className="text-text-secondary text-sm">Roseville House, Hucclecote Road, Hucclecote, Gloucester GL3 3TL</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <Phone className="w-5 h-5 text-primary mt-1 shrink-0" />
                    <div>
                      <p className="font-medium text-text-primary">Phone</p>
                      <a href="tel:01452371481" className="text-primary text-lg font-semibold hover:text-primary-light transition-colors">01452 371481</a>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <Mail className="w-5 h-5 text-primary mt-1 shrink-0" />
                    <div>
                      <p className="font-medium text-text-primary">Email</p>
                      <a href="mailto:info@rosevilledental.co.uk" className="text-primary hover:text-primary-light transition-colors text-sm">info@rosevilledental.co.uk</a>
                    </div>
                  </div>
                  <div>
                    <p className="font-medium text-text-primary mb-3">Opening Hours</p>
                    <table className="w-full text-sm">
                      <tbody>
                        <tr className="border-b border-gray-100"><td className="py-2 text-text-secondary">Monday – Friday</td><td className="py-2 text-text-primary text-right">08:30 – 17:30</td></tr>
                        <tr className="border-b border-gray-100"><td className="py-2 text-text-secondary">Lunch</td><td className="py-2 text-text-primary text-right">12:30 – 13:30 (closed)</td></tr>
                        <tr><td className="py-2 text-text-secondary">Saturday – Sunday</td><td className="py-2 text-text-primary text-right">Closed</td></tr>
                      </tbody>
                    </table>
                  </div>
                  <p className="text-text-secondary text-sm">Parking: Small patient car park available with a disabled bay at the front of the practice.</p>
                  <a href="https://www.google.com/maps/place/Roseville+House+Dental+Practice" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-primary font-semibold hover:text-primary-light transition-colors">
                    Get Directions <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </ScrollAnimator>
    </>
  );
}
