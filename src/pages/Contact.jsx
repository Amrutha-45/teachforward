import Alert from '../components/Alert';
import FormField from '../components/FormField';
import Honeypot from '../components/Honeypot';
import PageHeader from '../components/PageHeader';
import Section from '../components/Section';
import Socials from '../components/Socials';
import { SITE } from '../data/site';
import { useForm } from '../hooks/useForm';
import { validateContact } from '../lib/validation';

const EMPTY = { name: '', email: '', subject: '', message: '' };

export default function Contact() {
  const form = useForm({ table: 'contact_messages', initialValues: EMPTY, validate: validateContact });
  const field = (name) => ({ name, value: form.values[name], error: form.errors[name], onChange: form.handleChange });
  return (
    <>
      <PageHeader title="Contact Us" intro="Send us a question about the program or your registration." />
      <Section>
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <form noValidate onSubmit={form.handleSubmit} className="card grid gap-5 self-start">
            <FormField label="Name" autoComplete="name" {...field('name')} />
            <FormField label="Email address" type="email" autoComplete="email" {...field('email')} />
            <FormField label="Subject" {...field('subject')} />
            <FormField label="Message" as="textarea" rows={5} maxLength={2000} {...field('message')} />
            <Honeypot value={form.trap} onChange={form.setTrap} />
            {form.status === 'error' && <Alert type="error">{form.message}</Alert>}
            {form.status === 'success' && <Alert type="success">Your message has been sent. Thank you.</Alert>}
            <button type="submit" className="btn btn-primary" disabled={form.status === 'loading'}>{form.status === 'loading' ? 'Sending…' : 'Send message'}</button>
          </form>
          <aside className="space-y-5">
            <div className="card">
              <h2 className="text-lg font-semibold">Email</h2>
              <p className="mt-1">
                <a href={`mailto:${SITE.email}`} className="break-all font-semibold text-navy-800 underline underline-offset-2 hover:text-brand-700">
                  {SITE.email}
                </a>
              </p>
            </div>
            <div className="card">
              <h2 className="text-lg font-semibold">Phone</h2>
              <p className="mt-1">
                <a href={`tel:${SITE.phone.replace(/\s+/g, '')}`} className="font-semibold text-navy-800 underline underline-offset-2 hover:text-brand-700">
                  {SITE.phone}
                </a>
              </p>
            </div>
            <div className="card">
              <h2 className="text-lg font-semibold">Location</h2>
              <p className="mt-1">{SITE.location}</p>
            </div>
            <div className="card"><h2 className="mb-3 text-lg font-semibold">Follow us</h2><Socials /></div>
          </aside>
        </div>
      </Section>
    </>
  );
}
