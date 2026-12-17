import { SITE } from '../data/site';

// Renders the official TeachForward logo file unchanged, preserving original proportions.
export default function Logo({ className = 'h-16' }) {
  return (
    <img
      src="/assets/teachforward-logo.png"
      alt={`${SITE.name} – ${SITE.tagline}`}
      width="1672"
      height="941"
      className={`w-auto object-contain ${className}`}
    />
  );
}
