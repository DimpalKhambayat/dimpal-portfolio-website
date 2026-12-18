import React, { useState, useEffect } from 'react';
import {
  Mail,
  Linkedin,
  Instagram,
  Github,
  ArrowUp,
  Copy,
  Check,
  ExternalLink,
  Handshake,
} from 'lucide-react';
import { STUDENT_PROFILE } from '../data/portfolioData';

export const ContactFooterSection: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 480);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(STUDENT_PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Clipboard fallback ignored cleanly
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <section
        id="contact"
        className="relative py-20 sm:py-24 bg-[#090814] text-white overflow-hidden"
      >
        {/* Subtle purple, pink, blue, orange atmospheric gradients */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_15%_20%,rgba(147,51,234,0.22),transparent_42%),radial-gradient(circle_at_85%_25%,rgba(59,130,246,0.22),transparent_42%),radial-gradient(circle_at_70%_85%,rgba(236,72,153,0.18),transparent_42%)]"
        />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 space-y-14">
          {/* Let's Collaborate Banner */}
          <div className="p-7 sm:p-10 rounded-3xl bg-gradient-to-r from-purple-900/60 via-pink-900/45 to-blue-900/60 border border-white/15 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-pink-300">
                <Handshake className="w-4 h-4" />
                <span>Let's Collaborate</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white [text-wrap:balance]">
                Open to student tech collaborations, creative media projects, and learning opportunities.
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Whether you are looking for a teammate on a beginner-friendly web or C project,
                need visual design or video editing support, or want to connect around Computer
                Engineering, feel free to reach out!
              </p>
            </div>

            <a
              href={`mailto:${STUDENT_PROFILE.email}`}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white rounded-xl bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 hover:brightness-110 transition-all whitespace-nowrap shrink-0 shadow-lg"
            >
              <Mail className="w-4 h-4" />
              Start a Conversation
            </a>
          </div>

          {/* Contact Me Heading */}
          <div className="space-y-3 max-w-2xl">
            <p className="text-sm font-semibold text-blue-300">Contact Me</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white [text-wrap:balance]">
              Connect via Email, LinkedIn, GitHub, or Instagram
            </h2>
            <p className="text-base text-slate-300 leading-relaxed">
              Direct links to reach me or explore my creative work online.
            </p>
          </div>

          {/* Contact Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* 1. Email Card */}
            <div className="p-6 sm:p-7 rounded-2xl bg-white/5 border border-white/15 backdrop-blur-sm flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-600 via-pink-500 to-orange-500 flex items-center justify-center text-white shadow-md">
                  <Mail className="w-6 h-6" />
                </div>
                <h3 className="font-display text-xl font-bold text-white">Email</h3>
                <p className="text-sm text-slate-300">
                  Send an email directly for academic inquiries, creative projects, or collaboration.
                </p>
                <a
                  href={`mailto:${STUDENT_PROFILE.email}`}
                  className="inline-block text-base font-semibold text-pink-300 hover:text-pink-200 underline underline-offset-4 break-all"
                >
                  {STUDENT_PROFILE.email}
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${STUDENT_PROFILE.email}`}
                  className="inline-flex items-center gap-2 px-5 py-3 text-xs sm:text-sm font-semibold text-white rounded-xl bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 hover:brightness-110 transition-all whitespace-nowrap shrink-0"
                >
                  <Mail className="w-4 h-4" />
                  Email Me
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 px-4 py-3 text-xs sm:text-sm font-medium text-slate-200 rounded-xl border border-white/20 hover:bg-white/10 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-400" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      Copy Email
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* 2. LinkedIn Card */}
            <div className="p-6 sm:p-7 rounded-2xl bg-white/5 border border-white/15 backdrop-blur-sm flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 via-indigo-500 to-purple-600 flex items-center justify-center text-white shadow-md">
                  <Linkedin className="w-6 h-6" />
                </div>
                <h3 className="font-display text-xl font-bold text-white">LinkedIn</h3>
                <p className="text-sm text-slate-300">
                  Follow my B.Tech Computer Engineering journey, certifications, and professional
                  milestones on LinkedIn.
                </p>
                <p className="text-xs font-mono-tabular text-blue-300 break-all">
                  linkedin.com/in/dimpal-khambayat-590531432
                </p>
              </div>

              <div>
                <a
                  href={STUDENT_PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 text-xs sm:text-sm font-semibold text-white rounded-xl bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-600 hover:brightness-110 transition-all whitespace-nowrap shrink-0"
                >
                  <Linkedin className="w-4 h-4" />
                  Visit My LinkedIn Profile
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* 3. Instagram Card */}
            <div className="p-6 sm:p-7 rounded-2xl bg-white/5 border border-white/15 backdrop-blur-sm flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-amber-500 via-pink-500 to-purple-600 flex items-center justify-center text-white shadow-md">
                  <Instagram className="w-6 h-6" />
                </div>
                <h3 className="font-display text-xl font-bold text-white">Instagram</h3>
                <p className="text-sm text-slate-300">
                  Explore my graphic designs, creative edits, and digital storytelling at{' '}
                  <span className="font-semibold text-white">
                    {STUDENT_PROFILE.instagramHandle}
                  </span>
                  .
                </p>
                <p className="text-xs font-mono-tabular text-pink-300">
                  {STUDENT_PROFILE.instagramHandle}
                </p>
              </div>

              <div>
                <a
                  href={STUDENT_PROFILE.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 text-xs sm:text-sm font-semibold text-white rounded-xl bg-gradient-to-r from-amber-500 via-pink-500 to-purple-600 hover:brightness-110 transition-all whitespace-nowrap shrink-0"
                >
                  <Instagram className="w-4 h-4" />
                  Explore My Creative Work
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* 4. GitHub Card */}
            <div className="p-6 sm:p-7 rounded-2xl bg-white/5 border border-white/15 backdrop-blur-sm flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 flex items-center justify-center text-white shadow-md">
                  <Github className="w-6 h-6" />
                </div>
                <h3 className="font-display text-xl font-bold text-white">GitHub</h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Visit my GitHub profile to follow my coding journey, C programming practice, and
                  upcoming web development builds.
                </p>
                <p className="text-xs font-mono-tabular text-purple-300 break-all">
                  github.com/{STUDENT_PROFILE.githubHandle}
                </p>
              </div>

              <div>
                <a
                  href={STUDENT_PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 text-xs sm:text-sm font-semibold text-white rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 hover:brightness-110 transition-all whitespace-nowrap shrink-0"
                >
                  <Github className="w-4 h-4" />
                  Explore My GitHub
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clean Footer */}
      <footer className="bg-[#06050D] text-slate-300 border-t border-white/10 py-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left space-y-1">
            <p className="font-display text-base font-bold text-white">{STUDENT_PROFILE.name}</p>
            <p className="text-xs text-slate-400">
              {STUDENT_PROFILE.degree} · {STUDENT_PROFILE.college}
            </p>
          </div>

          {/* Social & Contact Icons in Footer */}
          <div className="flex items-center gap-3">
            <a
              href={`mailto:${STUDENT_PROFILE.email}`}
              aria-label="Email Dimpal Khambayat"
              className="w-11 h-11 rounded-xl bg-white/5 hover:bg-purple-600/40 border border-white/10 flex items-center justify-center text-slate-200 hover:text-white transition-colors"
            >
              <Mail className="w-5 h-5" />
            </a>
            <a
              href={STUDENT_PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Dimpal Khambayat's LinkedIn Profile"
              className="w-11 h-11 rounded-xl bg-white/5 hover:bg-blue-600/40 border border-white/10 flex items-center justify-center text-slate-200 hover:text-white transition-colors"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href={STUDENT_PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Dimpal Khambayat's GitHub Profile"
              className="w-11 h-11 rounded-xl bg-white/5 hover:bg-indigo-600/40 border border-white/10 flex items-center justify-center text-slate-200 hover:text-white transition-colors"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href={STUDENT_PROFILE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Dimpal Khambayat's Instagram @dimpal_creative_verse"
              className="w-11 h-11 rounded-xl bg-white/5 hover:bg-pink-600/40 border border-white/10 flex items-center justify-center text-slate-200 hover:text-white transition-colors"
            >
              <Instagram className="w-5 h-5" />
            </a>
          </div>
        </div>
      </footer>

      {/* Functional Back-to-Top Button */}
      {showBackToTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          className="fixed bottom-5 right-5 z-30 w-12 h-12 rounded-full bg-gradient-to-tr from-purple-600 via-pink-500 to-orange-500 text-white shadow-xl hover:brightness-110 flex items-center justify-center transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}
    </>
  );
};
