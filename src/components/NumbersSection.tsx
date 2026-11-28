import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { MILESTONE_STATS } from '../data/siteData';
import { usePrefersReducedMotion } from '../hooks/useReducedMotion';

function AnimatedCounter({
  value,
  decimals,
  suffix,
  inView,
}: {
  value: number;
  decimals: number;
  suffix: string;
  inView: boolean;
}) {
  const reducedMotion = usePrefersReducedMotion();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reducedMotion) {
      setDisplay(value);
      return;
    }

    let start: number | null = null;
    const duration = 1400;
    let rafId = 0;

    const tick = (ts: number) => {
      if (start === null) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(eased * value);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplay(value);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, value, reducedMotion]);

  const formatted =
    decimals > 0
      ? display.toFixed(decimals)
      : Math.round(display).toLocaleString('en-IN');

  return (
    <span className="tabular-nums">
      {formatted}
      <span className="text-[#D4A857]">{suffix}</span>
    </span>
  );
}

export function NumbersSection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });

  return (
    <section
      ref={ref}
      aria-label="Dandeli Wild Horse By The Numbers"
      className="relative overflow-hidden border-y border-[#D4A857]/15 bg-[#0D1412] py-24 md:py-32"
    >
      <div className="bg-radial-gold pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="mb-14 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#D4A857]">
              06 · Trusted By Travelers Across India
            </p>
            <h2 className="mt-3 font-serif text-4xl font-light text-[#F4EFE6] md:text-6xl">
              Crafted on <span className="italic text-[#E8C988]">Reputation</span> Alone
            </h2>
          </div>
          <p className="max-w-sm text-xs leading-relaxed text-[#8A9490]">
            Every five-star rating reflects honest pricing, safe hill driving, and local Dandeli
            warmth from our team at River Inn Homestay.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {MILESTONE_STATS.map((stat, idx) => (
            <div key={stat.id} className="group flex flex-col">
              <div className="font-serif text-[clamp(3.6rem,6.4vw,5.8rem)] font-light leading-none tracking-[-0.02em] text-[#F4EFE6]">
                <AnimatedCounter
                  value={stat.value}
                  decimals={stat.decimals}
                  suffix={stat.suffix}
                  inView={inView}
                />
              </div>

              {/* Gold Underline That Draws Smoothly on Scroll */}
              <div className="my-5 h-[1px] w-full overflow-hidden bg-[#F4EFE6]/12">
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
                  transition={{
                    duration: 1.0,
                    delay: 0.15 + idx * 0.14,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{ originX: 0 }}
                  className="h-full w-full bg-gradient-to-r from-[#D4A857] via-[#E8C988] to-transparent"
                />
              </div>

              <h3 className="font-sans text-sm font-semibold uppercase tracking-[0.18em] text-[#F4EFE6]">
                {stat.label}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#8A9490]">{stat.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
