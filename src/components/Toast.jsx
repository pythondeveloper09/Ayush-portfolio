import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Info, X } from 'lucide-react';

/**
 * Floating toast notification stack for clipboard copies, form status, and action feedback.
 */
export default function Toast({ toasts, onDismiss }) {
  return (
    <div
      aria-live="polite"
      className="fixed bottom-5 right-5 z-[60] flex flex-col gap-2.5 max-w-sm w-[calc(100vw-2.5rem)] sm:w-auto pointer-events-none"
    >
      <AnimatePresence>
        {toasts.map((toast) => {
          const isInfo = toast.variant === 'info';
          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              className="pointer-events-auto flex items-start gap-3 rounded-xl border border-slate-200 dark:border-cyan-500/30 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md px-4 py-3 shadow-lg dark:shadow-glow-cyan"
            >
              {isInfo ? (
                <Info className="h-5 w-5 shrink-0 text-sky-500 mt-0.5" />
              ) : (
                <CheckCircle2 className="h-5 w-5 shrink-0 text-cyan-500 mt-0.5" />
              )}
              <div className="flex-1 text-sm">
                <p className="font-medium text-slate-900 dark:text-slate-100">
                  {toast.message}
                </p>
                {toast.subtext && (
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    {toast.subtext}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => onDismiss(toast.id)}
                aria-label="Dismiss notification"
                className="rounded-md p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
