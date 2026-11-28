import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { usePrefersReducedMotion } from '../hooks/useReducedMotion';

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const reducedMotion = usePrefersReducedMotion();
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      setDone(true);
      onComplete();
      return;
    }

    let start: number | null = null;
    const duration = 1250;
    let rafId = 0;

    const step = (ts: number) => {
      if (start === null) start = ts;
      const elapsed = ts - start;
      const t = Math.min(elapsed / duration, 1);
      // Smooth cubic ease-out counter
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setTimeout(() => {
          setDone(true);
          onComplete();
        }, 180);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete, reducedMotion]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          role="status"
          aria-label="Loading Dandeli Wild Horse"
          initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{
            clipPath: 'inset(0% 0% 100% 0%)',
            transition: { duration: 0.9, ease: [0.77, 0, 0.175, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#0B0F0E] px-6 py-10 md:px-14 md:py-14"
        >
          {/* Subtle emerald atmospheric vignette */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(15,61,50,0.34),transparent_65%)]" />

          {/* Top Editorial Meta */}
          <div className="relative z-10 flex items-center justify-between text-[11px] uppercase tracking-[0.28em] text-[#8A9490]">
            <span>DANDELI WILD HORSE</span>
            <span className="hidden sm:inline text-[#D4A857]">RIVER INN HOMESTAY · BAILPAR</span>
            <span>15.236° N · 74.617° E</span>
          </div>

          {/* Center Counter + Gold Drawing Line */}
          <div className="relative z-10 mx-auto w-full max-w-4xl">
            <div className="mb-4 flex items-end justify-between">
              <div>
                <p className="text-[11px] uppercase tracking-[0.3em] text-[#D4A857]">
                  Entering the Western Ghats
                </p>
                <p className="mt-1 font-serif text-2xl italic text-[#F4EFE6]/85 md:text-3xl">
                  Sleep Under Stories
                </p>
              </div>
              <div className="font-serif text-6xl font-light tabular-nums leading-none text-[#F4EFE6] md:text-8xl">
                {String(progress).padStart(3, '0')}
                <span className="ml-1 text-2xl text-[#D4A857] md:text-3xl">%</span>
              </div>
            </div>

            {/* Precision Gold Line That Draws 0-100% */}
            <div className="relative h-[1px] w-full overflow-hidden bg-[#F4EFE6]/12">
              <motion.div
                className="h-full bg-gradient-to-r from-[#0F3D32] via-[#D4A857] to-[#F4EFE6]"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Bottom Accent */}
          <div className="relative z-10 flex items-center justify-between text-[10px] uppercase tracking-[0.28em] text-[#8A9490]">
            <span>HOMESTAYS · KALI RAFTING · 24/7 CABS</span>
            <span className="text-[#D4A857]">5.0 ★ GOOGLE & JUSTDIAL</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
