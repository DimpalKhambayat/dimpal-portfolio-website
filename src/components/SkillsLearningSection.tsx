import React from 'react';
import {
  Palette,
  Video,
  Bot,
  Share2,
  Terminal,
  Globe,
  BookOpen,
  Code2,
} from 'lucide-react';
import {
  SKILLS_LIST,
  CURRENTLY_LEARNING,
  LEARNING_COURSES,
} from '../data/portfolioData';

const SKILL_ICONS: Record<string, React.ReactNode> = {
  'graphic-design': <Palette className="w-5 h-5 text-white" />,
  'video-editing': <Video className="w-5 h-5 text-white" />,
  'ai-tools': <Bot className="w-5 h-5 text-white" />,
  'social-media': <Share2 className="w-5 h-5 text-white" />,
  'c-programming': <Terminal className="w-5 h-5 text-white" />,
  'web-development': <Globe className="w-5 h-5 text-white" />,
};

export const SkillsLearningSection: React.FC = () => {
  return (
    <section id="skills" className="py-20 sm:py-24 bg-white text-slate-900 border-t border-slate-200/70">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-20">
        {/* Skills Grid */}
        <div className="space-y-10">
          <div className="max-w-2xl space-y-3">
            <p className="text-sm font-semibold text-pink-600">Skills & Capabilities</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
              Bridging creative digital skills with engineering fundamentals.
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              From visual storytelling and AI workflows to foundational programming in C and web
              development, here are the areas I practice and build with.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SKILLS_LIST.map((skill) => (
              <article
                key={skill.id}
                className="group p-6 rounded-2xl bg-[#F8F9FC] border border-slate-200 hover:border-purple-300 hover:-translate-y-1 transition-all duration-200 space-y-4"
              >
                <div className="flex items-center justify-between gap-3">
                  <div
                    className={`w-11 h-11 rounded-xl bg-gradient-to-br ${skill.accentGradient} flex items-center justify-center shadow-sm`}
                  >
                    {SKILL_ICONS[skill.id]}
                  </div>
                  <span className="text-xs font-medium text-slate-500">{skill.category}</span>
                </div>

                <div className="space-y-2">
                  <h3 className="font-display text-lg font-bold text-slate-900">{skill.title}</h3>
                  <p className="text-xs font-semibold text-purple-700">{skill.levelLabel}</p>
                  <p className="text-sm text-slate-600 leading-relaxed">{skill.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Currently Learning + Learning & Courses */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-12 border-t border-slate-200/80">
          {/* Currently Learning */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <p className="text-sm font-semibold text-blue-700">Currently Learning</p>
              <h3 className="font-display text-2xl font-bold text-slate-900">
                Core Technologies in Progress
              </h3>
              <p className="text-sm text-slate-600">
                Actively strengthening my first-year engineering and web programming toolkit.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {CURRENTLY_LEARNING.map((tech, index) => (
                <div
                  key={tech.name}
                  className="p-5 rounded-2xl bg-[#F8F9FC] border border-slate-200 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-lg font-bold text-slate-900">
                      {tech.name}
                    </span>
                    <Code2 className="w-4 h-4 text-purple-600 shrink-0" />
                  </div>
                  <p className="text-xs font-semibold text-blue-700">
                    0{index + 1} · {tech.stage}
                  </p>
                  <p className="text-sm text-slate-600 leading-relaxed">{tech.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Learning & Courses */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2">
              <p className="text-sm font-semibold text-orange-600">Learning & Courses</p>
              <h3 className="font-display text-2xl font-bold text-slate-900">
                Completed Course Tracks
              </h3>
              <p className="text-sm text-slate-600">
                Structured learning tracks completed to sharpen creative and modern digital skills.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-gradient-to-br from-[#0F0C24] via-[#1B143D] to-[#131936] text-white space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-pink-300">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-white">5 Verified Learning Areas</p>
                  <p className="text-xs text-slate-300">Physics Wallah × N.S.D.C (Earne₹s)</p>
                </div>
              </div>

              <ul className="divide-y divide-white/10">
                {LEARNING_COURSES.map((course, idx) => (
                  <li key={course} className="py-3 flex items-center justify-between gap-4">
                    <span className="text-sm font-medium text-slate-100">
                      0{idx + 1}. {course}
                    </span>
                    <a
                      href="#certificates"
                      className="text-xs font-medium text-pink-300 hover:text-pink-200 underline underline-offset-4 whitespace-nowrap shrink-0"
                    >
                      Certificate
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
