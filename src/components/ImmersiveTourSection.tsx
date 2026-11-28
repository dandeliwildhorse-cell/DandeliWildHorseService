import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Compass } from 'lucide-react';
import { IMMERSIVE_TOUR_CHAPTERS, buildWhatsAppUrl } from '../data/siteData';
import { useIsDesktop, usePrefersReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export function ImmersiveTourSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [chapterProgress, setChapterProgress] = useState(0);

  const isDesktop = useIsDesktop(1024);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (!isDesktop || reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      triggerRef.current = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: `+=${IMMERSIVE_TOUR_CHAPTERS.length * 95}%`,
        pin: true,
        scrub: true,
        onUpdate: (self) => {
          const total = IMMERSIVE_TOUR_CHAPTERS.length;
          const exact = self.progress * (total - 0.001);
          const idx = Math.min(total - 1, Math.floor(exact));
          setActiveIdx(idx);
          setChapterProgress(exact - idx);
        },
      });
    }, sectionRef);

    return () => {
      triggerRef.current = null;
      ctx.revert();
    };
  }, [isDesktop, reducedMotion]);

  const jumpToChapter = (idx: number) => {
    setActiveIdx(idx);
    if (isDesktop && !reducedMotion && triggerRef.current) {
      const st = triggerRef.current;
      const targetProgress = (idx + 0.15) / IMMERSIVE_TOUR_CHAPTERS.length;
      const y = st.start + (st.end - st.start) * targetProgress;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const current = IMMERSIVE_TOUR_CHAPTERS[activeIdx];
  const overallPct =
    ((activeIdx + (isDesktop && !reducedMotion ? chapterProgress : 1)) /
      IMMERSIVE_TOUR_CHAPTERS.length) *
    100;

  return (
    <section
      id="tour"
      ref={sectionRef}
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-[#0B0F0E] py-20 lg:h-screen lg:py-0"
    >
      {/* Fullscreen Crossfading Depth-Blur Room/Sanctuary Camera Walk */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        {IMMERSIVE_TOUR_CHAPTERS.map((chap, idx) => {
          const isCurrent = idx === activeIdx;
          const scale = isCurrent
            ? 1.03 + (isDesktop && !reducedMotion ? chapterProgress * 0.12 : 0.04)
            : 1.15;

          return (
            <div
              key={chap.id}
              className="absolute inset-0 transition-all duration-1000 ease-out"
              style={{
                opacity: isCurrent ? 1 : 0,
                filter: isCurrent ? 'blur(0px)' : 'blur(10px)',
                transform: `scale(${scale})`,
                willChange: 'transform, opacity, filter',
              }}
            >
              <img
                src={chap.image}
                alt={`${chap.title} — ${chap.label}`}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          );
        })}

        {/* Atmospheric Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0F0E]/92 via-[#0B0F0E]/55 to-[#0B0F0E]/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F0E] via-transparent to-[#0B0F0E]/70" />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-10 px-5 md:px-10 lg:grid-cols-12">
        {/* Left Editorial Chapter Narrative */}
        <div className="lg:col-span-7">
          <div className="mb-4 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-[#D4A857]">
            <Compass className="h-3.5 w-3.5" />
            <span>02 · Immersive Sanctuary Walk-Through</span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 24, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -18, filter: 'blur(6px)' }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="text-xs uppercase tracking-[0.28em] text-[#E8C988]">
                Chapter {current.step} — {current.label}
              </p>
              <h2 className="mt-3 font-serif text-4xl font-light leading-[1.02] text-[#F4EFE6] md:text-6xl lg:text-7xl">
                {current.title}
              </h2>
              <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#F4EFE6]/82 md:text-base">
                {current.subtitle}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Interactive Chapter Selector Pills (Always clickable on Mobile & Desktop) */}
          <div className="mt-8 flex flex-wrap gap-2.5">
            {IMMERSIVE_TOUR_CHAPTERS.map((chap, idx) => (
              <button
                key={chap.id}
                type="button"
                onClick={() => jumpToChapter(idx)}
                className={`rounded-full border px-4 py-2 text-[11px] uppercase tracking-[0.2em] transition-all duration-300 ${
                  idx === activeIdx
                    ? 'border-[#D4A857] bg-[#D4A857] font-semibold text-[#0B0F0E]'
                    : 'border-[#D4A857]/30 bg-[#0B0F0E]/60 text-[#F4EFE6]/80 backdrop-blur-md hover:border-[#D4A857]/70'
                }`}
              >
                {chap.step} · {chap.label.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>

        {/* Right Floating Glass Info Card */}
        <div className="lg:col-span-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={`card-${current.id}`}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="glass-gold rounded-3xl p-6 md:p-8"
            >
              <div className="flex items-center justify-between border-b border-[#D4A857]/20 pb-4">
                <span className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#D4A857]">
                  Space Dossier
                </span>
                <span className="font-serif text-3xl text-[#F4EFE6]/50">{current.step} / 04</span>
              </div>

              <div className="mt-5 grid grid-cols-3 gap-3">
                {current.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-2xl border border-[#F4EFE6]/10 bg-[#0B0F0E]/55 p-3"
                  >
                    <p className="text-[9px] uppercase tracking-[0.2em] text-[#8A9490]">{m.label}</p>
                    <p className="mt-1 font-serif text-base font-medium text-[#F4EFE6] md:text-lg">
                      {m.value}
                    </p>
                  </div>
                ))}
              </div>

              <p className="mt-5 text-xs italic text-[#E8C988]">{current.note}</p>

              <a
                href={buildWhatsAppUrl(
                  `Hi Arun! I'd love photos & live availability for "${current.title}" at Dandeli Wild Horse.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 flex w-full items-center justify-between rounded-full border border-[#D4A857]/60 bg-[#D4A857]/12 px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#F4EFE6] transition-all duration-300 hover:bg-[#D4A857] hover:text-[#0B0F0E]"
              >
                <span>Request Live Room Video</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Far-Right Vertical Gold Progress Rail */}
        <div className="hidden flex-col items-center justify-center gap-4 lg:col-span-1 lg:flex">
          <span className="text-[10px] font-semibold tracking-[0.24em] text-[#D4A857]">
            {current.step}
          </span>
          <div className="relative h-56 w-[2px] overflow-hidden rounded-full bg-[#F4EFE6]/15">
            <div
              className="w-full bg-gradient-to-b from-[#D4A857] to-[#E8C988] transition-all duration-200"
              style={{ height: `${Math.min(100, Math.max(12, overallPct))}%` }}
            />
          </div>
          <span className="text-[10px] tracking-[0.24em] text-[#8A9490]">04</span>
        </div>
      </div>
    </section>
  );
}
