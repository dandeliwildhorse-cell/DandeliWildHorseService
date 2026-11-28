import { useState } from 'react';
import { AnimatePresence, motion, PanInfo } from 'framer-motion';
import { ArrowLeft, ArrowRight, Quote, Star } from 'lucide-react';
import { CLIENT, TESTIMONIALS } from '../data/siteData';
import { MagneticButton } from './MagneticButton';

export function TestimonialsSection() {
  const [order, setOrder] = useState<number[]>(TESTIMONIALS.map((_, i) => i));

  const activeTestimonial = TESTIMONIALS[order[0]];

  const cycleNext = () => {
    setOrder((prev) => [...prev.slice(1), prev[0]]);
  };

  const cyclePrev = () => {
    setOrder((prev) => [prev[prev.length - 1], ...prev.slice(0, -1)]);
  };

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -75 || info.velocity.x < -300) {
      cycleNext();
    } else if (info.offset.x > 75 || info.velocity.x > 300) {
      cyclePrev();
    }
  };

  return (
    <section
      id="reviews"
      className="relative overflow-hidden bg-[#0B0F0E] py-24 md:py-32"
    >
      <div className="bg-radial-emerald pointer-events-none absolute -right-40 top-1/3 h-[540px] w-[540px] rounded-full blur-3xl" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 md:px-10">
        {/* Eyebrow */}
        <div className="mb-12 flex flex-wrap items-center justify-between gap-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#D4A857]">
            07 · Guest Stories &amp; Verified 5.0★ Reviews
          </p>
          <span className="inline-flex items-center gap-2 rounded-full border border-[#D4A857]/35 bg-[#0F1513] px-4 py-1.5 text-[11px] uppercase tracking-[0.2em] text-[#E8C988]">
            <Star className="h-3.5 w-3.5 fill-[#D4A857] text-[#D4A857]" />
            {CLIENT.reviewCountLabel}
          </span>
        </div>

        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Left: Monumental Editorial Pull-Quote + Controls */}
          <div className="lg:col-span-6">
            <Quote className="mb-6 h-10 w-10 text-[#D4A857]/60" />

            <div className="min-h-[200px] md:min-h-[240px]">
              <AnimatePresence mode="wait">
                <motion.blockquote
                  key={activeTestimonial.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="font-serif text-3xl font-light leading-[1.18] text-[#F4EFE6] md:text-5xl"
                >
                  {activeTestimonial.headlineQuote}
                </motion.blockquote>
              </AnimatePresence>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-6 border-t border-[#D4A857]/20 pt-6">
              <div>
                <p className="font-serif text-2xl text-[#E8C988]">
                  {activeTestimonial.author}
                </p>
                <p className="text-xs uppercase tracking-[0.2em] text-[#8A9490]">
                  {activeTestimonial.origin} · Verified on {activeTestimonial.platform}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <MagneticButton
                  onClick={cyclePrev}
                  ariaLabel="Previous guest review"
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-[#D4A857]/40 bg-[#0F1513] text-[#F4EFE6] transition-colors hover:border-[#D4A857] hover:bg-[#D4A857] hover:text-[#0B0F0E]"
                >
                  <ArrowLeft className="h-4 w-4" />
                </MagneticButton>
                <MagneticButton
                  onClick={cycleNext}
                  ariaLabel="Next guest review"
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-[#D4A857]/40 bg-[#0F1513] text-[#F4EFE6] transition-colors hover:border-[#D4A857] hover:bg-[#D4A857] hover:text-[#0B0F0E]"
                >
                  <ArrowRight className="h-4 w-4" />
                </MagneticButton>
              </div>
            </div>
          </div>

          {/* Right: 3D Fanned Draggable Stacked Glass Cards */}
          <div className="relative flex flex-col items-center lg:col-span-6">
            <div
              data-cursor="DRAG"
              className="relative h-[370px] w-full max-w-[460px] [perspective:1200px] sm:h-[390px]"
            >
              {order.map((tIdx, stackPos) => {
                const item = TESTIMONIALS[tIdx];
                const isTop = stackPos === 0;
                const rotateZ = stackPos === 0 ? 0 : stackPos % 2 === 1 ? stackPos * 3.8 : -stackPos * 3.2;
                const translateX = stackPos === 0 ? 0 : stackPos % 2 === 1 ? stackPos * 16 : -stackPos * 14;
                const translateY = stackPos * 14;
                const scale = 1 - stackPos * 0.055;

                return (
                  <motion.div
                    key={item.id}
                    drag={isTop ? 'x' : false}
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.45}
                    onDragEnd={isTop ? handleDragEnd : undefined}
                    onClick={!isTop ? cycleNext : undefined}
                    animate={{
                      x: translateX,
                      y: translateY,
                      scale,
                      rotateZ,
                      opacity: Math.max(0.42, 1 - stackPos * 0.18),
                      zIndex: TESTIMONIALS.length - stackPos,
                    }}
                    whileDrag={{ scale: 1.02, rotateZ: -2 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                    className={`glass-gold absolute inset-0 flex select-none flex-col justify-between rounded-[28px] p-7 md:p-8 ${
                      isTop
                        ? 'cursor-grab border-[#D4A857]/60 active:cursor-grabbing'
                        : 'cursor-pointer border-[#D4A857]/20'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1">
                          {Array.from({ length: item.rating }).map((_, s) => (
                            <Star
                              key={s}
                              className="h-4 w-4 fill-[#D4A857] text-[#D4A857]"
                            />
                          ))}
                        </div>
                        <span className="rounded-full border border-[#D4A857]/35 bg-[#0F3D32]/50 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E8C988]">
                          {item.platform}
                        </span>
                      </div>

                      <p className="mt-6 text-sm leading-relaxed text-[#F4EFE6]/90 md:text-base">
                        “{item.quote}”
                      </p>
                    </div>

                    <div className="border-t border-[#D4A857]/20 pt-4">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D4A857]">
                        {item.packageTag}
                      </p>
                      <div className="mt-1 flex items-baseline justify-between">
                        <span className="font-serif text-xl text-[#F4EFE6]">{item.author}</span>
                        <span className="text-xs text-[#8A9490]">{item.origin}</span>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <p className="mt-12 text-[10px] uppercase tracking-[0.28em] text-[#8A9490]">
              Drag top card left or right · 0{order[0] + 1} / 0{TESTIMONIALS.length}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
