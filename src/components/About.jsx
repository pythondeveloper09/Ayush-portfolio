import { motion } from 'framer-motion';
import { BarChart3, BrainCircuit, Sparkles } from 'lucide-react';
import { profileData } from '../data/portfolioData';
import SectionHeading from './SectionHeading';

const pillarIcons = {
  cyan: Sparkles,
  blue: BrainCircuit,
  sky: BarChart3,
};

/**
 * Concise About section connecting domain analytics experience with ML & Generative AI.
 */
export default function About() {
  return (
    <section id="about" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About"
          title="Turning messy operational data into reliable intelligence"
          subtitle="Combining financial analytics rigor with modern Machine Learning and Generative AI engineering."
        />

        <div className="grid gap-8 lg:grid-cols-12 items-start">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6 space-y-4 text-base text-slate-600 dark:text-slate-300 leading-relaxed"
          >
            {profileData.aboutSummary.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </motion.div>

          <div className="lg:col-span-6 grid gap-4">
            {profileData.aboutPillars.map((pillar, index) => {
              const Icon = pillarIcons[pillar.accent] || Sparkles;
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                  className="group rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-5 hover:border-cyan-500/50 dark:hover:border-cyan-400/40 hover:shadow-md dark:hover:shadow-glow-cyan transition-all"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-500/25 bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 group-hover:scale-105 transition-transform">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                        {pillar.title}
                      </h3>
                      <p className="mt-1 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
