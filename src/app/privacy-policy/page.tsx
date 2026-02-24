import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Privacy policy for Roseville House Dental Practice. How we collect, use, and protect your personal data.',
};

export default function PrivacyPolicyPage() {
  return (
    <section className="py-20 lg:py-28">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="font-heading text-4xl font-bold text-text-primary mb-8">Privacy Policy</h1>
        <p className="text-amber-600 text-sm bg-amber-50 p-4 rounded-xl mb-8">
          [This is a template privacy policy. It must be reviewed and approved by the practice before publishing.]
        </p>

        <div className="prose prose-lg max-w-none text-text-secondary prose-headings:font-heading prose-headings:text-text-primary">
          <p>Last updated: February 2026</p>

          <h2>1. Who We Are</h2>
          <p>Roseville House Dental Practice (&ldquo;we&rdquo;, &ldquo;us&rdquo;, &ldquo;our&rdquo;) is a dental practice located at Roseville House, Hucclecote Road, Hucclecote, Gloucester GL3 3TL. We are the data controller responsible for your personal data.</p>

          <h2>2. What Data We Collect</h2>
          <p>We may collect and process the following personal data:</p>
          <ul>
            <li><strong>Contact details:</strong> name, email address, phone number, postal address</li>
            <li><strong>Enquiry data:</strong> information you provide when contacting us via our website form</li>
            <li><strong>Website usage data:</strong> information about how you use our website, collected through cookies and similar technologies</li>
          </ul>
          <p>We do not collect sensitive medical data through our website contact form. Medical information is only collected in person at the practice and handled in accordance with NHS and dental regulatory requirements.</p>

          <h2>3. How We Use Your Data</h2>
          <p>We use your personal data to:</p>
          <ul>
            <li>Respond to your enquiries and appointment requests</li>
            <li>Provide you with dental care and related services</li>
            <li>Send appointment reminders and follow-up communications</li>
            <li>Improve our website and services through anonymised analytics</li>
            <li>Comply with legal and regulatory obligations</li>
          </ul>

          <h2>4. Legal Basis for Processing</h2>
          <p>We process your data based on:</p>
          <ul>
            <li><strong>Consent:</strong> where you have given us explicit consent (e.g. via our contact form)</li>
            <li><strong>Legitimate interest:</strong> to respond to your enquiries and provide our services</li>
            <li><strong>Legal obligation:</strong> to comply with dental regulatory and NHS requirements</li>
          </ul>

          <h2>5. Cookies</h2>
          <p>Our website uses cookies to improve your experience. We use:</p>
          <ul>
            <li><strong>Essential cookies:</strong> required for the website to function properly</li>
            <li><strong>Analytics cookies:</strong> Google Analytics 4 to understand how visitors use our site (only activated after your consent)</li>
          </ul>
          <p>You can manage your cookie preferences through the cookie consent banner displayed on your first visit.</p>

          <h2>6. Data Sharing</h2>
          <p>We do not sell your personal data. We may share data with:</p>
          <ul>
            <li>Our email service provider (for responding to enquiries)</li>
            <li>Google Analytics (anonymised website usage data, with your consent)</li>
            <li>Regulatory bodies if required by law (e.g. CQC, GDC)</li>
          </ul>

          <h2>7. Data Retention</h2>
          <p>We retain enquiry data for up to 12 months after your last contact. Patient dental records are retained in accordance with NHS and GDC guidelines.</p>

          <h2>8. Your Rights</h2>
          <p>Under the UK GDPR, you have the right to:</p>
          <ul>
            <li>Access your personal data</li>
            <li>Rectify inaccurate data</li>
            <li>Request erasure of your data</li>
            <li>Restrict or object to processing</li>
            <li>Data portability</li>
            <li>Withdraw consent at any time</li>
          </ul>
          <p>To exercise any of these rights, please contact us at <a href="mailto:info@rosevilledental.co.uk">info@rosevilledental.co.uk</a> or call <a href="tel:01452371481">01452 371481</a>.</p>

          <h2>9. Complaints</h2>
          <p>If you are unhappy with how we handle your data, you have the right to complain to the Information Commissioner&apos;s Office (ICO) at <a href="https://ico.org.uk" target="_blank" rel="noopener noreferrer">ico.org.uk</a>.</p>

          <h2>10. Contact</h2>
          <p>For any privacy-related queries, please contact us:</p>
          <ul>
            <li>Email: <a href="mailto:info@rosevilledental.co.uk">info@rosevilledental.co.uk</a></li>
            <li>Phone: <a href="tel:01452371481">01452 371481</a></li>
            <li>Address: Roseville House, Hucclecote Road, Hucclecote, Gloucester GL3 3TL</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
