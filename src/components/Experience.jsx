import { useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, ChevronDown, ChevronUp, MapPin } from 'lucide-react';
import { experienceData } from '../data/portfolioData';
import SectionHeading from './SectionHeading';

/**
 * Concise, analytics-focused interactive timeline for work experience.
 */
export default function Experience() {
  const [expandedId, setExpandedId] = useState(experienceData[0]?.id ?? null);

  return (
    <section
      id="experience"
      className="border-t border-slate-200/70 dark:border-slate-800/70 bg-slate-100/50 dark:bg-[#0D1322]/60 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Experience"
          title="Analytics & operational impact"
          subtitle="Driving MIS visibility, credit eligibility rigor, and CRM data integrity across cross-functional lending operations."
        />

        <div className="relative pl-6 sm:pl-8 before:absolute before:left-[11px] sm:before:left-[15px] before:top-2 before:bottom-2 before:w-px before:bg-gradient-to-b before:from-cyan-500 before:via-blue-500/40 before:to-transparent">
          {experienceData.map((exp, idx) => {
            const isExpanded = expandedId === exp.id;
            return (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="relative mb-6 last:mb-0"
              >
                {/* Interactive Timeline Dot */}
                <span className="absolute -left-6 sm:-left-8 top-6 flex h-6 w-6 sm:h-8 sm:w-8 items-center justify-center rounded-full border-2 border-cyan-500 bg-white dark:bg-[#0B0F19] shadow-sm dark:shadow-glow-cyan">
                  <Briefcase className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400" />
                </span>

                <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-6 sm:p-7 shadow-sm hover:border-cyan-500/45 transition-colors">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <span className="inline-block rounded-full border border-cyan-500/25 bg-cyan-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-cyan-700 dark:text-cyan-300 mb-2">
                        {exp.domain}
                      </span>
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                        {exp.role}{' '}
                        <span className="font-medium text-slate-500 dark:text-slate-400">
                          @
                        </span>{' '}
                        <span className="text-cyan-700 dark:text-cyan-300">{exp.company}</span>
                      </h3>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                      <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/80 px-3 py-1">
                        <MapPin className="h-3.5 w-3.5 text-cyan-500" />
                        {exp.location}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/80 px-3 py-1 font-mono text-xs">
                        <Calendar className="h-3.5 w-3.5 text-cyan-500" />
                        {exp.period}
                      </span>
                    </div>
                  </div>

                  {/* Key Responsibilities */}
                  <ul className="mt-5 space-y-3">
                    {exp.highlights.map((bullet, bIdx) => (
                      <li
                        key={bIdx}
                        className="flex items-start gap-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-500" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Interactive Analytics Focus Drawer */}
                  <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800/80">
                    <button
                      type="button"
                      onClick={() => setExpandedId(isExpanded ? null : exp.id)}
                      aria-expanded={isExpanded}
                      className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-cyan-700 dark:text-cyan-400 hover:text-cyan-500 transition-colors"
                    >
                      <span>{isExpanded ? 'Hide analytical scope' : 'View analytical scope'}</span>
                      {isExpanded ? (
                        <ChevronUp className="h-3.5 w-3.5" />
                      ) : (
                        <ChevronDown className="h-3.5 w-3.5" />
                      )}
                    </button>

                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.2 }}
                        className="mt-3 flex flex-wrap gap-2"
                      >
                        {exp.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-lg border border-cyan-500/25 bg-cyan-500/5 dark:bg-cyan-500/10 px-3 py-1 font-mono text-xs text-slate-700 dark:text-cyan-200"
                          >
                            {tag}
                          </span>
                        ))}
                      </motion.div>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
