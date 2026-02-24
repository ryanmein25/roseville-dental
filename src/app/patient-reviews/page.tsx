import type { Metadata } from 'next';
import Link from 'next/link';
import { Star, ArrowRight } from 'lucide-react';
import ScrollAnimator from '@/components/ScrollAnimator';
import { reviews, googleRating } from '@/data/reviews';

export const metadata: Metadata = {
  title: 'Patient Reviews',
  description: 'Read what our patients say about Roseville House Dental Practice in Gloucester. Rated 4.9/5 on Google with over 127 reviews.',
};

export default function ReviewsPage() {
  return (
    <>
      <section className="bg-surface py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading text-4xl sm:text-5xl font-bold text-text-primary mb-6">What Our Patients Say</h1>
          <div className="flex items-center justify-center gap-2 mb-3">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-8 h-8 text-star fill-star" />
            ))}
          </div>
          <p className="text-text-secondary text-lg">
            <span className="font-bold text-text-primary">{googleRating.average}</span> out of 5 &middot; {googleRating.total} Reviews on Google
          </p>
        </div>
      </section>

      <ScrollAnimator>
        <section className="py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {reviews.map((review, index) => (
                <div key={index} className="bg-white rounded-2xl p-6 border border-gray-100">
                  <div className="flex items-center gap-1 mb-3">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-star fill-star" />
                    ))}
                  </div>
                  <p className="text-text-secondary text-sm leading-relaxed mb-4">&ldquo;{review.text}&rdquo;</p>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-text-primary text-sm">{review.name}</p>
                      <p className="text-text-secondary text-xs">{review.date}</p>
                    </div>
                    <span className="text-xs text-text-secondary bg-surface px-2 py-1 rounded">{review.source}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </ScrollAnimator>

      <section className="py-20 lg:py-28 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-3xl font-bold text-white mb-4">Join Thousands of Happy Patients</h2>
          <p className="text-white/70 text-lg mb-8">Book your appointment today and experience the Roseville House difference.</p>
          <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-3 bg-accent text-primary-dark font-semibold rounded-full hover:bg-accent-light transition-colors">
            Book Today <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
