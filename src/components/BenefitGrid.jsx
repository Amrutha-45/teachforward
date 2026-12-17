import { BENEFITS } from '../data/content';
import Icon from './Icon';
import Reveal from './Reveal';

export default function BenefitGrid() {
  return (
    <div className="flex flex-wrap justify-center gap-5">
      {BENEFITS.map((b, i) => (
        <Reveal key={b.title} delay={i * 70} className="w-full sm:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.875rem)]">
          <article className="card card-hover h-full">
            <span className="inline-flex rounded-xl bg-brand-100 p-3 text-brand-700"><Icon name={b.icon} /></span>
            <h3 className="mt-4 text-xl font-semibold">{b.title}</h3>
            <p className="mt-2 text-navy-900/75">{b.text}</p>
          </article>
        </Reveal>
      ))}
    </div>
  );
}
