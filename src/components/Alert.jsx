const STYLES = {
  success: 'border-green-600 bg-green-50 text-green-900',
  error: 'border-red-600 bg-red-50 text-red-900',
  info: 'border-brand-500 bg-brand-100 text-navy-900',
};

export default function Alert({ type = 'info', children }) {
  return <div role={type === 'error' ? 'alert' : 'status'} className={`rounded-xl border-l-4 p-4 ${STYLES[type]}`}>{children}</div>;
}
