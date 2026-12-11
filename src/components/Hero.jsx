import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { profileData } from '../data/portfolioData';
import ParticleBackground from './ParticleBackground';

/**
 * Interactive Hero with particle grid background, rotating role typing effect,
 * location badge, resume download, and one-click email copy toast.
 */
export default function Hero({ isDark, onNotify }) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState(profileData.rotatingRoles[0]);
  const [isDeleting, setIsDeleting] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Typewriter loop across Data Scientist / Data Analyst / Generative AI & ML Developer
  useEffect(() => {
    const currentRole = profileData.rotatingRoles[roleIndex];
    let timeoutId;

    if (!isDeleting && displayedText === currentRole) {
      timeoutId = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && displayedText === '') {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % profileData.rotatingRoles.length);
    } else {
      const delta = isDeleting ? 34 : 62;
      timeoutId = setTimeout(() => {
        setDisplayedText((prev) =>
          isDeleting ? currentRole.slice(0, prev.length - 1) : currentRole.slice(0, prev.length + 1)
        );
      }, delta);
    }

    return () => clearTimeout(timeoutId);
  }, [displayedText, isDeleting, roleIndex]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopiedEmail(true);
      onNotify({
        message: 'Email copied to clipboard',
        subtext: profileData.email,
      });
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      onNotify({
        variant: 'info',
        message: `Email: ${profileData.email}`,
        subtext: 'Clipboard access blocked by browser.',
      });
    }
  };

  const handleResumeDownload = async (e) => {
    // Verify that /Ayush_Data_Scientist.pdf resolves to a PDF rather than an SPA HTML fallback
    e.preventDefault();
    try {
      const response = await fetch(profileData.resumeUrl, { method: 'HEAD' });
      const contentType = response.headers.get('content-type') || '';
      if (!response.ok || contentType.includes('text/html')) {
        onNotify({
          variant: 'info',
          message: 'Resume PDF not found yet',
          subtext: 'Add your PDF at public/Ayush_Data_Scientist.pdf to enable direct download.',
        });
        return;
      }
      const link = document.createElement('a');
      link.href = profileData.resumeUrl;
      link.download = profileData.resumeFilename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      onNotify({
        message: 'Downloading resume...',
        subtext: profileData.resumeFilename,
      });
    } catch {
      window.open(profileData.resumeUrl, '_blank', 'noopener,noreferrer');
    }
  };

  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-slate-200/70 dark:border-slate-800/70 pt-14 pb-20 sm:pt-20 sm:pb-28"
    >
      <ParticleBackground isDark={isDark} />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="lg:col-span-7"
          >
            {/* Location Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md px-3.5 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-300 shadow-sm mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500" />
              </span>
              <MapPin className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400" />
              <span>{profileData.location}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.08]">
              Hi, I&apos;m{' '}
              <span className="bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600 dark:from-cyan-300 dark:via-sky-400 dark:to-blue-500 bg-clip-text text-transparent">
                {profileData.name}
              </span>
            </h1>

            {/* Dynamic Typing Role Line + Full Specialty Tagline */}
            <div className="mt-5 space-y-2">
              <div className="flex flex-wrap items-center gap-2 text-lg sm:text-xl md:text-2xl font-semibold text-slate-800 dark:text-slate-200 min-h-[2.25rem]">
                <span className="font-mono text-sm sm:text-base text-cyan-600 dark:text-cyan-400">
                  &gt;_
                </span>
                <span className="text-cyan-700 dark:text-cyan-300">{displayedText}</span>
                <span
                  aria-hidden="true"
                  className="inline-block h-6 w-0.5 animate-pulse bg-cyan-500 dark:bg-cyan-400"
                />
              </div>
              <p className="font-mono text-xs sm:text-sm tracking-wide text-slate-500 dark:text-slate-400">
                {profileData.tagline}
              </p>
            </div>

            <p className="mt-6 max-w-xl text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              Designing grounded{' '}
              <span className="font-medium text-slate-900 dark:text-white">
                Generative AI &amp; RAG pipelines
              </span>
              , interpretable{' '}
              <span className="font-medium text-slate-900 dark:text-white">
                Machine Learning models
              </span>
              , and high-integrity{' '}
              <span className="font-medium text-slate-900 dark:text-white">
                BI &amp; SQL analytics
              </span>{' '}
              that translate raw operational data into clear decisions.
            </p>

            {/* Interactive CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={scrollToProjects}
                className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-cyan-500/20 hover:shadow-lg hover:shadow-cyan-500/30 hover:brightness-105 transition-all"
              >
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>

              <a
                href={profileData.resumeUrl}
                download={profileData.resumeFilename}
                onClick={handleResumeDownload}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white/90 dark:bg-slate-900/90 px-5 py-3 text-sm font-semibold text-slate-800 dark:text-slate-100 hover:border-cyan-500/60 hover:text-cyan-700 dark:hover:text-cyan-300 transition-all shadow-sm"
              >
                <Download className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
                <span>Download Resume</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100/80 dark:bg-slate-800/60 px-4 py-3 text-sm font-medium text-slate-700 dark:text-slate-300 hover:border-cyan-500/50 hover:text-cyan-700 dark:hover:text-cyan-300 transition-all"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-500" />
                    <span className="text-emerald-600 dark:text-emerald-400">Email Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-slate-500 dark:text-slate-400" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>

            {/* Quick Social Links */}
            <div className="mt-8 flex items-center gap-4 text-sm text-slate-500 dark:text-slate-400">
              <span className="font-mono text-xs uppercase tracking-wider">Connect</span>
              <span className="h-px w-6 bg-slate-300 dark:bg-slate-700" />
              <a
                href={profileData.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex items-center gap-1.5 hover:text-cyan-600 dark:hover:text-cyan-300 transition-colors"
              >
                <Github className="h-4 w-4" />
                <span>GitHub</span>
              </a>
              <a
                href={profileData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex items-center gap-1.5 hover:text-cyan-600 dark:hover:text-cyan-300 transition-colors"
              >
                <Linkedin className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
              <a
                href={`mailto:${profileData.email}`}
                aria-label="Send email"
                className="inline-flex items-center gap-1.5 hover:text-cyan-600 dark:hover:text-cyan-300 transition-colors"
              >
                <Mail className="h-4 w-4" />
                <span className="hidden sm:inline">{profileData.email}</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Interactive Profile / Stack Snapshot Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12, ease: 'easeOut' }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white/85 dark:bg-[#111827]/85 backdrop-blur-xl p-5 sm:p-6 shadow-xl dark:shadow-glow-blue">
              {/* Top Window Bar */}
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3.5 mb-5">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                </div>
                <div className="flex items-center gap-1.5 font-mono text-xs text-slate-500 dark:text-slate-400">
                  <Terminal className="h-3.5 w-3.5 text-cyan-500" />
                  <span>ayush_vikrant.profile</span>
                </div>
              </div>

              {/* Clean Structured Snapshot */}
              <div className="space-y-4 font-mono text-xs sm:text-[13px]">
                <div className="rounded-xl bg-slate-100/90 dark:bg-[#0B0F19]/90 border border-slate-200/80 dark:border-slate-800 p-3.5">
                  <div className="text-slate-500 dark:text-slate-400 mb-1">
                    // core_capabilities
                  </div>
                  <div className="text-slate-800 dark:text-slate-200 leading-relaxed">
                    <span className="text-cyan-600 dark:text-cyan-400">const</span> focus = [
                    <span className="text-sky-600 dark:text-sky-300">&quot;RAG &amp; Guardrails&quot;</span>,{' '}
                    <span className="text-sky-600 dark:text-sky-300">&quot;Predictive ML&quot;</span>,{' '}
                    <span className="text-sky-600 dark:text-sky-300">&quot;SQL &amp; BI&quot;</span>];
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/70 p-3.5">
                    <p className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Current Track
                    </p>
                    <p className="mt-1 font-sans text-sm font-semibold text-slate-900 dark:text-white">
                      DS &amp; Gen AI
                    </p>
                    <p className="mt-0.5 text-[11px] text-cyan-600 dark:text-cyan-400">
                      Imarticus Learning
                    </p>
                  </div>

                  <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/70 p-3.5">
                    <p className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Prior Role
                    </p>
                    <p className="mt-1 font-sans text-sm font-semibold text-slate-900 dark:text-white">
                      Junior Associate
                    </p>
                    <p className="mt-0.5 text-[11px] text-cyan-600 dark:text-cyan-400">
                      Kotak Mahindra Prime
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between rounded-xl border border-cyan-500/25 bg-cyan-500/5 dark:bg-cyan-500/10 px-4 py-3">
                  <div className="flex items-center gap-2 font-sans text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200">
                    <Sparkles className="h-4 w-4 text-cyan-500 shrink-0" />
                    <span>Open to Data Science, Analyst &amp; GenAI roles</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Cue */}
        <div className="mt-12 hidden sm:flex justify-center">
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
            }}
            aria-label="Scroll to About section"
            className="inline-flex flex-col items-center gap-1.5 text-xs font-mono text-slate-400 hover:text-cyan-500 transition-colors"
          >
            <span>scroll</span>
            <ArrowDown className="h-4 w-4 animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  );
}
