import React, { useEffect } from 'react';
import { X, ExternalLink, Mail, Code, Terminal, BookOpen, Award, CheckCircle } from 'lucide-react';

export default function ReadMoreModal({ isOpen, onClose }) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-8 bg-neutral-900/40 backdrop-blur-sm animate-fadeIn">
      <div 
        className="relative w-full max-w-3xl max-h-[90vh] bg-[#faf9f8] rounded-2xl sm:rounded-3xl border border-neutral-300 shadow-2xl overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 sm:p-8 border-b border-neutral-200 flex items-center justify-between">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-neutral-500">About</span>
            <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-neutral-900 mt-0.5">
              Musfir Thahir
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

        {/* Content Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-8 font-sans text-neutral-800 text-[15px] sm:text-base leading-relaxed">
          {/* Bio intro */}
          <div>
            <p className="text-neutral-700 leading-relaxed font-normal">
              I am an AI-driven software engineer, freelancer, and BIT undergraduate at the{' '}
              <strong className="text-neutral-900 font-semibold">
                University of Colombo School of Computing (UCSC)
              </strong>
              . Passionate about building smart, practical systems that solve real problems based in Sri Lanka.
            </p>
            <p className="text-neutral-700 leading-relaxed font-normal mt-3">
              My engineering philosophy focuses on bridging advanced artificial intelligence—such as Retrieval-Augmented Generation (RAG), autonomous agentic workflows, and semantic vector indexing—with battle-tested, high-performance web systems and offline-first applications.
            </p>
          </div>

          {/* Education & Focus */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-neutral-100/80 border border-neutral-200 p-4 rounded-xl">
              <div className="flex items-center gap-2 text-neutral-900 font-semibold mb-1 text-sm">
                <BookOpen className="w-4 h-4 text-neutral-700" />
                <span>Education</span>
              </div>
              <div className="text-sm font-medium text-neutral-800">UCSC — Bachelor of Information Technology (BIT)</div>
              <div className="text-xs text-neutral-500 mt-1">Undergraduate • Computer Science & IT Specialization</div>
            </div>

            <div className="bg-neutral-100/80 border border-neutral-200 p-4 rounded-xl">
              <div className="flex items-center gap-2 text-neutral-900 font-semibold mb-1 text-sm">
                <Terminal className="w-4 h-4 text-neutral-700" />
                <span>Specialization</span>
              </div>
              <div className="text-sm font-medium text-neutral-800">AI-Driven Engineering & Distributed Systems</div>
              <div className="text-xs text-neutral-500 mt-1">RAG Architectures • Full-Stack Systems • Freelancing</div>
            </div>
          </div>

          {/* Core Technical Stack */}
          <div>
            <h4 className="font-heading text-lg font-semibold text-neutral-900 mb-3">
              Core Technical Repertoire
            </h4>
            <div className="flex flex-wrap gap-2 text-xs sm:text-sm font-mono">
              {[
                'Python', 'FastAPI', 'Django', 'PyTorch', 'LangChain', 
                'React', 'Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 
                'ChromaDB', 'Redis', 'Docker', 'Tailwind CSS', 'IndexedDB', 'Git'
              ].map((tech) => (
                <span 
                  key={tech} 
                  className="bg-neutral-200/60 text-neutral-800 px-3 py-1 rounded-full border border-neutral-300/40"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Freelancing & Collaborations */}
          <div>
            <h4 className="font-heading text-lg font-semibold text-neutral-900 mb-2">
              Freelance & Engineering Consulting
            </h4>
            <p className="text-neutral-700 leading-relaxed text-sm sm:text-base">
              I collaborate with ambitious startups, organizations, and clients globally to engineer bespoke software solutions: from designing enterprise supply-chain engines and customized RAG document assistants to resilient offline-first tools.
            </p>
          </div>

          {/* Quick Contact Links */}
          <div className="pt-4 border-t border-neutral-200 flex flex-wrap items-center justify-between gap-4">
            <div className="text-sm text-neutral-500">
              Open for freelance contracts, full-stack AI roles, and research collaborations.
            </div>
            <a
              href="mailto:mtamusfirofficial@gmail.com"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-neutral-900 hover:bg-neutral-800 text-white text-sm font-medium transition-colors"
            >
              <Mail className="w-4 h-4" />
              <span>Get in touch</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
