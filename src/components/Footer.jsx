import { Link } from 'react-router-dom';
import { NAV_LINKS, SITE } from '../data/site';
import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="bg-navy-900 text-navy-100">
      <div className="container-page grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Link to="/" className="inline-block rounded-2xl bg-white p-3"><Logo className="h-24" /></Link>
          <p className="mt-4">An initiative by {SITE.community}.</p>
          <p className="mt-1 font-semibold text-brand-300">{SITE.motto}</p>
        </div>
        <nav aria-label="Footer">
          <h2 className="mb-3 text-lg font-semibold text-white">Explore</h2>
          <ul className="grid grid-cols-2 gap-2">
            {NAV_LINKS.map((l) => <li key={l.to}><Link to={l.to} className="hover:text-brand-300">{l.label}</Link></li>)}
            <li><Link to="/register" className="hover:text-brand-300">Register</Link></li>
          </ul>
        </nav>
        <div>
          <h2 className="mb-3 text-lg font-semibold text-white">Contact</h2>
          <div className="space-y-2">
            <p>
              <a href={`mailto:${SITE.email}`} className="break-all underline-offset-2 hover:text-brand-300 hover:underline">
                {SITE.email}
              </a>
            </p>
            <p>
              <a href={`tel:${SITE.phone.replace(/\s+/g, '')}`} className="underline-offset-2 hover:text-brand-300 hover:underline">
                {SITE.phone}
              </a>
            </p>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-page flex flex-wrap justify-between gap-2 py-4 text-sm">
          <p>© {new Date().getFullYear()} {SITE.name}, {SITE.community}.</p>
          <Link to="/admin" className="hover:text-brand-300">Admin</Link>
        </div>
      </div>
    </footer>
  );
}
