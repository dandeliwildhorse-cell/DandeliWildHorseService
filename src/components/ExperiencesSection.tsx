import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Binoculars,
  CalendarClock,
  Compass,
  Flame,
  Mountain,
  Waves,
  Wind,
} from 'lucide-react';
import { EXPERIENCES_BENTO, ExperienceTile, buildWhatsAppUrl } from '../data/siteData';

const ICON_MAP = {
  waves: Waves,
  binoculars: Binoculars,
  compass: Compass,
  flame: Flame,
  wind: Wind,
  mountain: Mountain,
};

function BentoExperienceCard({ tile, index }: { tile: ExperienceTile; index: number }) {
  const [hovered, setHovered] = useState(false);
  const [glow, setGlow] = useState({ x: 50, y: 50 });
  const Icon = ICON_MAP[tile.iconName];

  const spanClass =
    tile.span === 'large'
      ? 'md:col-span-2 lg:col-span-7 lg:row-span-2 min-h-[420px] lg:min-h-[540px]'
      : tile.span === 'tall'
      ? 'md:col-span-1 lg:col-span-5 lg:row-span-2 min-h-[380px] lg:min-h-[540px]'
      : tile.span === 'wide'
      ? 'md:col-span-2 lg:col-span-6 min-h-[320px]'
      : 'md:col-span-1 lg:col-span-6 min-h-[320px]';

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setGlow({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  const waUrl = buildWhatsAppUrl(
    `Hi Arun / Dandeli Wild Horse! Please share pricing & slots for "${tile.title}" in Dandeli.`
  );

  return (
    <motion.article
      data-cursor="EXPLORE"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onMouseMove={handleMouseMove}
      initial={{ opacity: 0, clipPath: 'inset(10% 0% 0% 0%)', y: 26 }}
      whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)', y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.75, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative flex flex-col justify-between overflow-hidden rounded-[26px] border border-[#D4A857]/22 bg-[#0F1513] p-6 transition-colors duration-500 hover:border-[#D4A857]/60 md:p-7 ${spanClass}`}
    >
      {/* Motion-on-Hover Atmospheric Image Layer */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          src={tile.image}
          alt={tile.title}
          loading="lazy"
          className={`h-full w-full object-cover transition-transform duration-[1800ms] ease-out ${
            hovered ? 'scale-110 brightness-95' : 'scale-100 brightness-75'
          }`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F0E] via-[#0B0F0E]/55 to-[#0B0F0E]/20" />
        {/* Hover Cursor Gold Spotlight */}
        <div
          className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background: `radial-gradient(400px circle at ${glow.x}% ${glow.y}%, rgba(212,168,87,0.22), transparent 65%)`,
          }}
        />
      </div>

      {/* Top Row: Animated Icon + Duration Pill */}
      <div className="relative z-10 flex items-start justify-between gap-3">
        <motion.div
          animate={hovered ? { rotate: [0, -8, 8, 0], scale: 1.08 } : { rotate: 0, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#D4A857]/40 bg-[#0B0F0E]/70 text-[#D4A857] backdrop-blur-md"
        >
          <Icon className="h-5 w-5" />
        </motion.div>

        <span className="rounded-full border border-[#F4EFE6]/15 bg-[#0B0F0E]/65 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.22em] text-[#F4EFE6]/85 backdrop-blur-md">
          {tile.duration}
        </span>
      </div>

      {/* Bottom Editorial Copy */}
      <div className="relative z-10 mt-10">
        <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#D4A857]">
          {tile.tag}
        </p>
        <h3 className="mt-2 font-serif text-3xl font-normal leading-tight text-[#F4EFE6] md:text-4xl">
          {tile.title}
        </h3>
        <p className="mt-2.5 max-w-xl text-xs leading-relaxed text-[#F4EFE6]/80 md:text-sm">
          {tile.description}
        </p>

        {/* Seasonal Transparency Notice (Critical for Oct-May Rafting) */}
        {tile.seasonNote && (
          <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#D4A857]/35 bg-[#0F3D32]/55 px-3.5 py-1.5 text-[11px] text-[#E8C988] backdrop-blur-md">
            <CalendarClock className="h-3.5 w-3.5 shrink-0 text-[#D4A857]" />
            <span>{tile.seasonNote}</span>
          </div>
        )}

        <div className="mt-5 flex items-center justify-between border-t border-[#F4EFE6]/12 pt-4">
          <span className="text-[10px] uppercase tracking-[0.22em] text-[#8A9490] group-hover:text-[#E8C988]">
            Book standalone or inside 1N/2D Package
          </span>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Book ${tile.title} via WhatsApp`}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4A857]/45 bg-[#0B0F0E]/70 text-[#D4A857] transition-all duration-300 group-hover:bg-[#D4A857] group-hover:text-[#0B0F0E]"
          >
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </motion.article>
  );
}

export function ExperiencesSection() {
  return (
    <section id="experiences" className="relative bg-[#0B0F0E] py-24 md:py-32">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        {/* Header */}
        <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#D4A857]">
              03 · Water, Wildlife &amp; Nightfall Rituals
            </p>
            <h2 className="mt-3 font-serif text-4xl font-light leading-[1.02] text-[#F4EFE6] md:text-6xl lg:text-7xl">
              Wild by Day, <span className="italic text-[#E8C988]">Fireside</span> by Dusk
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#8A9490]">
            Whether you’re chasing Grade III rapids on the Kali River (October–May) or exploring
            monsoon jungle safaris, hornbill trails, and ancient caves year-round—we choreograph
            every transfer and slot seamlessly.
          </p>
        </div>

        {/* Asymmetric Luxury Bento Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12">
          {EXPERIENCES_BENTO.map((tile, idx) => (
            <BentoExperienceCard key={tile.id} tile={tile} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
