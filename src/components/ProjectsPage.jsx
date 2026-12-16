import React, { useEffect } from "react";
import { ArrowUpRight } from "lucide-react";
import ContactLine from "./ContactLine.jsx";
import Footer from "./Footer.jsx";
import { projects } from "../data/projects.js";

export default function ProjectsPage({ onBack }) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  return (
    <div className="min-h-screen bg-[#faf9f8] text-[#161616] flex flex-col font-sans selection:bg-neutral-900 selection:text-white animate-fadeIn">
      <main className="w-full mx-auto px-5 sm:px-8 md:px-12 lg:px-16 flex-1 flex flex-col pt-8 sm:pt-12">
        {/* Top Header Row: '← Back to Works' and name matching Contact size (text-lg sm:text-3xl font-bold) */}
        <div className="flex items-center justify-between pb-8 sm:pb-12 font-sans">
          <button
            onClick={onBack}
            className="group inline-flex items-center gap-2 font-bold text-neutral-950 text-lg sm:text-3xl tracking-tight hover:text-neutral-500 transition-colors cursor-pointer"
          >
            <span className="transform group-hover:-translate-x-1.5 transition-transform inline-block font-normal">
              ←
            </span>
            <span>Back to Works</span>
          </button>

          <span className="font-bold text-neutral-950 text-lg sm:text-3xl tracking-tight">
            Musfir Thahir
          </span>
        </div>

        {/* Section Label: All Projects */}
        <div className="pt-4 sm:pt-6">
          <span className="text-xl sm:text-3xl font-sans font-semibold text-neutral-950 tracking-tight">
            Projects
          </span>
          <div className="w-full border-t border-neutral-300/80 mt-3 sm:mt-5" />
        </div>

        {/* Main Big Statement: exact same style, font (Crimson Pro), size, leading and full width as Hero */}
        <div className="my-8 sm:my-14 w-full">
          <h1 className="page-heading">
            A curated archive of intelligent systems, enterprise architectures,
            RAG AI platforms, and high-performance digital tools.
          </h1>
        </div>

        {/* Big Summary Paragraph: full width and matching skills/project summary size */}
        <div className="w-full primary-copy text-neutral-700 leading-relaxed font-normal mb-12 sm:mb-20">
          <p>
            From transaction-backed inventory engines and AI textbook retrieval
            to offline financial ledgers and blood cell image review—each project is
            engineered with an emphasis on performance, data integrity, and
            clean UX.
          </p>
        </div>

        {/* 2-Column Image Grid matching uploaded reference image */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 md:gap-8 w-full mb-16 sm:mb-24">
          {projects.map((project) => (
            <a
              key={project.id}
              href={`#project-${project.id}`}
              className="group relative block aspect-[8/5] rounded-2xl sm:rounded-3xl overflow-hidden bg-[#e8e5df] border border-neutral-200/80 shadow-sm hover:shadow-xl transition-all duration-500 cursor-pointer"
            >
              {/* Project Image with Subtle Zoom on Hover */}
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover object-center group-hover:scale-[1.04] transition-transform duration-700 ease-out"
                loading="lazy"
              />

              {/* Subtle dark gradient scrim on hover to make arrow and label pop */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

              {/* Bottom Left Title Tag (visible on hover) */}
              <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 z-20 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 pointer-events-none">
                <div className="px-3.5 py-1.5 rounded-full bg-neutral-950/85 backdrop-blur-md text-white font-sans text-xs sm:text-sm font-semibold tracking-wide border border-white/10 shadow-lg">
                  {project.title}
                </div>
              </div>

              {/* Bottom Right Arrow Button (reveals on hover as requested) */}
              <div className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 z-20 w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-neutral-950 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-2xl backdrop-blur-md transform translate-y-2 group-hover:translate-y-0 group-hover:scale-105 active:scale-95 border border-white/10">
                <ArrowUpRight className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2.2]" />
              </div>
            </a>
          ))}
        </div>

        <Footer />
        <ContactLine className="mb-8 sm:mb-12" />
      </main>
    </div>
  );
}
