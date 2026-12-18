import React, { useState, useEffect } from 'react';
import { ArrowUpRight, Layers, X, CheckCircle2 } from 'lucide-react';
import { PROJECTS_LIST, ProjectItem } from '../data/portfolioData';

export const ProjectsSection: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    if (selectedProject) {
      window.addEventListener('keydown', onKeyDown);
    }
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  return (
    <section id="projects" className="py-20 sm:py-24 bg-[#F8F9FC] text-slate-900 border-t border-slate-200/70">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl space-y-3">
            <p className="text-sm font-semibold text-purple-700">Projects & Concepts</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
              Foundational Ideas & Student Builds
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Early projects exploring mobile safety design, desktop graphical interfaces, and
              interactive game logic.
            </p>
          </div>
          <p className="text-sm text-slate-500 whitespace-nowrap">3 Featured Projects</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {PROJECTS_LIST.map((project) => (
            <article
              key={project.id}
              className="group rounded-2xl bg-white border border-slate-200 shadow-sm overflow-hidden flex flex-col justify-between hover:border-purple-300 transition-all duration-200"
            >
              <div>
                {/* Project Visual with CSS fallback gradient */}
                <div
                  className={`relative aspect-[4/3] overflow-hidden bg-gradient-to-br ${project.accentGradient}`}
                >
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                {/* Project Body */}
                <div className="p-6 space-y-3">
                  <p className="text-xs font-medium text-purple-700">{project.category}</p>
                  <h3 className="font-display text-xl font-bold text-slate-900 leading-snug">
                    {project.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{project.summary}</p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                <span className="text-xs text-slate-500 truncate">
                  {project.focusAreas.join(' · ')}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white rounded-lg bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 hover:brightness-110 transition-all cursor-pointer whitespace-nowrap shrink-0"
                >
                  Overview
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Interactive Project Details Modal (No invented URLs) */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative w-full max-w-2xl rounded-2xl bg-white text-slate-900 overflow-hidden shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className={`relative aspect-[16/9] bg-gradient-to-br ${selectedProject.accentGradient}`}>
              <img
                src={selectedProject.image}
                alt={selectedProject.imageAlt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute top-3 right-3 w-10 h-10 rounded-full bg-slate-950/80 text-white hover:bg-slate-950 flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-5">
              <div className="space-y-1.5">
                <p className="text-xs font-semibold text-purple-700">{selectedProject.subtitle}</p>
                <h3 id="project-modal-title" className="font-display text-2xl font-bold text-slate-900">
                  {selectedProject.title}
                </h3>
              </div>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {selectedProject.summary}
              </p>

              <div className="space-y-2.5">
                <p className="text-xs font-semibold text-slate-900 flex items-center gap-2">
                  <Layers className="w-4 h-4 text-pink-600" />
                  Key Concepts & Highlights
                </p>
                <ul className="space-y-2">
                  {selectedProject.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-purple-600 mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-slate-500">
                  Focus: {selectedProject.focusAreas.join(' · ')}
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="px-5 py-2.5 text-xs font-semibold text-white rounded-lg bg-slate-900 hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  Close Overview
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
