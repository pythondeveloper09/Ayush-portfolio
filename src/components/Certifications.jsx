import { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, BadgeCheck, Check, Copy } from 'lucide-react';
import { certificationsData } from '../data/portfolioData';
import SectionHeading from './SectionHeading';

/**
 * Certifications showcase with verified badge UI and click-to-copy credential ID.
 */
export default function Certifications({ onNotify }) {
  const [copiedId, setCopiedId] = useState(null);

  const handleCopyCredential = async (credentialId) => {
    try {
      await navigator.clipboard.writeText(credentialId);
      setCopiedId(credentialId);
      onNotify({
        message: 'Credential ID copied',
        subtext: credentialId,
      });
      setTimeout(() => setCopiedId(null), 2200);
    } catch {
      onNotify({
        variant: 'info',
        message: `Credential ID: ${credentialId}`,
        subtext: 'Unable to access clipboard automatically.',
      });
    }
  };

  return (
    <section id="certifications" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Certifications"
          title="Verified credentials & practical simulations"
          subtitle="Hands-on industry case work spanning business problem framing, data wrangling, feature engineering, and predictive modeling."
        />

        <div className="grid gap-6">
          {certificationsData.map((cert, index) => {
            const isCopied = copiedId === cert.credentialId;
            return (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="relative overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-6 sm:p-8 shadow-sm hover:border-cyan-500/45 dark:hover:shadow-glow-cyan transition-all"
              >
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-cyan-500/30 bg-gradient-to-br from-cyan-500/15 to-blue-600/15 text-cyan-600 dark:text-cyan-400">
                      <Award className="h-6 w-6" />
                    </div>

                    <div>
                      <div className="flex flex-wrap items-center gap-2.5 mb-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-0.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                          <BadgeCheck className="h-3.5 w-3.5" />
                          Verified Credential
                        </span>
                        <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                          Issued by {cert.issuer} • {cert.date}
                        </span>
                      </div>

                      <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                        {cert.title}
                      </h3>

                      <p className="mt-3 max-w-3xl text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                        {cert.summary}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-2">
                        {cert.skills.map((skill) => (
                          <span
                            key={skill}
                            className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 px-3 py-1 text-xs font-medium text-slate-700 dark:text-slate-300"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Clickable Credential ID Copy Box */}
                  <div className="shrink-0 lg:self-center">
                    <button
                      type="button"
                      onClick={() => handleCopyCredential(cert.credentialId)}
                      title="Click to copy credential ID"
                      className="group flex w-full lg:w-auto flex-col items-start rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-50 dark:bg-[#0B0F19] px-4 py-3 text-left hover:border-cyan-500/60 transition-all"
                    >
                      <span className="flex w-full items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        <span>Credential ID</span>
                        {isCopied ? (
                          <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                            <Check className="h-3.5 w-3.5" />
                            Copied
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-cyan-600 dark:text-cyan-400 group-hover:underline">
                            <Copy className="h-3.5 w-3.5" />
                            Copy
                          </span>
                        )}
                      </span>
                      <code className="mt-1.5 font-mono text-xs sm:text-sm font-semibold text-slate-900 dark:text-cyan-200 break-all">
                        {cert.credentialId}
                      </code>
                    </button>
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
