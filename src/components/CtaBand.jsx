import { Link } from 'react-router-dom';
import { SITE } from '../data/site';

export default function CtaBand() {
  return (
    <section className="bg-brand-100">
      <div className="container-page flex flex-col items-start justify-between gap-6 py-14 md:flex-row md:items-center">
        <div>
          <h2 className="text-3xl font-bold text-navy-800">{SITE.motto}</h2>
          <p className="mt-2 text-lg">Choose a session and send us your registration.</p>
        </div>
        <Link to="/register" className="btn btn-navy">Register Now</Link>
      </div>
    </section>
  );
}
