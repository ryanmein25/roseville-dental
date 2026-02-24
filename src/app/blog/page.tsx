import type { Metadata } from 'next';
import Link from 'next/link';
import { blogPosts } from '@/data/blog';
import { formatDate } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Dental Advice & Practice News',
  description: 'Expert dental advice, tips, and news from Roseville House Dental Practice in Gloucester. Stay informed about your oral health.',
};

export default function BlogPage() {
  return (
    <>
      <section className="bg-surface py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="font-heading text-4xl sm:text-5xl font-bold text-text-primary mb-6">Dental Advice & Practice News</h1>
            <p className="text-text-secondary text-lg leading-relaxed">
              Expert guidance and the latest news from our dental team to help you maintain a healthy, beautiful smile.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-lg transition-all duration-300"
              >
                <div className="aspect-[16/9] bg-surface flex items-center justify-center">
                  <p className="text-text-secondary/40 text-xs">[Featured image]</p>
                </div>
                <div className="p-6">
                  <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full mb-3">
                    {post.category}
                  </span>
                  <h2 className="font-heading text-lg font-semibold text-text-primary mb-2 group-hover:text-primary transition-colors">
                    {post.title}
                  </h2>
                  <p className="text-text-secondary text-sm mb-4 leading-relaxed">{post.excerpt}</p>
                  <div className="flex items-center justify-between text-xs text-text-secondary">
                    <span>{post.author}</span>
                    <span>{formatDate(post.date)}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-text-secondary mt-1">
                    <span>{post.readingTime}</span>
                    <span className="text-primary font-medium group-hover:text-primary-light">Read More &rarr;</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
