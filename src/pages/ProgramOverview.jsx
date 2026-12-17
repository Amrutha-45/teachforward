import { Link } from 'react-router-dom';
import CtaBand from '../components/CtaBand';
import PageHeader from '../components/PageHeader';
import Section from '../components/Section';

const OBJECTIVES = ['Build confidence with everyday classroom technology', 'Connect digital tools to clear learning goals', 'Encourage safe and responsible technology use', 'Create space for educators to learn from each other'];
const AUDIENCE = [['School teachers', 'Across subjects and grade levels.'], ['College and university educators', 'Faculty and teaching staff.'], ['Trainers and academic coordinators', 'People who support other teachers.']];
const AREAS = [['Classroom tools', 'Organising lessons, materials and communication.'], ['AI in education', 'Planning support with careful checking and privacy.'], ['Engaging content', 'Presentations, activities and collaboration.'], ['Assessment', 'Quick checks, rubrics and useful feedback.']];

export default function ProgramOverview() {
  return (
    <>
      <PageHeader title="Program Overview" intro="What the program sets out to do, who it is for and what the training covers." />
      <Section title="Program objectives">
        <ol className="grid gap-4 md:grid-cols-2">
          {OBJECTIVES.map((o, i) => <li key={o} className="card flex items-center gap-4"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-navy-800 font-bold text-white">{i + 1}</span><span className="text-lg">{o}</span></li>)}
        </ol>
      </Section>
      <Section tinted title="Who it is for" intro="Final eligibility criteria are to be announced.">
        <div className="grid gap-5 md:grid-cols-3">{AUDIENCE.map(([t, d]) => <div key={t} className="card"><h3 className="text-xl font-semibold">{t}</h3><p className="mt-2">{d}</p></div>)}</div>
      </Section>
      <Section title="Technology training overview" intro="Proposed focus areas, shown as sample content.">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{AREAS.map(([t, d]) => <div key={t} className="card card-hover"><h3 className="text-xl font-semibold">{t}</h3><p className="mt-2">{d}</p></div>)}</div>
        <Link to="/structure" className="btn btn-navy mt-8">See sessions and schedule</Link>
      </Section>
      <CtaBand />
    </>
  );
}
