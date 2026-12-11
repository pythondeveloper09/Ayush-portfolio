import { motion } from 'framer-motion';
import { Calendar, GraduationCap } from 'lucide-react';
import { educationData } from '../data/portfolioData';
import SectionHeading from './SectionHeading';

/**
 * Academic qualifications and specialized Data Science & GenAI training.
 */
export default function Education() {
  return (
    <section
      id="education"
      className="border-t border-slate-200/70 dark:border-slate-800/70 bg-slate-100/50 dark:bg-[#0D1322]/60 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Education"
          title="Academic & technical foundation"
          subtitle="Progressive specialization from business management into quantitative data analytics, machine learning, and generative AI."
        />

        <div className="grid gap-5 md:grid-cols-3">
          {educationData.map((edu, index) => {
            const isCurrent = edu.status === 'In Progress';
            return (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.42, delay: index * 0.08 }}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-6 shadow-sm hover:border-cyan-500/45 hover:-translate-y-0.5 transition-all"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-500/25 bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
                      <GraduationCap className="h-5 w-5" />
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium ${
                        isCurrent
                          ? 'border border-cyan-500/35 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300'
                          : 'border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      {edu.status}
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-snug">
                    {edu.degree}
                  </h3>
                  <p className="mt-2 text-sm font-medium text-cyan-700 dark:text-cyan-400">
                    {edu.institution}
                  </p>
                  <p className="mt-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {edu.focus}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2 font-mono text-xs text-slate-500 dark:text-slate-400">
                  <Calendar className="h-3.5 w-3.5 text-cyan-500" />
                  <span>{edu.period}</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
