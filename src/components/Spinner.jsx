export default function Spinner({ label = 'Loading' }) {
  return (
    <div role="status" className="flex items-center justify-center gap-3 p-10">
      <span className="h-6 w-6 animate-spin rounded-full border-4 border-navy-200 border-t-brand-500" />
      <span>{label}…</span>
    </div>
  );
}
