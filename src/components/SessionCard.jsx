import { Link } from 'react-router-dom';

export default function SessionCard({ session, detailed = false }) {
  return (
    <article className="card card-hover flex h-full flex-col border-t-4 border-t-brand-500">
      <p className="text-sm font-semibold text-brand-700">Sample session · {session.level}</p>
      <h3 className="mt-2 text-xl font-semibold">{session.title}</h3>
      <p className="mt-2 text-navy-900/75">{session.summary}</p>
      <ul className="mt-4 list-disc space-y-1 pl-5 marker:text-brand-500">
        {session.topics.map((t) => <li key={t}>{t}</li>)}
      </ul>
      {detailed && (
        <dl className="mt-5 grid grid-cols-2 gap-3 rounded-xl bg-navy-50 p-4 text-sm">
          {[['Date', session.date], ['Time', session.time], ['Duration', session.duration], ['Format', session.mode]].map(([k, v]) => (
            <div key={k}><dt className="font-bold">{k}</dt><dd>{v}</dd></div>
          ))}
        </dl>
      )}
      <div className="mt-auto pt-5">
        <Link to={`/register?session=${session.id}`} className="btn btn-outline w-full">Register for this session</Link>
      </div>
    </article>
  );
}
