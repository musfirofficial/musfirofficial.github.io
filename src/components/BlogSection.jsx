const posts = [
  { title: "What happens between a textbook question and a cited answer?", date: "2026-11-24" },
  { title: "Designing an inventory system around the warehouse floor", date: "2026-10-08" },
  { title: "Keeping a personal finance app useful offline", date: "2026-09-17" },
  { title: "When a database index earns its keep", date: "2026-08-02" },
  { title: "The bugs that only show up on a small screen", date: "2026-06-29" },
];

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

export default function BlogSection() {
  return (
    <section id="blog" aria-labelledby="blog-heading" className="w-full scroll-mt-16">
      <h2 id="blog-heading" className="section-heading mb-8 sm:mb-12">Blog</h2>
      <ul className="columns-1 gap-x-10 sm:columns-2 lg:columns-3 lg:gap-x-14">
        {posts.map(({ title, date }) => (
          <li data-appear="text" key={title} className="break-inside-avoid pb-8 sm:pb-12 lg:pb-16">
            <h3 className="font-sans text-[clamp(1.625rem,2.6vw,2.75rem)] font-bold leading-[1.08] tracking-tight">
              {title}
            </h3>
            <time dateTime={date} className="mt-3 block text-sm text-neutral-600">
              {dateFormat.format(new Date(date))}
            </time>
          </li>
        ))}
      </ul>
    </section>
  );
}
