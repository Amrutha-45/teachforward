import CtaBand from '../components/CtaBand';
import Icon from '../components/Icon';
import PageHeader from '../components/PageHeader';
import Section from '../components/Section';
import { TRAINERS } from '../data/content';

export default function Trainers() {
  return (
    <>
      <PageHeader title="Speakers and Trainers" intro="Trainer profiles will be published once they are confirmed." />
      <Section>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TRAINERS.map((t) => (
            <article key={t.id} className="card card-hover overflow-hidden p-0">
              {t.photo
                ? <img src={t.photo} alt={t.name} className="aspect-square w-full object-cover" />
                : <div className="grid aspect-square place-items-center bg-navy-50 text-navy-600"><div className="text-center"><Icon name="people" className="mx-auto h-16 w-16" /><p className="mt-2 text-sm">Photo placeholder</p></div></div>}
              <div className="p-5">
                <h2 className="text-xl font-semibold">{t.name}</h2>
                <p className="font-semibold text-brand-700">{t.area}</p>
                <p className="mt-3 text-sm">{t.qualification}</p>
                <p className="text-sm">{t.experience}</p>
              </div>
            </article>
          ))}
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
