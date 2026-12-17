import { SITE } from '../data/site';

// A platform without a URL is shown as plain text, never as a dead link.
export default function Socials() {
  return (
    <ul className="flex flex-wrap gap-2">
      {SITE.socials.map(({ name, url }) => (
        <li key={name}>
          {url
            ? <a href={url} target="_blank" rel="noreferrer" className="block rounded-full border border-current px-3 py-1 text-sm">{name}</a>
            : <span className="block rounded-full border border-dashed border-current px-3 py-1 text-sm opacity-75">{name}: coming soon</span>}
        </li>
      ))}
    </ul>
  );
}
