import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

interface IntroCurtainProps {
  onComplete: () => void;
}

export const IntroCurtain: React.FC<IntroCurtainProps> = ({ onComplete }) => {
  const prefersReduced = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (prefersReduced) {
      setDone(true);
      onComplete();
      return;
    }

    const start = performance.now();
    const duration = 850;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setDone(true);
          onComplete();
        }, 160);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete, prefersReduced]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="intro-curtain"
          initial={{ y: 0 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.78, ease: [0.77, 0, 0.175, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#241A14] px-6 py-8 text-[#F2E9DD] sm:px-12 no-print"
        >
          {/* Top hairline metadata */}
          <div className="flex items-center justify-between border-b border-[#F2E9DD]/14 pb-4 font-mono text-[11px] uppercase tracking-[0.22em] text-[#C4B19C]">
            <span>Portfolio · Edition 2026</span>
            <span>New Delhi, IN</span>
          </div>

          {/* Center kinetic signature */}
          <div className="flex flex-col items-center justify-center text-center">
            <div className="overflow-hidden">
              <motion.p
                initial={{ y: '100%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="font-mono text-xs uppercase tracking-[0.34em] text-[#C89666]"
              >
                Frontend &amp; Full Stack Engineer
              </motion.p>
            </div>
            <div className="mt-3 overflow-hidden">
              <motion.div
                initial={{ y: '110%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-5xl font-extrabold tracking-[-0.04em] sm:text-7xl md:text-8xl"
              >
                TUSHAR<span className="text-[#C89666]">.</span>
              </motion.div>
            </div>
          </div>

          {/* Bottom live counter + tan progress bar */}
          <div className="space-y-3">
            <div className="h-[1px] w-full overflow-hidden bg-[#F2E9DD]/14">
              <motion.div
                className="h-full bg-[#C89666]"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.2em]">
              <span className="text-[#C4B19C]">React.js · .NET Core · ASP.NET</span>
              <span className="tabular-nums text-[#F2E9DD]">
                {String(progress).padStart(3, '0')}%
              </span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
