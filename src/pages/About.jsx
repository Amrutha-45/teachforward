import CtaBand from '../components/CtaBand';
import PageHeader from '../components/PageHeader';
import Section from '../components/Section';
import { SITE } from '../data/site';

export default function About() {
  return (
    <>
      <PageHeader title="About Us" intro={SITE.fullName} />
      <Section>
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold text-navy-800">About TeachForward</h2>
            <p className="mt-4 text-lg">TeachForward is a place for teachers and educators to explore technology-related training, learn about the program and register to attend. Its aim is practical learning that carries into the classroom.</p>
          </div>
          <div>
            <h2 className="text-3xl font-bold text-navy-800">About {SITE.community}</h2>
            <p className="mt-4 text-lg">{SITE.community} is the community behind TeachForward.</p>
            <p className="mt-4 rounded-xl border border-dashed border-navy-200 p-4">[Add the history, purpose and activities of {SITE.community} here.]</p>
          </div>
        </div>
      </Section>
      <Section tinted title="Mission and vision">
        <p className="-mt-5 mb-6 text-sm">Draft wording, pending approval by {SITE.community}.</p>
        <div className="grid gap-5 md:grid-cols-2">
          <div className="card border-t-4 border-t-brand-500"><h3 className="text-2xl font-semibold">Our mission</h3><p className="mt-3 text-lg">To help educators build practical technology skills through approachable, hands-on and collaborative training.</p></div>
          <div className="card border-t-4 border-t-navy-800"><h3 className="text-2xl font-semibold">Our vision</h3><p className="mt-3 text-lg">Classrooms led by confident educators who use technology thoughtfully to improve learning.</p></div>
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
