import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Bot, LineChart, Sparkles } from 'lucide-react';
import { BASE_PROJECT_CATEGORIES, projectsData } from '../data/projectsData';
import ProjectModal from './ProjectModal';
import SectionHeading from './SectionHeading';

const categoryIcons = {
  'Generative AI': Bot,
  'Machine Learning': LineChart,
};

/**
 * Interactive Projects Showcase with dynamic category filtering and detail modal.
 */
export default function Projects({ onNotify }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeProject, setActiveProject] = useState(null);

  const categories = useMemo(() => {
    const extra = projectsData
      .map((p) => p.category)
      .filter((cat) => !BASE_PROJECT_CATEGORIES.includes(cat));
    return [...BASE_PROJECT_CATEGORIES, ...new Set(extra)];
  }, []);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return projectsData;
    return projectsData.filter((project) => project.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section id="projects" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Featured Projects"
          title="End-to-end AI & ML systems"
          subtitle="Click any project card to inspect the problem statement, technical architecture pipeline, key evaluation metrics, and stack."
        />

        {/* Category Filters */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="mb-8 flex flex-wrap gap-2"
        >
          {categories.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(category)}
                className={`relative rounded-xl px-4 py-2 text-xs sm:text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-white dark:text-slate-950'
                    : 'border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 text-slate-600 dark:text-slate-300 hover:border-cyan-500/50 hover:text-cyan-700 dark:hover:text-cyan-300'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeProjectFilter"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 dark:from-cyan-400 dark:to-sky-400 shadow-sm"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        {/* Project Cards Grid */}
        <motion.div layout className="grid gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => {
              const CategoryIcon = categoryIcons[project.category] || Sparkles;
              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.28 }}
                  onClick={() => setActiveProject(project)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveProject(project);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-label={`Open details for ${project.title}`}
                  className="group relative flex cursor-pointer flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-6 shadow-sm hover:-translate-y-1 hover:border-cyan-500/50 dark:hover:border-cyan-400/50 hover:shadow-xl dark:hover:shadow-glow-cyan focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 transition-all duration-300"
                >
                  <div>
                    {/* Card Header */}
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-mono font-medium text-cyan-700 dark:text-cyan-300">
                        <CategoryIcon className="h-3.5 w-3.5" />
                        {project.category}
                      </span>
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-800 text-slate-400 group-hover:border-cyan-500/40 group-hover:text-cyan-500 transition-colors">
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-cyan-700 dark:group-hover:text-cyan-300 transition-colors">
                      {project.title}
                    </h3>

                    <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {project.shortDescription}
                    </p>

                    {/* Key Highlights Preview */}
                    <ul className="mt-4 space-y-2 border-t border-slate-100 dark:border-slate-800/80 pt-4">
                      {project.highlights.map((item, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-500" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tech Stack + CTA Footer */}
                  <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800/80">
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-slate-200 dark:border-slate-700/80 bg-slate-50 dark:bg-slate-900 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 dark:text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center justify-between text-xs font-semibold text-cyan-700 dark:text-cyan-400">
                      <span>Inspect architecture &amp; metrics</span>
                      <span className="font-mono transition-transform group-hover:translate-x-1">
                        -&gt;
                      </span>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Interactive Modal */}
      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onNotify={onNotify}
      />
    </section>
  );
}
