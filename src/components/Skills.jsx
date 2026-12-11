import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BarChart2, Cpu, Database, Layers, Sparkles } from 'lucide-react';
import { skillGroups, skillTabs } from '../data/portfolioData';
import SectionHeading from './SectionHeading';

const groupIcons = {
  'programming-databases': Database,
  'generative-ai': Sparkles,
  'ml-statistics': Cpu,
  'deep-learning': Layers,
  'bi-visualization': BarChart2,
};

/**
 * Interactive Skills Matrix with category tabs and hover-glow skill badges.
 */
export default function Skills() {
  const [activeTab, setActiveTab] = useState('All');

  const visibleGroups = useMemo(() => {
    if (activeTab === 'All') return skillGroups;
    return skillGroups.filter((group) => group.tab === activeTab);
  }, [activeTab]);

  return (
    <section
      id="skills"
      className="border-t border-slate-200/70 dark:border-slate-800/70 bg-slate-100/50 dark:bg-[#0D1322]/60 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Skills Matrix"
          title="Technical toolkit across data, ML & GenAI"
          subtitle="Filter by domain to explore programming foundations, generative AI orchestration, predictive modeling, deep learning, and BI stacks."
        />

        {/* Filterable Tabs */}
        <div
          role="tablist"
          aria-label="Filter skills by category"
          className="mb-8 flex flex-wrap gap-2"
        >
          {skillTabs.map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab)}
                className={`relative rounded-xl px-4 py-2 text-xs sm:text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-white dark:text-slate-950'
                    : 'border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/70 text-slate-600 dark:text-slate-300 hover:border-cyan-500/50 hover:text-cyan-700 dark:hover:text-cyan-300'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeSkillTab"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 dark:from-cyan-400 dark:to-sky-400 shadow-sm"
                  />
                )}
                <span className="relative z-10">{tab}</span>
              </button>
            );
          })}
        </div>

        {/* Skill Category Cards */}
        <motion.div layout className="grid gap-5 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {visibleGroups.map((group) => {
              const Icon = groupIcons[group.id] || Cpu;
              return (
                <motion.div
                  key={group.id}
                  layout
                  initial={{ opacity: 0, scale: 0.97, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: 6 }}
                  transition={{ duration: 0.24 }}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-6 shadow-sm hover:border-cyan-500/40 dark:hover:border-cyan-500/35 transition-colors"
                >
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-500/25 bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="text-base sm:text-lg font-semibold text-slate-900 dark:text-white">
                          {group.title}
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {group.description}
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 rounded-full bg-slate-100 dark:bg-slate-800 px-2.5 py-0.5 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                      {group.skills.length}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill.name}
                        className={`group relative inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs sm:text-[13px] font-medium transition-all duration-200 hover:-translate-y-0.5 ${
                          skill.featured
                            ? 'border-cyan-500/35 bg-cyan-500/10 text-cyan-800 dark:text-cyan-200 hover:border-cyan-400 hover:shadow-[0_0_18px_-3px_rgba(34,211,238,0.45)]'
                            : 'border-slate-200 dark:border-slate-700/80 bg-slate-50 dark:bg-slate-900/80 text-slate-700 dark:text-slate-300 hover:border-cyan-500/50 hover:text-cyan-700 dark:hover:text-cyan-200 hover:shadow-[0_0_16px_-4px_rgba(34,211,238,0.35)]'
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full transition-colors ${
                            skill.featured
                              ? 'bg-cyan-500 dark:bg-cyan-400'
                              : 'bg-slate-400 group-hover:bg-cyan-400'
                          }`}
                        />
                        <span>{skill.name}</span>
                        {skill.detail && (
                          <span className="text-[11px] font-normal text-slate-500 dark:text-slate-400">
                            ({skill.detail})
                          </span>
                        )}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
