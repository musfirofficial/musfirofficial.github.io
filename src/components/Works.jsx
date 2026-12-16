import React from "react";
import ProjectItem from "./ProjectItem.jsx";
import { projects } from "../data/projects.js";

export default function Works({ onSelectProject, onSeeAll }) {
  return (
    <section id="works" aria-labelledby="works-heading" className="w-full scroll-mt-16">
      <h2 id="works-heading" className="section-heading mb-6 sm:mb-8">
        Selected work
      </h2>

      <div className="grid gap-x-8 gap-y-10 md:grid-cols-2 lg:gap-x-10 lg:gap-y-14">
        {projects.map((project) => (
          <ProjectItem
            key={project.id}
            project={project}
            onSelectProject={onSelectProject}
          />
        ))}
      </div>

      <div className="mt-10 flex justify-end border-t border-neutral-300/80 pt-4 sm:pt-6">
        <button
          type="button"
          onClick={onSeeAll}
          className="inline-flex min-h-11 items-center gap-2 font-semibold text-neutral-950 hover:text-neutral-600 primary-copy cursor-pointer"
        >
          View all projects <span aria-hidden="true">→</span>
        </button>
      </div>
    </section>
  );
}
