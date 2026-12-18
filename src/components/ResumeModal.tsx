import React, { useEffect } from 'react';
import { X, FileDown, Printer } from 'lucide-react';
import {
  STUDENT_PROFILE,
  SKILLS_LIST,
  PROJECTS_LIST,
  CERTIFICATES_LIST,
} from '../data/portfolioData';
import { downloadPlaceholderResumePdf } from '../utils/generateResumePdf';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', onKeyDown);
    }
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl rounded-2xl bg-white text-slate-900 shadow-2xl border border-slate-200 max-h-[90vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between gap-4 shrink-0">
          <div>
            <h3 id="resume-modal-title" className="font-display text-lg font-bold">
              Student Resume
            </h3>
            <p className="text-xs text-slate-300">
              First Year B.Tech Computer Engineering · Academic & Creative Summary
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={downloadPlaceholderResumePdf}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white rounded-lg bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 hover:brightness-110 cursor-pointer whitespace-nowrap"
            >
              <FileDown className="w-4 h-4" />
              Download PDF
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-200 rounded-lg border border-white/20 hover:bg-white/10 cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              Print
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Resume Document Body */}
        <div className="p-6 sm:p-10 overflow-y-auto space-y-6 bg-[#FAFAFC]">
          <div className="p-6 sm:p-8 rounded-xl bg-white border border-slate-200 shadow-sm space-y-6">
            <div className="border-b border-slate-200 pb-5 space-y-1.5">
              <h4 className="font-display text-2xl font-bold text-slate-900">
                {STUDENT_PROFILE.name}
              </h4>
              <p className="text-sm font-medium text-purple-700">{STUDENT_PROFILE.roleLine}</p>
              <p className="text-xs text-slate-600">
                {STUDENT_PROFILE.email} · LinkedIn: /in/dimpal-khambayat-590531432 · GitHub:{' '}
                {STUDENT_PROFILE.githubHandle} · Instagram: {STUDENT_PROFILE.instagramHandle}
              </p>
            </div>

            <div className="space-y-1.5">
              <h5 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Education
              </h5>
              <p className="text-sm font-bold text-slate-900">{STUDENT_PROFILE.degree}</p>
              <p className="text-sm text-slate-600">{STUDENT_PROFILE.college}</p>
            </div>

            <div className="space-y-2">
              <h5 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Skills & Learning Areas
              </h5>
              <p className="text-sm text-slate-700 leading-relaxed">
                {SKILLS_LIST.map((s) => s.title).join(' · ')} · HTML · CSS · JavaScript
              </p>
            </div>

            <div className="space-y-2">
              <h5 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Projects & Concepts
              </h5>
              <ul className="space-y-1.5 text-sm text-slate-700">
                {PROJECTS_LIST.map((p) => (
                  <li key={p.id}>
                    <span className="font-semibold text-slate-900">{p.title}:</span> {p.summary}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2">
              <h5 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Certificates (Physics Wallah × N.S.D.C — 01 Oct 2026)
              </h5>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-sm text-slate-700">
                {CERTIFICATES_LIST.map((c) => (
                  <li key={c.id} className="font-mono-tabular text-xs sm:text-sm">
                    {c.title} (No: {c.certificateNo})
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
