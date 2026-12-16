import React, { useEffect } from "react";
import { ArrowUpRight } from "lucide-react";
import ContactLine from "./ContactLine.jsx";
import HawkCaseStudy from "./HawkCaseStudy.jsx";
import StockSphereCaseStudy from "./StockSphereCaseStudy.jsx";
import AllcdsCaseStudy from "./AllcdsCaseStudy.jsx";
import AtqasCaseStudy from "./AtqasCaseStudy.jsx";
import Footer from "./Footer.jsx";

const caseStudies = { hawk: HawkCaseStudy, stocksphere: StockSphereCaseStudy, allcds: AllcdsCaseStudy, atqas: AtqasCaseStudy };

export default function ProjectDetailPage({ project, onBack }) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [project]);

  if (!project) return null;

  const CaseStudy = caseStudies[project.id];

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

        {/* Section Label */}
        <div className="pt-4 sm:pt-6">
          <div className="flex items-center justify-between">
            <span className="text-xl sm:text-3xl font-sans font-semibold text-neutral-950 tracking-tight">
              Case Study
            </span>
            <span className="text-sm sm:text-lg font-mono text-neutral-500 uppercase tracking-wider">
              {project.period}
            </span>
          </div>
          <div className="w-full border-t border-neutral-300/80 mt-3 sm:mt-5" />
        </div>

        {CaseStudy ? <CaseStudy project={project} /> : (
          <>
        {/* Main Big Statement: exact same style, font (Crimson Pro), size, leading and full width as Hero & About */}
        <div className="my-8 sm:my-14 w-full">
          <h1 className="page-heading">
            {project.title}: System Architecture &amp; Technical Specifications
          </h1>
        </div>

        {/* Document Metadata Badges */}
        <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-8 sm:mb-12 font-sans text-sm sm:text-base">
          <span className="px-3.5 py-1.5 rounded-full bg-neutral-200/80 text-neutral-900 font-medium">
            Document Version: 1.0.0
          </span>
          <span className="px-3.5 py-1.5 rounded-full bg-neutral-200/80 text-neutral-900 font-medium">
            {project.badge || "Enterprise Platform"}
          </span>
          <span className="px-3.5 py-1.5 rounded-full bg-neutral-200/80 text-neutral-900 font-medium">
            Technical Review &amp; Architecture
          </span>
          {project.buttonUrl && (
            <a
              href={project.buttonUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-auto inline-flex items-center gap-1.5 font-bold text-neutral-950 hover:text-neutral-500 transition-colors"
            >
              <span>{project.buttonLabel || (project.buttonType === "website" ? "Visit Website" : "View Repository")}</span>
              <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
            </a>
          )}
        </div>

        {/* Project Visual Banner (Full Width, No Mac border as requested) */}
        <div className="w-full aspect-[16/9] sm:aspect-[21/9] bg-[#f0ede6] rounded-2xl md:rounded-3xl border border-neutral-300/80 overflow-hidden shadow-sm relative group mb-12 sm:mb-16">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover object-center group-hover:scale-[1.015] transition-transform duration-500 ease-out"
          />
        </div>

          <div className="w-full">
            <section className="mb-14 sm:mb-20">
              <h2 className="section-heading mb-6 sm:mb-8">
                System Overview
              </h2>
              <div className="font-sans primary-copy text-neutral-700 leading-relaxed font-normal space-y-6 sm:space-y-8">
                <p>{project.summary}</p>
              </div>
            </section>

            {/* Metrics */}
            {project.stats && (
              <section className="mb-14 sm:mb-20 pt-10 sm:pt-14 border-t border-neutral-300/80">
                <h2 className="section-heading mb-6 sm:mb-8">
                  Performance &amp; Scale Metrics
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 my-6">
                  {Object.entries(project.stats).map(([k, s]) => (
                    <div
                      key={k}
                      className="p-6 sm:p-8 rounded-2xl bg-[#f0ede6] border border-neutral-300/80 flex flex-col justify-between"
                    >
                      <span className="text-sm sm:text-base font-sans text-neutral-600 font-medium">
                        {s.label}
                      </span>
                      <span className="font-heading text-3xl sm:text-4xl md:text-5xl font-medium text-neutral-950 mt-3">
                        {s.value}
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
          </>
        )}

        {/* Action Button: View Repository / Website */}
        {project.buttonUrl && (
          <div className="mt-6 sm:mt-10 mb-14 sm:mb-20">
            <a
              href={project.buttonUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-action"
            >
              <span>{project.buttonLabel || (project.buttonType === "website" ? "Visit Website" : "View Repository")}</span>
              <ArrowUpRight className="w-5 h-5 stroke-[2]" />
            </a>
          </div>
        )}

        <Footer />
        <ContactLine className="mb-8 sm:mb-12" />
      </main>
    </div>
  );
}
