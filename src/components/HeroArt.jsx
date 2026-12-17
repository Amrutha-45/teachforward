// Original decorative illustration: a teacher's screen with lesson cards.
export default function HeroArt() {
  return (
    <svg viewBox="0 0 480 400" className="w-full" role="img" aria-label="Illustration of a digital classroom screen with learning cards">
      <circle cx="255" cy="200" r="180" fill="var(--color-navy-50)" />
      <rect x="70" y="90" width="330" height="215" rx="18" fill="var(--color-navy-800)" />
      <rect x="86" y="106" width="298" height="183" rx="8" fill="#fff" />
      <rect x="106" y="128" width="130" height="14" rx="7" fill="var(--color-navy-800)" />
      <rect x="106" y="154" width="96" height="9" rx="4.500" fill="var(--color-navy-200)" />
      <rect x="106" y="172" width="112" height="9" rx="4.500" fill="var(--color-navy-200)" />
      {[[106, 44], [146, 70], [186, 56], [226, 92]].map(([x, h]) => <rect key={x} x={x} y={268 - h} width="28" height={h} rx="5" fill="var(--color-brand-400)" />)}
      <circle cx="325" cy="180" r="38" fill="var(--color-brand-100)" />
      <path d="M325 152l8.5 17.5 19.5 2.8-14 13.7 3.3 19.3L325 196l-17.3 9.3 3.3-19.3-14-13.7 19.5-2.8z" fill="var(--color-brand-500)" />
      <path d="M45 305h380l-22 26H67z" fill="var(--color-navy-600)" />
      <g><rect x="322" y="40" width="130" height="70" rx="14" fill="#fff" stroke="var(--color-navy-200)" /><circle cx="353" cy="75" r="16" fill="var(--color-brand-500)" /><path d="M345 75l6 6 11-12" fill="none" stroke="#fff" strokeWidth="4" /><rect x="378" y="64" width="56" height="8" rx="4" fill="var(--color-navy-800)" /><rect x="378" y="80" width="40" height="8" rx="4" fill="var(--color-navy-200)" /></g>
      <g><rect x="24" y="235" width="120" height="66" rx="14" fill="#fff" stroke="var(--color-navy-200)" />{[55, 84, 113].map((x, i) => <circle key={x} cx={x} cy="268" r="17" fill={i === 1 ? 'var(--color-brand-400)' : 'var(--color-navy-800)'} />)}</g>
    </svg>
  );
}
