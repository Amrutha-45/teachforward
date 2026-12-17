const PATHS = {
  chip: 'M7 7h10v10H7zM10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4',
  lesson: 'M12 6c-2-1.500-5-2-8-1v13c3-1 6-.5 8 1 2-1.500 5-2 8-1V5c-3-1-6-.5-8 1zM12 6v13',
  screen: 'M3 5h18v11H3zM9 20h6M12 16v4',
  growth: 'M4 19h16M5 15l5-5 3 3 6-7M14 6h5v5',
  people: 'M9 11a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7zM3 20c0-3.500 2.500-6 6-6s6 2.500 6 6M16 5a3 3 0 0 1 0 6M18 14c2 .8 3 2.800 3 6',
  menu: 'M4 7h16M4 12h16M4 17h16',
  close: 'M6 6l12 12M18 6L6 18',
  check: 'M5 13l4 4L19 7',
};

export default function Icon({ name, className = 'h-6 w-6' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={PATHS[name]} />
    </svg>
  );
}
