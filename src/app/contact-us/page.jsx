import ContactForm from '../../components/ContactForm';
import { crmUrl } from '../../lib/crm';
import { canSave } from '../../lib/store';

export const metadata = { title: 'Contact us' };

export default function ContactUsPage() {
  const email = process.env.CONTACT_EMAIL || 'kmeiyazhagan14@gmail.com';
  return (
    <div className="wrap grid gap-12 py-12 lg:grid-cols-2">
      <div>
        <h1>Contact us</h1>
        <p className="mt-4 text-lg">Send a correction, a job opening in Chennai, or a question about the site.</p>
        <p className="mt-6">Email <a className="link break-all font-semibold" href={`mailto:${email}`}>{email}</a></p>
        <p className="mt-6 text-ink/80">For a job, include the company, area, pay, closing date and a link to apply. We cannot give advice on buying gold or on a particular franchise.</p>
      </div>
      {(crmUrl || canSave) && <ContactForm />}
    </div>
  );
}
