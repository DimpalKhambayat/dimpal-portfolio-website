import React, { useState, useEffect } from 'react';
import { Award, Maximize2, X, ChevronLeft, ChevronRight, CheckCircle2 } from 'lucide-react';
import { CERTIFICATES_LIST } from '../data/portfolioData';

export const CertificatesSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activeIndex === null) return;
      if (e.key === 'Escape') {
        setActiveIndex(null);
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % CERTIFICATES_LIST.length
        );
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + CERTIFICATES_LIST.length) % CERTIFICATES_LIST.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex]);

  const activeCert = activeIndex !== null ? CERTIFICATES_LIST[activeIndex] : null;

  return (
    <section
      id="certificates"
      className="py-20 sm:py-24 bg-white text-slate-900 border-t border-slate-200/70"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl space-y-3">
            <p className="text-sm font-semibold text-orange-600">Verified Course Completions</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
              My Certificates & Achievements
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Original skill-development certificates earned through Physics Wallah and N.S.D.C
              (Earne₹s). Click any certificate to inspect it in full resolution.
            </p>
          </div>
          <p className="text-sm font-medium text-slate-500 whitespace-nowrap">
            5 Original Certificates · Click to Enlarge
          </p>
        </div>

        {/* Certificate Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CERTIFICATES_LIST.map((cert, index) => (
            <button
              key={cert.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              className="group text-left rounded-2xl bg-[#F8F9FC] border border-slate-200 overflow-hidden shadow-sm hover:border-purple-400 hover:shadow-md transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-600 flex flex-col"
            >
              {/* Original Unmodified Certificate Preview */}
              <div className="relative aspect-[4/3] w-full bg-slate-100 overflow-hidden border-b border-slate-200">
                <img
                  src={cert.image}
                  alt={cert.imageAlt}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="w-full h-full object-contain bg-white p-1.5 group-hover:scale-[1.02] transition-transform duration-200"
                />
                <div className="absolute inset-0 bg-slate-950/0 group-hover:bg-slate-950/20 transition-colors flex items-center justify-center">
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-950/85 text-white text-xs font-semibold shadow-lg">
                    <Maximize2 className="w-3.5 h-3.5" />
                    View Full Size
                  </span>
                </div>
              </div>

              {/* Clean Unboxed Certificate Metadata */}
              <div className="p-5 space-y-2 flex-1 flex flex-col justify-between">
                <div className="space-y-1">
                  <h3 className="font-display text-lg font-bold text-slate-900 group-hover:text-purple-700 transition-colors">
                    {cert.title}
                  </h3>
                  <p className="text-xs font-medium text-slate-600">{cert.issuer}</p>
                </div>

                <div className="pt-2 flex items-center justify-between text-xs text-slate-500 font-mono-tabular">
                  <span>Issued {cert.date}</span>
                  <span>No: {cert.certificateNo}</span>
                </div>
              </div>
            </button>
          ))}

          {/* Genuine Achievements & College Milestones Card */}
          <div className="p-6 rounded-2xl bg-gradient-to-br from-[#120F28] via-[#1C143D] to-[#111C3B] text-white flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400 text-white">
                <Award className="w-5 h-5" />
              </div>
              <h3 className="font-display text-xl font-bold text-white">
                Key Academic & Learning Milestones
              </h3>
              <ul className="space-y-3 pt-1 text-sm text-slate-200">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-pink-400 mt-0.5 shrink-0" />
                  <span>
                    Admitted to First Year B.Tech Computer Engineering at Dr. D. Y. Patil College of
                    Engineering and Innovation, Pune.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" />
                  <span>
                    Completed 5 N.S.D.C & Physics Wallah Earne₹s creative and AI skill courses (Oct
                    2026).
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-orange-400 mt-0.5 shrink-0" />
                  <span>
                    Designed and built foundational student concepts: HERGUARD, GUI Application, and
                    Space Scratch Game.
                  </span>
                </li>
              </ul>
            </div>
            <p className="text-xs text-slate-400">
              All certificates shown here are original, unmodified credentials.
            </p>
          </div>
        </div>
      </div>

      {/* Fullscreen Certificate Lightbox Modal */}
      {activeCert && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="certificate-lightbox-title"
          className="fixed inset-0 z-50 bg-slate-950/92 backdrop-blur-sm flex flex-col justify-between p-4 sm:p-6"
          onClick={() => setActiveIndex(null)}
        >
          {/* Lightbox Top Bar */}
          <div
            className="max-w-5xl w-full mx-auto flex items-center justify-between gap-4 text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <h3 id="certificate-lightbox-title" className="font-display text-lg sm:text-xl font-bold">
                {activeCert.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 font-mono-tabular">
                {activeCert.recipient} · {activeCert.issuer} · {activeCert.date} · No:{' '}
                {activeCert.certificateNo}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close certificate preview"
              className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Center Image Stage */}
          <div
            className="relative max-w-4xl w-full mx-auto my-4 flex-1 flex items-center justify-center min-h-0"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() =>
                setActiveIndex(
                  (activeIndex - 1 + CERTIFICATES_LIST.length) % CERTIFICATES_LIST.length
                )
              }
              aria-label="Previous certificate"
              className="hidden sm:flex w-11 h-11 rounded-full bg-white/10 hover:bg-white/25 text-white items-center justify-center mr-3 cursor-pointer shrink-0"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <div className="max-h-[75vh] w-full flex items-center justify-center rounded-xl overflow-hidden bg-white p-2 shadow-2xl">
              <img
                src={activeCert.image}
                alt={activeCert.imageAlt}
                referrerPolicy="no-referrer"
                className="max-h-[72vh] w-auto max-w-full object-contain"
              />
            </div>

            <button
              type="button"
              onClick={() => setActiveIndex((activeIndex + 1) % CERTIFICATES_LIST.length)}
              aria-label="Next certificate"
              className="hidden sm:flex w-11 h-11 rounded-full bg-white/10 hover:bg-white/25 text-white items-center justify-center ml-3 cursor-pointer shrink-0"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Mobile Controls & Counter */}
          <div
            className="max-w-5xl w-full mx-auto flex items-center justify-center gap-4 text-xs text-slate-300"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() =>
                setActiveIndex(
                  (activeIndex - 1 + CERTIFICATES_LIST.length) % CERTIFICATES_LIST.length
                )
              }
              className="sm:hidden px-4 py-2 rounded-lg bg-white/10 text-white font-medium cursor-pointer"
            >
              Previous
            </button>
            <span className="font-mono-tabular">
              Certificate {activeIndex + 1} of {CERTIFICATES_LIST.length}
            </span>
            <button
              type="button"
              onClick={() => setActiveIndex((activeIndex + 1) % CERTIFICATES_LIST.length)}
              className="sm:hidden px-4 py-2 rounded-lg bg-white/10 text-white font-medium cursor-pointer"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
