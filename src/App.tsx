/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutEducationSection } from './components/AboutEducationSection';
import { SkillsLearningSection } from './components/SkillsLearningSection';
import { ProjectsSection } from './components/ProjectsSection';
import { CertificatesSection } from './components/CertificatesSection';
import { ContactFooterSection } from './components/ContactFooterSection';
import { ResumeModal } from './components/ResumeModal';

export default function App() {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FC] text-slate-900">
      {/* Fast, non-blocking initial entrance curtain */}
      <div
        aria-hidden="true"
        className="fixed inset-0 z-50 pointer-events-none bg-[#080714] flex items-center justify-center animate-page-curtain"
      >
        <div className="text-center space-y-2">
          <p className="font-display text-2xl font-bold tracking-tight bg-gradient-to-r from-purple-300 via-pink-300 to-orange-300 bg-clip-text text-transparent">
            Dimpal Khambayat
          </p>
          <div className="w-28 h-0.5 mx-auto rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400" />
        </div>
      </div>

      <Navbar onOpenResume={() => setResumeOpen(true)} />

      <main className="flex-1">
        <HeroSection onOpenResume={() => setResumeOpen(true)} />
        <AboutEducationSection onOpenResume={() => setResumeOpen(true)} />
        <SkillsLearningSection />
        <ProjectsSection />
        <CertificatesSection />
        <ContactFooterSection />
      </main>

      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
