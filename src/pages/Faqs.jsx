import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import Section from '../components/Section';
import { FAQS } from '../data/content';

export default function Faqs() {
  return (
    <>
      <PageHeader title="Frequently Asked Questions" intro="Registration, sessions, eligibility, certificates and training format." />
      <Section>
        <div className="mx-auto max-w-3xl space-y-3">
          {FAQS.map((f) => (
            <details key={f.q} className="card group p-0">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 text-lg font-semibold">
                {f.q}<span className="text-2xl text-brand-700 transition group-open:rotate-45" aria-hidden="true">+</span>
              </summary>
              <p className="px-5 pb-5">{f.a}</p>
            </details>
          ))}
          <p className="pt-6 text-center">Still have a question? <Link to="/contact" className="font-semibold text-brand-700 underline">Contact us</Link>.</p>
        </div>
      </Section>
    </>
  );
}
