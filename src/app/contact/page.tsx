'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { Phone, Mail, MapPin, Clock, AlertCircle, CheckCircle } from 'lucide-react';

interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  treatment: string;
  hearAboutUs: string;
  message: string;
  consent: boolean;
}

const treatmentOptions = [
  'General Check-up',
  'Teeth Whitening',
  'Dental Implants',
  'Cosmetic Dentistry',
  'Orthodontics',
  "Children's Dentistry",
  'Emergency / Urgent Care',
  'Root Canal',
  'Other',
];

const hearAboutOptions = [
  'Google Search',
  'Google Maps',
  'Referred by a Friend',
  'Social Media',
  'Walked Past',
  'Other',
];

export default function ContactPage() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<ContactFormData>();

  const onSubmit = async (data: ContactFormData) => {
    // Mock submission — replace with Resend API integration
    console.log('Form submitted:', data);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsSubmitted(true);
  };

  return (
    <>
      <section className="bg-surface py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="font-heading text-4xl sm:text-5xl font-bold text-text-primary mb-6">Get in Touch</h1>
            <p className="text-text-secondary text-lg leading-relaxed">
              Whether you would like to book an appointment, ask a question, or register as a new patient — we are here to help.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Contact Form */}
            <div>
              {isSubmitted ? (
                <div className="bg-green-50 border border-green-200 rounded-2xl p-8 text-center">
                  <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-4" />
                  <h2 className="font-heading text-2xl font-bold text-text-primary mb-2">Thank You!</h2>
                  <p className="text-text-secondary">Your message has been sent successfully. We will get back to you as soon as possible, usually within 1 working day.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-text-primary mb-1.5">Full Name *</label>
                    <input
                      id="name"
                      type="text"
                      {...register('name', { required: 'Please enter your name' })}
                      className="w-full px-4 py-3 bg-surface border border-gray-200 rounded-xl text-text-primary text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                      placeholder="Your full name"
                    />
                    {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-text-primary mb-1.5">Email Address *</label>
                    <input
                      id="email"
                      type="email"
                      {...register('email', { required: 'Please enter your email', pattern: { value: /^\S+@\S+$/i, message: 'Please enter a valid email' } })}
                      className="w-full px-4 py-3 bg-surface border border-gray-200 rounded-xl text-text-primary text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                      placeholder="your@email.com"
                    />
                    {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-text-primary mb-1.5">Phone Number</label>
                    <input
                      id="phone"
                      type="tel"
                      {...register('phone')}
                      className="w-full px-4 py-3 bg-surface border border-gray-200 rounded-xl text-text-primary text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                      placeholder="Your phone number"
                    />
                  </div>

                  <div>
                    <label htmlFor="treatment" className="block text-sm font-medium text-text-primary mb-1.5">Treatment of Interest</label>
                    <select
                      id="treatment"
                      {...register('treatment')}
                      className="w-full px-4 py-3 bg-surface border border-gray-200 rounded-xl text-text-primary text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                    >
                      <option value="">Select a treatment (optional)</option>
                      {treatmentOptions.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="hearAboutUs" className="block text-sm font-medium text-text-primary mb-1.5">How Did You Hear About Us?</label>
                    <select
                      id="hearAboutUs"
                      {...register('hearAboutUs')}
                      className="w-full px-4 py-3 bg-surface border border-gray-200 rounded-xl text-text-primary text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                    >
                      <option value="">Select an option (optional)</option>
                      {hearAboutOptions.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-text-primary mb-1.5">Message *</label>
                    <textarea
                      id="message"
                      rows={4}
                      {...register('message', { required: 'Please enter your message' })}
                      className="w-full px-4 py-3 bg-surface border border-gray-200 rounded-xl text-text-primary text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors resize-none"
                      placeholder="How can we help?"
                    />
                    {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message.message}</p>}
                  </div>

                  <div className="flex items-start gap-3">
                    <input
                      id="consent"
                      type="checkbox"
                      {...register('consent', { required: 'You must consent to be contacted' })}
                      className="mt-1 w-4 h-4 text-primary border-gray-300 rounded focus:ring-primary"
                    />
                    <label htmlFor="consent" className="text-text-secondary text-xs leading-relaxed">
                      I consent to Roseville House Dental Practice contacting me regarding my enquiry. My data will be held securely and not shared with third parties.{' '}
                      <Link href="/privacy-policy" className="text-primary underline">View our Privacy Policy</Link>.
                    </label>
                  </div>
                  {errors.consent && <p className="text-red-500 text-xs">{errors.consent.message}</p>}

                  <p className="text-text-secondary text-xs">Please do not submit sensitive medical information via this form.</p>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full px-8 py-3 bg-primary text-white font-semibold rounded-full hover:bg-primary-light transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                  </button>
                </form>
              )}
              <p className="text-text-secondary text-xs mt-4">We will only use your information to respond to your enquiry. See our <Link href="/privacy-policy" className="text-primary underline">Privacy Policy</Link>.</p>
            </div>

            {/* Contact Details */}
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <MapPin className="w-6 h-6 text-primary mt-0.5 shrink-0" />
                <div>
                  <h3 className="font-heading font-semibold text-text-primary mb-1">Address</h3>
                  <p className="text-text-secondary text-sm">Roseville House, Hucclecote Road<br />Hucclecote, Gloucester GL3 3TL</p>
                  <a href="https://www.google.com/maps/place/Roseville+House+Dental+Practice" target="_blank" rel="noopener noreferrer" className="text-primary text-sm font-medium hover:text-primary-light mt-1 inline-block">Get Directions &rarr;</a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone className="w-6 h-6 text-primary mt-0.5 shrink-0" />
                <div>
                  <h3 className="font-heading font-semibold text-text-primary mb-1">Phone</h3>
                  <a href="tel:01452371481" className="text-primary text-2xl font-bold hover:text-primary-light transition-colors">01452 371481</a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Mail className="w-6 h-6 text-primary mt-0.5 shrink-0" />
                <div>
                  <h3 className="font-heading font-semibold text-text-primary mb-1">Email</h3>
                  <a href="mailto:info@rosevilledental.co.uk" className="text-primary hover:text-primary-light transition-colors text-sm">info@rosevilledental.co.uk</a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Clock className="w-6 h-6 text-primary mt-0.5 shrink-0" />
                <div>
                  <h3 className="font-heading font-semibold text-text-primary mb-2">Opening Hours</h3>
                  <table className="text-sm">
                    <tbody>
                      <tr><td className="pr-8 py-1 text-text-secondary">Monday – Friday</td><td className="py-1 text-text-primary">08:30 – 17:30</td></tr>
                      <tr><td className="pr-8 py-1 text-text-secondary">Lunch</td><td className="py-1 text-text-primary">12:30 – 13:30 (closed)</td></tr>
                      <tr><td className="pr-8 py-1 text-text-secondary">Saturday – Sunday</td><td className="py-1 text-text-primary">Closed</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <p className="text-text-secondary text-sm">
                <strong className="text-text-primary">Parking:</strong> Small patient car park available with a disabled bay at the front of the practice.
              </p>

              {/* Emergency Box */}
              <div className="bg-emergency-light border border-red-200 rounded-2xl p-6">
                <div className="flex items-center gap-2 mb-3">
                  <AlertCircle className="w-5 h-5 text-emergency" />
                  <h3 className="font-heading font-semibold text-emergency">Emergency Out of Hours</h3>
                </div>
                <p className="text-text-secondary text-sm mb-2">If you have a dental emergency outside of our opening hours:</p>
                <p className="text-text-primary text-sm font-medium">
                  Call <a href="tel:03300012179" className="text-emergency font-bold">0330 001 2179</a>
                </p>
                <p className="text-text-primary text-sm font-medium">
                  or visit <a href="https://www.the247dentist.com" target="_blank" rel="noopener noreferrer" className="text-emergency font-bold underline">the247dentist.com</a>
                </p>
              </div>

              {/* Map */}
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
                  className="w-full h-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
