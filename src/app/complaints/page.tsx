import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Patient Complaints Procedure',
  description: 'Our patient complaints procedure at Roseville House Dental Practice. We take all feedback seriously and are committed to resolving concerns.',
};

export default function ComplaintsPage() {
  return (
    <section className="py-20 lg:py-28">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="font-heading text-4xl font-bold text-text-primary mb-8">Patient Complaints Procedure</h1>

        <div className="prose prose-lg max-w-none text-text-secondary prose-headings:font-heading prose-headings:text-text-primary">
          <p>At Roseville House Dental Practice, we are committed to providing the highest standard of dental care. However, we understand that sometimes things may not go as expected. If you have a concern or complaint, we want to hear about it so we can resolve the issue and improve our services.</p>

          <h2>How to Raise a Concern</h2>
          <p>If you are unhappy with any aspect of the care or service you have received, we encourage you to raise it with us as soon as possible. You can do this by:</p>
          <ul>
            <li><strong>Speaking to a team member:</strong> In many cases, concerns can be resolved quickly and informally by speaking directly to the team member involved or our practice manager.</li>
            <li><strong>Writing to us:</strong> If you prefer to put your complaint in writing, you can send a letter or email to our practice manager.</li>
            <li><strong>By phone:</strong> Call us on <a href="tel:01452371481">01452 371481</a> and ask to speak to our practice manager.</li>
          </ul>

          <h2>What Happens Next</h2>
          <ol>
            <li><strong>Acknowledgement:</strong> We will acknowledge your complaint within 3 working days of receiving it.</li>
            <li><strong>Investigation:</strong> We will investigate your complaint thoroughly and fairly. This may involve speaking to the team members involved and reviewing your records.</li>
            <li><strong>Response:</strong> We aim to provide a full written response within 10 working days. If the investigation takes longer, we will keep you informed of progress.</li>
            <li><strong>Resolution:</strong> Our response will include our findings, any actions we have taken, and, where appropriate, an apology.</li>
          </ol>

          <h2>If You Are Not Satisfied</h2>
          <p>If you are not satisfied with our response, you have the right to escalate your complaint to the following organisations:</p>

          <h3>For NHS Dental Treatment</h3>
          <p>NHS England<br />
          PO Box 16738, Redditch B97 9PT<br />
          Phone: 0300 311 2233<br />
          Email: england.contactus@nhs.net</p>

          <h3>For Private Dental Treatment</h3>
          <p>Dental Complaints Service<br />
          Phone: 020 8253 0800<br />
          Website: <a href="https://dcs.org.uk" target="_blank" rel="noopener noreferrer">dcs.org.uk</a></p>

          <h3>General Dental Council</h3>
          <p>If you have concerns about the professional conduct of a dental professional, you can contact the General Dental Council (GDC):<br />
          Phone: 020 7167 6000<br />
          Website: <a href="https://gdc-uk.org" target="_blank" rel="noopener noreferrer">gdc-uk.org</a></p>

          <h2>Our Commitment</h2>
          <p>We treat all complaints seriously and confidentially. Making a complaint will not affect the quality of care you receive at our practice. We view complaints as an opportunity to learn and improve our services for all patients.</p>

          <h2>Contact Our Practice Manager</h2>
          <p>Practice Manager: Karen Hughes<br />
          Address: Roseville House, Hucclecote Road, Hucclecote, Gloucester GL3 3TL<br />
          Phone: <a href="tel:01452371481">01452 371481</a><br />
          Email: <a href="mailto:info@rosevilledental.co.uk">info@rosevilledental.co.uk</a></p>
        </div>
      </div>
    </section>
  );
}
