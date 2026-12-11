import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  ExternalLink,
  GitBranch,
  Github,
  Layers,
  Target,
  X,
} from 'lucide-react';

/**
 * Interactive slide-up / centered modal displaying a project's Problem Statement,
 * Technical Architecture workflow, Key Metrics, Tech Stack, and action buttons.
 */
export default function ProjectModal({ project, onClose, onNotify }) {
  useEffect(() => {
    if (!project) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  const handleLinkAction = (url, label) => {
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
      return;
    }
    onNotify({
      variant: 'info',
      message: `${label} link is a placeholder`,
      subtext: `Add your ${label.toLowerCase()} URL in src/data/projectsData.js when ready.`,
    });
  };

  return (
    <AnimatePresence>
      {project && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/75 backdrop-blur-sm"
          />

          {/* Modal Panel */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.24, ease: 'easeOut' }}
            className="relative z-10 flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-[#0F1629] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 dark:border-slate-800 px-5 py-4 sm:px-7 sm:py-5">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-0.5 text-xs font-mono font-medium text-cyan-700 dark:text-cyan-300 mb-2">
                  <span>{project.category}</span>
                  {project.badge && (
                    <>
                      <span className="opacity-40">•</span>
                      <span>{project.badge}</span>
                    </>
                  )}
                </div>
                <h3
                  id="project-modal-title"
                  className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white"
                >
                  {project.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 hover:border-cyan-500/50 hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="overflow-y-auto px-5 py-5 sm:px-7 sm:py-6 space-y-7">
              {/* Problem Statement */}
              <div>
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyan-700 dark:text-cyan-400 mb-2">
                  <Target className="h-4 w-4" />
                  <span>Problem Statement</span>
                </div>
                <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 p-4">
                  {project.problemStatement}
                </p>
              </div>

              {/* Technical Architecture / Workflow */}
              <div>
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyan-700 dark:text-cyan-400 mb-3">
                  <GitBranch className="h-4 w-4" />
                  <span>Technical Architecture &amp; Workflow</span>
                </div>
                <div className="relative space-y-3 pl-3 before:absolute before:left-[19px] before:top-3 before:bottom-3 before:w-px before:bg-slate-200 dark:before:bg-slate-800">
                  {project.architectureWorkflow.map((node) => (
                    <div key={node.step} className="relative flex items-start gap-4">
                      <span className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-cyan-500/35 bg-white dark:bg-[#0B0F19] font-mono text-xs font-bold text-cyan-600 dark:text-cyan-300 shadow-sm">
                        {node.step}
                      </span>
                      <div className="flex-1 rounded-xl border border-slate-200/80 dark:border-slate-800/90 bg-slate-50/70 dark:bg-slate-900/50 p-3.5">
                        <h4 className="text-sm font-semibold text-slate-900 dark:text-white">
                          {node.title}
                        </h4>
                        <p className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                          {node.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Key Metrics */}
              <div>
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyan-700 dark:text-cyan-400 mb-3">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Key Metrics &amp; Highlights</span>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  {project.keyMetrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/70 p-3.5"
                    >
                      <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        {metric.label}
                      </p>
                      <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-cyan-200">
                        {metric.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tech Stack */}
              <div>
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyan-700 dark:text-cyan-400 mb-2.5">
                  <Layers className="h-4 w-4" />
                  <span>Tech Stack</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-cyan-500/25 bg-cyan-500/10 px-3 py-1 font-mono text-xs font-medium text-cyan-800 dark:text-cyan-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer Action Buttons */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-[#0B0F19]/80 px-5 py-4 sm:px-7">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => handleLinkAction(project.githubUrl, 'GitHub Repo')}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-2.5 text-sm font-semibold text-slate-800 dark:text-slate-100 hover:border-cyan-500/60 hover:text-cyan-700 dark:hover:text-cyan-300 transition-all"
                >
                  <Github className="h-4 w-4" />
                  <span>GitHub Repo</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleLinkAction(project.liveDemoUrl, 'Live Demo')}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:brightness-105 transition-all"
                >
                  <ExternalLink className="h-4 w-4" />
                  <span>Live Demo</span>
                </button>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="text-xs font-mono text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 transition-colors"
              >
                ESC to close
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
