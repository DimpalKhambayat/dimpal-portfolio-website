import React from 'react';
import { ArrowDownRight, Mail, FileDown } from 'lucide-react';
import { STUDENT_PROFILE } from '../data/portfolioData';

interface HeroSectionProps {
  onOpenResume: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenResume }) => {
  return (
    <section
      id="home"
      className="relative min-h-[92vh] flex items-center pt-24 pb-16 sm:pt-28 sm:pb-20 overflow-hidden bg-[#080714] text-white"
    >
      {/* Computer Engineering Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={STUDENT_PROFILE.heroBgUrl}
          alt="Computer engineering circuit board and digital network technology backdrop"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center opacity-55"
        />
        {/* Multi-layer purple, electric blue, pink, and subtle orange gradient scrim for readability */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-[#080714]/90 via-[#150E33]/75 to-[#080714]/92"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_20%_25%,rgba(168,85,247,0.22),transparent_45%),radial-gradient(circle_at_80%_20%,rgba(59,130,246,0.22),transparent_45%),radial-gradient(circle_at_75%_80%,rgba(236,72,153,0.18),transparent_45%),radial-gradient(circle_at_30%_85%,rgba(249,115,22,0.12),transparent_40%)]"
        />
      </div>

      {/* Subtle Vector Circuit & Network Overlay */}
      <svg
        aria-hidden="true"
        className="absolute inset-0 w-full h-full z-0 pointer-events-none opacity-35"
        viewBox="0 0 1440 800"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        <path
          d="M0 160 H260 L320 220 H540"
          stroke="url(#circuit-grad-1)"
          strokeWidth="1.5"
          className="animate-pulse-trace"
        />
        <path
          d="M1440 620 H1140 L1080 560 H840"
          stroke="url(#circuit-grad-2)"
          strokeWidth="1.5"
          className="animate-pulse-trace"
        />
        <path
          d="M180 800 V640 L240 580 H420"
          stroke="url(#circuit-grad-1)"
          strokeWidth="1.2"
        />
        <circle cx="540" cy="220" r="4" fill="#60A5FA" />
        <circle cx="840" cy="560" r="4" fill="#F472B6" />
        <circle cx="420" cy="580" r="3.5" fill="#FB923C" />
        <defs>
          <linearGradient id="circuit-grad-1" x1="0" y1="0" x2="540" y2="0" gradientUnits="userSpaceOnUse">
            <stop stopColor="#8B5CF6" stopOpacity="0" />
            <stop offset="0.5" stopColor="#EC4899" />
            <stop offset="1" stopColor="#3B82F6" />
          </linearGradient>
          <linearGradient id="circuit-grad-2" x1="840" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
            <stop stopColor="#F97316" />
            <stop offset="0.5" stopColor="#EC4899" />
            <stop offset="1" stopColor="#8B5CF6" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>

      {/* Main Content Container */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Typographic Hierarchy */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <p className="text-sm font-medium text-purple-200 tracking-wide">
              {STUDENT_PROFILE.degree} · {STUDENT_PROFILE.college}
            </p>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white [text-wrap:balance] leading-[1.08]">
              Hi, I'm{' '}
              <span className="bg-gradient-to-r from-purple-300 via-pink-300 to-orange-300 bg-clip-text text-transparent">
                Dimpal Khambayat.
              </span>
            </h1>

            <p className="text-base sm:text-lg font-semibold text-blue-200">
              {STUDENT_PROFILE.roleLine}
            </p>

            <p className="text-base text-slate-200 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              I am a passionate first-year Computer Engineering student exploring the intersection of
              programming, visual design, and digital storytelling. From learning C and web
              fundamentals to crafting creative media and app concepts, I love turning curiosity into
              meaningful projects.
            </p>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white rounded-xl bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 hover:brightness-110 shadow-lg shadow-purple-950/50 transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-300"
              >
                Explore My Work
                <ArrowDownRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white rounded-xl border border-white/25 bg-white/10 hover:bg-white/18 backdrop-blur-sm transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-300"
              >
                <Mail className="w-4 h-4" />
                Contact Me
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-slate-200 hover:text-white underline underline-offset-4 decoration-pink-400/70 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <FileDown className="w-4 h-4" />
                Resume PDF
              </button>
            </div>
          </div>

          {/* Right Column: Personal Profile Photo */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative animate-gentle-float">
              {/* Outer subtle gradient glow */}
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-purple-600/45 via-pink-500/40 to-orange-400/40 blur-xl opacity-80"
              />

              {/* Crisp gradient portrait frame */}
              <div className="relative p-1.5 rounded-[2rem] bg-gradient-to-br from-purple-500 via-pink-500 via-60% to-orange-400 shadow-2xl">
                <div className="w-64 h-72 sm:w-72 sm:h-80 lg:w-80 lg:h-[22rem] rounded-[1.65rem] overflow-hidden bg-slate-900">
                  <img
                    src={STUDENT_PROFILE.photoUrl}
                    alt="Portrait photograph of Dimpal Khambayat, B.Tech Computer Engineering student"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Clean full-width foundational strip below the split */}
        <div className="mt-14 pt-8 border-t border-white/15 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center sm:text-left">
          <div>
            <p className="text-xs font-medium text-purple-300">Academic Track</p>
            <p className="mt-1 text-sm font-semibold text-white">B.Tech Computer Engineering · Year 1</p>
          </div>
          <div>
            <p className="text-xs font-medium text-pink-300">Core Technical Focus</p>
            <p className="mt-1 text-sm font-semibold text-white">C Programming · HTML · CSS · JavaScript</p>
          </div>
          <div>
            <p className="text-xs font-medium text-orange-300">Creative & Digital Craft</p>
            <p className="mt-1 text-sm font-semibold text-white">Graphic Design · Video Editing · AI Tools</p>
          </div>
        </div>
      </div>
    </section>
  );
};
