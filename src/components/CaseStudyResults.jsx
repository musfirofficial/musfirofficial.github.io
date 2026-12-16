export function CaseStudyResult({ value, children }) {
  return (
    <div className="grid gap-3 border-t border-neutral-300 pt-6 text-neutral-950 lg:grid-cols-[auto_minmax(0,48ch)] lg:items-center lg:gap-12">
      <p className="font-heading text-6xl leading-none tracking-tight sm:text-7xl">{value}</p>
      <p className="text-lg leading-relaxed sm:text-xl lg:text-2xl">{children}</p>
    </div>
  );
}

export function DesignDecisions({ entries }) {
  return (
    <dl className="divide-y divide-neutral-300 border-y border-neutral-300">
      {entries.map(([decision, reason]) => (
        <div key={decision} className="grid gap-2 py-5 sm:grid-cols-[1fr_2fr] sm:gap-6">
          <dt className="font-semibold text-neutral-900">{decision}</dt>
          <dd>{reason}</dd>
        </div>
      ))}
    </dl>
  );
}
