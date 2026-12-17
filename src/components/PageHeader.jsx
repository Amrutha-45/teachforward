export default function PageHeader({ title, intro }) {
  return (
    <header className="relative overflow-hidden bg-navy-800 text-white">
      <div className="absolute -right-24 -top-32 h-80 w-80 rounded-full border-[40px] border-brand-500/25" aria-hidden="true" />
      <div className="container-page fade-up relative py-16 sm:py-20">
        <h1 className="text-4xl font-bold sm:text-5xl">{title}</h1>
        <p className="mt-4 max-w-2xl text-lg text-navy-100">{intro}</p>
      </div>
      <div className="h-1.5 bg-brand-500" />
    </header>
  );
}
