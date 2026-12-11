import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { navSections, profileData } from '../data/portfolioData';

/**
 * Minimal footer with quick links, social icons, and back-to-top action.
 */
export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-slate-200/80 dark:border-slate-800/80 bg-slate-100/60 dark:bg-[#080B13] py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <p className="text-sm font-bold text-slate-900 dark:text-white">
              {profileData.name}
              <span className="text-cyan-500">.</span>
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {profileData.tagline} • {profileData.location}
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs text-slate-600 dark:text-slate-400">
            {navSections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById(section.id)?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="hover:text-cyan-600 dark:hover:text-cyan-300 transition-colors"
              >
                {section.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href={profileData.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-800 text-slate-500 hover:border-cyan-500/50 hover:text-cyan-600 dark:hover:text-cyan-300 transition-colors"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={profileData.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-800 text-slate-500 hover:border-cyan-500/50 hover:text-cyan-600 dark:hover:text-cyan-300 transition-colors"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${profileData.email}`}
              aria-label="Email"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-800 text-slate-500 hover:border-cyan-500/50 hover:text-cyan-600 dark:hover:text-cyan-300 transition-colors"
            >
              <Mail className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:border-cyan-500/50 hover:text-cyan-600 dark:hover:text-cyan-300 transition-colors"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mt-8 border-t border-slate-200/70 dark:border-slate-800/70 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-500">
          <p>© {new Date().getFullYear()} {profileData.name}. All rights reserved.</p>
          <p className="font-mono">Built with React, Vite, Tailwind CSS &amp; Framer Motion</p>
        </div>
      </div>
    </footer>
  );
}
