// Label + input/select/textarea + error message, wired up for screen readers.
export default function FormField({ label, name, error, as: Tag = 'input', children, ...props }) {
  const errorId = `${name}-error`;
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block font-semibold">{label}</label>
      <Tag id={name} name={name} className="field" aria-invalid={Boolean(error)} aria-describedby={error ? errorId : undefined} required {...props}>
        {children}
      </Tag>
      {error && <p id={errorId} className="mt-1 text-sm font-semibold text-red-700">{error}</p>}
    </div>
  );
}
