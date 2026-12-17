export default function Honeypot({ value, onChange }) {
  return (
    <div className="absolute -left-[9999px]" aria-hidden="true">
      <label>Leave this empty<input tabIndex={-1} autoComplete="off" value={value} onChange={(e) => onChange(e.target.value)} /></label>
    </div>
  );
}
