import CtaBand from '../components/CtaBand';
import PageHeader from '../components/PageHeader';
import Section from '../components/Section';
import SessionCard from '../components/SessionCard';
import { METHODS, SESSIONS } from '../data/content';

export default function ProgramStructure() {
  return (
    <>
      <PageHeader title="Program Structure" intro="Sessions, topics, schedule and learning methods." />
      <Section title="Sessions and topics" intro="Sample sessions for illustration. Confirmed details will replace them.">
        <div className="grid gap-5 md:grid-cols-2">{SESSIONS.map((s) => <SessionCard key={s.id} session={s} detailed />)}</div>
      </Section>
      <Section tinted title="Schedule">
        <div className="overflow-x-auto rounded-2xl border border-navy-100 bg-white" tabIndex={0} role="region" aria-label="Session schedule">
          <table className="w-full min-w-[36rem] text-left">
            <thead className="bg-navy-800 text-white"><tr>{['Order', 'Session', 'Date', 'Time', 'Format'].map((h) => <th key={h} className="p-4">{h}</th>)}</tr></thead>
            <tbody>{SESSIONS.map((s, i) => <tr key={s.id} className="border-t border-navy-100"><td className="p-4">{i + 1}</td><td className="p-4 font-semibold">{s.title}</td><td className="p-4">{s.date}</td><td className="p-4">{s.time}</td><td className="p-4">{s.mode}</td></tr>)}</tbody>
          </table>
        </div>
      </Section>
      <Section title="Learning methods" intro="Proposed approach for the sessions.">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{METHODS.map((m) => <div key={m.title} className="card card-hover"><h3 className="text-xl font-semibold">{m.title}</h3><p className="mt-2">{m.text}</p></div>)}</div>
      </Section>
      <CtaBand />
    </>
  );
}
