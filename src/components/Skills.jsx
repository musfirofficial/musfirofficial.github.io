import React from "react";
import { skillCategories } from "../data/skills.js";

export default function Skills() {
  return (
    <section id="skills" className="w-full scroll-mt-16">
      <div className="border-t border-neutral-300/80 divide-y divide-neutral-300/80 font-sans">
        {skillCategories.map((item, idx) => (
          <div
            key={idx}
            className="py-5 sm:py-7 lg:py-8 flex flex-col sm:grid sm:grid-cols-12 gap-1.5 sm:gap-8 items-start sm:items-baseline primary-copy leading-relaxed"
          >
            {/* Left Column: Category */}
            <div className="sm:col-span-5 font-normal text-neutral-900 tracking-tight">
              {item.category}
            </div>

            {/* Right Column: Skills */}
            <div className="sm:col-span-7 font-normal text-neutral-600 sm:text-neutral-700">
              {item.skills}
            </div>
          </div>
        ))}
      </div>
      {/* Bottom border to complete table */}
      <div className="border-b border-neutral-300/80" />
    </section>
  );
}
