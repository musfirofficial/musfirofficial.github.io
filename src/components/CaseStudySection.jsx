export default function Section({ title, children }) {
  return (
    <section className="w-full">
      <h2 className="section-heading mb-5 text-balance sm:mb-7">{title}</h2>
      <div className="primary-copy space-y-6 leading-relaxed text-neutral-700">{children}</div>
    </section>
  );
}
