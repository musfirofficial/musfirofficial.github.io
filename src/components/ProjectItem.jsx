import { ArrowUpRight } from "lucide-react";

export default function ProjectItem({ project, onSelectProject }) {
  return (
    <article id={`project-${project.id}`} className="min-w-0 scroll-mt-16">
      <div className="group relative">
        <div className="aspect-[8/5] overflow-hidden rounded-md bg-neutral-200">
          <img data-appear="project" src={project.image} alt="" loading="lazy" className="size-full object-cover" />
        </div>
        <h3 className="mt-4 font-sans text-base sm:text-lg text-neutral-600">{project.title}</h3>
        <p className="mt-1 w-full primary-copy leading-snug tracking-tight">{project.workSummary || project.summary}</p>
          <button
            type="button"
            onClick={() => onSelectProject(project)}
            aria-label={`Read case study for ${project.title}`}
            className="mt-2 min-h-11 primary-copy cursor-pointer text-left text-neutral-600 hover:text-neutral-950 after:absolute after:inset-0 after:rounded-md focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-4"
          >
            Read more <span aria-hidden="true">→</span>
          </button>
        <span aria-hidden="true" className="pointer-events-none absolute right-3 top-3 grid size-10 place-items-center rounded-full bg-white text-neutral-900 opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100 motion-reduce:transition-none">
          <ArrowUpRight className="size-5" />
        </span>
      </div>
    </article>
  );
}
