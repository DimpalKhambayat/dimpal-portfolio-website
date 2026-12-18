import React from 'react';
import { GraduationCap, Compass, FileDown, Eye } from 'lucide-react';
import { EDUCATION_TIMELINE, STUDENT_PROFILE } from '../data/portfolioData';
import { downloadPlaceholderResumePdf } from '../utils/generateResumePdf';

interface AboutEducationSectionProps {
  onOpenResume: () => void;
}

export const AboutEducationSection: React.FC<AboutEducationSectionProps> = ({ onOpenResume }) => {
  return (
    <section id="about" className="py-20 sm:py-24 bg-[#F8F9FC] text-slate-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-20">
        {/* About Me & My Goals */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-sm font-semibold text-purple-700">About Me</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
              Curious about how technology works, excited by what creativity can build.
            </h2>
            <div className="space-y-4 text-base text-slate-600 leading-relaxed max-w-2xl">
              <p>
                Hello! I am Dimpal Khambayat, a First Year B.Tech Computer Engineering student at{' '}
                <span className="font-semibold text-slate-900">
                  Dr. D. Y. Patil College of Engineering and Innovation, Varale, Talegaon, Pune
                </span>
                . Starting my engineering journey has opened up a whole new world of logic, software
                design, and problem-solving.
              </p>
              <p>
                Alongside studying computer fundamentals like C programming and web development, I
                enjoy blending technical curiosity with creative media—designing mobile graphics,
                editing videos, exploring AI tools, and crafting thoughtful content for digital
                platforms.
              </p>
            </div>
          </div>

          {/* My Goals & Resume Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 sm:p-8 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-4">
              <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 text-white">
                <Compass className="w-5 h-5" />
              </div>
              <h3 className="font-display text-xl font-bold text-slate-900">My Goals</h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                My goal is to grow step by step into a versatile software developer who understands
                both strong engineering fundamentals and human-centered design. I want to keep
                learning new programming languages, build helpful real-world applications, and
                collaborate with peers on meaningful tech and creative projects.
              </p>
            </div>

            {/* My Resume Block */}
            <div
              id="resume"
              className="p-6 sm:p-7 rounded-2xl bg-gradient-to-br from-[#141029] via-[#1C143D] to-[#111836] text-white shadow-sm space-y-4"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-pink-300">My Resume</p>
                  <h3 className="font-display text-lg font-bold text-white mt-1">
                    Student Resume PDF
                  </h3>
                </div>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">
                Includes my academic profile, core skills, foundational projects, and verified
                certificates in a clean single-page PDF.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={downloadPlaceholderResumePdf}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white rounded-lg bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 hover:brightness-110 transition-all cursor-pointer whitespace-nowrap shrink-0"
                >
                  <FileDown className="w-4 h-4" />
                  Download Resume PDF
                </button>
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-slate-200 rounded-lg border border-white/20 hover:bg-white/10 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Eye className="w-4 h-4" />
                  Preview Resume
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Education Journey Timeline */}
        <div id="education" className="pt-12 border-t border-slate-200/80 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-blue-700">Education Journey</p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mt-1 [text-wrap:balance]">
                Academic Milestones & Foundation
              </h2>
            </div>
            <p className="text-sm text-slate-500">{STUDENT_PROFILE.college}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {EDUCATION_TIMELINE.map((item, idx) => (
              <article
                key={item.title}
                className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col justify-between gap-4 hover:border-purple-300 transition-colors duration-200"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tabular text-xs font-semibold text-purple-700">
                      0{idx + 1}. {item.period}
                    </span>
                    {item.isCurrent && (
                      <span className="text-xs font-semibold text-pink-600">Current</span>
                    )}
                  </div>
                  <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-slate-100 text-purple-700">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-slate-900">{item.title}</h3>
                  <p className="text-sm font-medium text-blue-700">{item.institution}</p>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
