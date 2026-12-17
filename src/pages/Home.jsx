import { Link } from 'react-router-dom';
import BenefitGrid from '../components/BenefitGrid';
import CtaBand from '../components/CtaBand';
import HeroArt from '../components/HeroArt';
import Reveal from '../components/Reveal';
import Section from '../components/Section';
import SessionCard from '../components/SessionCard';
import { SESSIONS } from '../data/content';
import { SITE } from '../data/site';

export default function Home() {
  return (
    <>
      <section className="overflow-hidden">
        <div className="container-page grid items-center gap-10 py-14 lg:grid-cols-2 lg:py-20">
          <div className="fade-up">
            <p className="font-semibold text-brand-700">An initiative by {SITE.community}</p>
            <h1 className="mt-3 text-4xl font-bold leading-tight text-navy-800 sm:text-5xl">
              Empowering Educators. <span className="text-brand-500">Transforming Education.</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg text-navy-900/75">Technology training for teachers: explore the sessions, see how the program works and register to attend.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/program" className="btn btn-outline">Explore Program</Link>
              <Link to="/register" className="btn btn-primary">Register Now</Link>
            </div>
          </div>
          <HeroArt />
        </div>
      </section>

      <Section tinted title="What is TeachForward?" intro="TeachForward is an educator development initiative that helps teachers use technology with confidence and purpose.">
        <div className="grid gap-5 md:grid-cols-3">
          {[['Learn', 'Get to know useful tools and how they support good teaching.'],
            ['Build', 'Practise by creating material for your own classroom.'],
            ['Innovate and grow', 'Try new ideas, reflect on them and share them with peers.']].map(([t, d], i) => (
            <Reveal key={t} delay={i * 80}><div className="card h-full"><h3 className="text-2xl font-semibold text-navy-800">{t}</h3><p className="mt-2">{d}</p></div></Reveal>
          ))}
        </div>
        <Link to="/about" className="btn btn-navy mt-8">About the initiative</Link>
      </Section>

      <Section title="Featured training topics" intro="These are sample topics. The confirmed plan and dates are to be announced.">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SESSIONS.map((s, i) => <Reveal key={s.id} delay={i * 70}><SessionCard session={s} /></Reveal>)}
        </div>
      </Section>

      <Section tinted title="Why join"><BenefitGrid /></Section>
      <CtaBand />
    </>
  );
}
