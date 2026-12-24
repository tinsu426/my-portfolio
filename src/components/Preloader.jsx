import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PERSONAL_INFO } from '../data/portfolioData';

export default function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const start = Date.now();
    const duration = 1250; // Crisp, smooth intro without slowing users down

    const tick = () => {
      const elapsed = Date.now() - start;
      const raw = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(raw);

      if (raw < 100) {
        requestAnimationFrame(tick);
      } else {
        setTimeout(() => setExiting(true), 220);
        setTimeout(() => onComplete?.(), 820);
      }
    };

    const raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onComplete]);

  const marqueeItems = Array.from({ length: 6 }, (_, i) => (
    <span key={i} className="mx-8 text-[14vw] font-bold uppercase tracking-tighter text-[#0a0e17]/90 sm:text-[10vw]">
      Full-Stack Developer &nbsp;·&nbsp; UI/UX Designer &nbsp;·&nbsp; Graphic Designer &nbsp;·&nbsp; AI Enthusiast
    </span>
  ));

  return (
    <AnimatePresence>
      {!exiting && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#e0f2f1]"
        >
          {/* Corner monogram matching reference preloader */}
          <div className="fixed left-6 top-6 text-sm font-bold tracking-[0.18em] text-[#0a0e17] sm:left-10 sm:top-8">
            {PERSONAL_INFO.initials}
          </div>

          {/* Subtle corner accent equalizer bars */}
          <div className="fixed right-6 top-6 flex items-end gap-[4px] sm:right-10 sm:top-8" aria-hidden="true">
            <span className="h-4 w-[2.5px] rounded-full bg-[#0a0e17]" />
            <span className="h-2.5 w-[2.5px] rounded-full bg-[#0d9488]" />
            <span className="h-5 w-[2.5px] rounded-full bg-[#0a0e17]" />
            <span className="h-3.5 w-[2.5px] rounded-full bg-[#0a0e17]" />
          </div>

          {/* Background bold marquee */}
          <div className="pointer-events-none select-none overflow-hidden w-full">
            <div className="animate-marquee whitespace-nowrap">{marqueeItems}</div>
          </div>

          {/* Center pill loader with glowing teal border aura */}
          <motion.div
            initial={{ scale: 0.92, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 12, opacity: 0, transition: { duration: 0.65, ease: [0.33, 0.11, 1, 0.72] } }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="absolute flex items-center justify-center"
          >
            <div className="relative overflow-hidden rounded-full bg-[#0a0e17] p-[5px] shadow-[0_22px_50px_rgba(10,14,23,0.35)]">
              {/* Glowing teal rim light */}
              <div
                className="pointer-events-none absolute -left-8 -top-6 h-24 w-44 rounded-full bg-[#2dd4bf] opacity-85 blur-2xl"
                aria-hidden="true"
              />
              <div className="relative flex min-w-[240px] items-center justify-between gap-6 rounded-full bg-[#05080f] px-8 py-4 sm:min-w-[280px] sm:px-10 sm:py-5">
                <span className="text-xs font-semibold uppercase tracking-[0.26em] text-white sm:text-sm">
                  {progress < 100 ? 'Loading' : 'Welcome'}
                </span>
                <span className="font-mono text-xs font-medium tracking-wider text-[#5eead4] sm:text-sm">
                  {progress}%
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
