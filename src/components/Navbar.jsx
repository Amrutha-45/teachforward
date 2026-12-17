import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { NAV_LINKS } from '../data/site';
import Icon from './Icon';
import Logo from './Logo';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const linkClass = ({ isActive }) =>
    `block border-b-2 py-2 font-semibold transition ${isActive ? 'border-brand-500 text-navy-800' : 'border-transparent text-navy-800/75 hover:text-navy-800'}`;

  return (
    <header className="sticky top-0 z-40 border-b border-navy-100 bg-white">
      <nav className="container-page flex h-20 items-center justify-between gap-4 xl:h-24" aria-label="Main">
        <Link to="/" className="shrink-0"><Logo className="h-16 xl:h-20" /></Link>
        <ul className="ml-auto hidden items-center gap-5 xl:flex">
          {NAV_LINKS.map((l) => <li key={l.to}><NavLink to={l.to} end className={linkClass}>{l.label}</NavLink></li>)}
          <li><Link to="/register" className="btn btn-primary">Register Now</Link></li>
        </ul>
        <button type="button" className="rounded-lg p-2 text-navy-800 xl:hidden" onClick={() => setOpen(!open)}
          aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'}>
          <Icon name={open ? 'close' : 'menu'} className="h-7 w-7" />
        </button>
      </nav>
      {open && (
        <ul id="mobile-menu" className="container-page fade-up max-h-[calc(100dvh-5rem)] space-y-1 overflow-y-auto border-t border-navy-100 py-4 xl:hidden">
          {NAV_LINKS.map((l) => <li key={l.to}><NavLink to={l.to} end className={linkClass} onClick={() => setOpen(false)}>{l.label}</NavLink></li>)}
          <li><Link to="/register" className="btn btn-primary mt-3 w-full" onClick={() => setOpen(false)}>Register Now</Link></li>
        </ul>
      )}
    </header>
  );
}
