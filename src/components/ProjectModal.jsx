import React, { useEffect } from 'react';
import { X, ExternalLink, ArrowUpRight, Check } from 'lucide-react';
import ProjectMockup from './ProjectMockup.jsx';

function GitIcon({ className = "w-4 h-4" }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (project) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [project]);

  if (!project) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-8 bg-neutral-900/50 backdrop-blur-sm animate-fadeIn"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-4xl max-h-[92vh] bg-[#faf9f8] rounded-2xl sm:rounded-3xl border border-neutral-300 shadow-2xl overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 sm:p-8 border-b border-neutral-200 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono uppercase tracking-wider text-neutral-500">{project.period}</span>
              <span className="text-xs bg-neutral-200 text-neutral-700 px-2 py-0.5 rounded-full font-medium">
                {project.badge}
              </span>
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-neutral-900 mt-1">
              {project.title}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-neutral-200/60 hover:bg-neutral-300/80 flex items-center justify-center text-neutral-700 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scroll Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 font-sans">
          {/* Mockup Preview */}
          <div className="w-full">
            <ProjectMockup project={project} onOpen={() => {}} />
          </div>

          {/* Description */}
          <div>
            <h4 className="font-heading text-xl font-medium text-neutral-900 mb-2">Overview</h4>
            <p className="text-[15px] sm:text-base text-neutral-700 leading-relaxed">
              {project.summary}
            </p>
          </div>

          {/* Technical Metadata */}
          <div className="bg-neutral-100/70 border border-neutral-200/80 p-5 rounded-xl space-y-3">
            <h5 className="text-xs font-mono uppercase tracking-wider text-neutral-500">
              System Specifications
            </h5>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              {project.meta.map((item, idx) => (
                <div key={idx}>
                  <div className="text-neutral-500 text-xs">{item.label}</div>
                  <div className="text-neutral-900 font-medium mt-0.5">{item.value}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Key Metrics */}
          {project.stats && (
            <div className="grid grid-cols-3 gap-3">
              {Object.entries(project.stats).map(([k, s]) => (
                <div key={k} className="bg-white border border-neutral-200 p-3.5 rounded-xl text-center">
                  <div className="text-xs text-neutral-500">{s.label}</div>
                  <div className="text-base sm:text-lg font-bold text-neutral-900 mt-0.5">{s.value}</div>
                </div>
              ))}
            </div>
          )}

          {/* Action Links */}
          <div className="pt-4 border-t border-neutral-200 flex items-center justify-end gap-3">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-neutral-900 hover:bg-neutral-800 text-white text-sm font-medium transition-colors"
            >
              <GitIcon className="w-4 h-4" />
              <span>View Repository</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
