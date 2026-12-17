export default function Section({ title, intro, children, tinted = false }) {
  return (
    <section className={`py-16 sm:py-20 ${tinted ? 'bg-navy-50' : ''}`}>
      <div className="container-page">
        {title && <h2 className="text-3xl font-bold text-navy-800 sm:text-4xl">{title}</h2>}
        {intro && <p className="mt-3 max-w-2xl text-lg text-navy-900/75">{intro}</p>}
        <div className={title ? 'mt-10' : ''}>{children}</div>
      </div>
    </section>
  );
}
