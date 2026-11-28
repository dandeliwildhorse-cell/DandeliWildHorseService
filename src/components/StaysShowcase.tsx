import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, MapPin, Phone, Sparkles } from 'lucide-react';
import { CLIENT, STAYS_SHOWCASE, StayItem, buildWhatsAppUrl } from '../data/siteData';
import { useIsDesktop, usePrefersReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

interface TiltStayCardProps {
  stay: StayItem;
  isActive: boolean;
  onActivate: () => void;
}

function TiltStayCard({ stay, isActive, onActivate }: TiltStayCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, hovering: false });
  const isDesktop = useIsDesktop(1024);
  const reducedMotion = usePrefersReducedMotion();

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDesktop || reducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 9,
      ry: (px - 0.5) * 9,
      gx: px * 100,
      gy: py * 100,
      hovering: true,
    });
  };

  const handleLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, hovering: false });
  };

  const waUrl = buildWhatsAppUrl(
    `Hi Arun / Dandeli Wild Horse! I'm interested in "${stay.name}" (${stay.price} ${stay.priceUnit}). Please share availability & details.`
  );

  return (
    <article
      ref={cardRef}
      data-cursor="VIEW"
      onMouseMove={handleMove}
      onMouseEnter={onActivate}
      onMouseLeave={handleLeave}
      style={{
        transform: `perspective(1100px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(${
          isActive ? 1.03 : 0.96
        })`,
        transition: tilt.hovering
          ? 'transform 0.14s ease-out, border-color 0.4s ease'
          : 'transform 0.65s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.4s ease',
      }}
      className={`group relative flex h-[540px] w-[84vw] shrink-0 flex-col justify-between overflow-hidden rounded-[26px] border bg-[#0F1513] sm:w-[420px] md:h-[580px] md:w-[440px] lg:w-[460px] ${
        isActive
          ? 'border-[#D4A857]/65 shadow-[0_32px_90px_-20px_rgba(0,0,0,0.9)]'
          : 'border-[#D4A857]/20 opacity-85'
      }`}
    >
      {/* Background Image with Parallax Scale */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          src={stay.image}
          alt={`${stay.name} — ${stay.location}`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F0E] via-[#0B0F0E]/45 to-[#0B0F0E]/20" />
        {/* Cursor-following warm gold hover glow */}
        <div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background: `radial-gradient(360px circle at ${tilt.gx}% ${tilt.gy}%, rgba(212,168,87,0.22), transparent 65%)`,
          }}
        />
      </div>

      {/* Top Row: Index Number + Category */}
      <div className="relative z-10 flex items-start justify-between p-6">
        <span className="rounded-full border border-[#D4A857]/35 bg-[#0B0F0E]/65 px-3.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.24em] text-[#E8C988] backdrop-blur-md">
          {stay.category}
        </span>
        <span className="font-serif text-4xl font-light leading-none text-[#F4EFE6]/35 transition-colors duration-300 group-hover:text-[#D4A857]">
          {stay.index}
        </span>
      </div>

      {/* Bottom Editorial Details + Price + Actions */}
      <div className="relative z-10 p-6">
        <div className="mb-2 flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-[#D4A857]">
          <MapPin className="h-3.5 w-3.5" />
          <span>{stay.location}</span>
        </div>

        <h3 className="font-serif text-3xl font-normal leading-tight text-[#F4EFE6] md:text-4xl">
          {stay.name}
        </h3>

        <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-[#F4EFE6]/78 md:text-sm">
          {stay.description}
        </p>

        {/* Highlight Pills */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {stay.highlights.map((h) => (
            <span
              key={h}
              className="rounded-full border border-[#F4EFE6]/15 bg-[#0B0F0E]/55 px-2.5 py-1 text-[10px] tracking-wide text-[#F4EFE6]/85 backdrop-blur-sm"
            >
              {h}
            </span>
          ))}
        </div>

        {/* Active Price & CTA Reveal Bar */}
        <div
          className={`mt-5 flex items-center justify-between border-t border-[#D4A857]/25 pt-4 transition-all duration-500 ${
            isActive ? 'translate-y-0 opacity-100' : 'translate-y-1 opacity-90'
          }`}
        >
          <div>
            <p className="font-serif text-2xl font-medium text-[#E8C988] md:text-3xl">
              {stay.price}
            </p>
            <p className="text-[10px] uppercase tracking-[0.16em] text-[#8A9490]">
              {stay.priceUnit}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={`tel:${CLIENT.phoneRaw}`}
              aria-label={`Call about ${stay.name}`}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D4A857]/40 bg-[#0B0F0E]/70 text-[#F4EFE6] transition-colors hover:border-[#D4A857] hover:text-[#D4A857]"
            >
              <Phone className="h-4 w-4" />
            </a>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-[#D4A857] px-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0B0F0E] transition-all duration-300 hover:bg-[#E8C988]"
            >
              <span>Inquire</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}

export function StaysShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);

  const isDesktop = useIsDesktop(1024);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (!isDesktop || reducedMotion || !sectionRef.current || !trackRef.current) return;

    const ctx = gsap.context(() => {
      const track = trackRef.current!;
      const getScrollAmount = () => Math.max(0, track.scrollWidth - window.innerWidth + 120);

      gsap.to(track, {
        x: () => -getScrollAmount(),
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: () => `+=${getScrollAmount() + 260}`,
          pin: true,
          scrub: 0.9,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            setScrollProgress(self.progress);
            const idx = Math.min(
              STAYS_SHOWCASE.length - 1,
              Math.round(self.progress * (STAYS_SHOWCASE.length - 1))
            );
            setActiveIndex(idx);
          },
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [isDesktop, reducedMotion]);

  return (
    <section
      id="stays"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#0B0F0E] py-20 lg:flex lg:min-h-screen lg:flex-col lg:justify-center lg:py-16"
    >
      {/* Ambient Emerald Glow */}
      <div className="bg-radial-emerald pointer-events-none absolute -left-40 top-1/4 h-[520px] w-[520px] rounded-full blur-3xl" />

      {/* Section Header */}
      <div className="relative z-10 mx-auto mb-10 flex w-full max-w-[1440px] flex-col justify-between gap-6 px-5 md:px-10 lg:mb-12 lg:flex-row lg:items-end">
        <div>
          <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-[#D4A857]">
            <Sparkles className="h-3.5 w-3.5" />
            01 · Curated Stays &amp; Sanctuaries
          </p>
          <h2 className="mt-3 font-serif text-4xl font-light leading-[1.02] text-[#F4EFE6] md:text-6xl lg:text-7xl">
            Where the Jungle <span className="italic text-[#E8C988]">Breathes</span> With You
          </h2>
        </div>

        <div className="max-w-md">
          <p className="text-sm leading-relaxed text-[#8A9490]">
            From our flagship <span className="text-[#F4EFE6]">River Inn Homestay</span> in Bailpar
            to elevated forest cottages, pool resorts, and starlit riverside camps—every stay is
            personally vetted by Arun Kumar.
          </p>
          {/* Progress indicator */}
          <div className="mt-4 hidden items-center gap-3 lg:flex">
            <span className="text-[10px] uppercase tracking-[0.24em] text-[#D4A857]">
              Scroll to Glide · 0{activeIndex + 1} / 0{STAYS_SHOWCASE.length}
            </span>
            <div className="h-[1px] flex-1 bg-[#F4EFE6]/15">
              <div
                className="h-full bg-[#D4A857] transition-all duration-150"
                style={{ width: `${Math.max(12, scrollProgress * 100)}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Horizontal Card Track (Pinned Scroll on Desktop, Smooth Snap Swipe on Mobile) */}
      <div
        ref={trackRef}
        className="relative z-10 flex gap-6 overflow-x-auto px-5 pb-6 pt-2 [scrollbar-width:none] lg:w-max lg:overflow-visible lg:px-14 [&::-webkit-scrollbar]:hidden"
      >
        {STAYS_SHOWCASE.map((stay, idx) => (
          <TiltStayCard
            key={stay.id}
            stay={stay}
            isActive={idx === activeIndex}
            onActivate={() => setActiveIndex(idx)}
          />
        ))}
      </div>
    </section>
  );
}
