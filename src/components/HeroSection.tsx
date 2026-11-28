import React, { Suspense, lazy, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Compass,
  Phone,
  Star,
  Users,
} from 'lucide-react';
import { CLIENT, buildWhatsAppUrl } from '../data/siteData';
import { useIsDesktop, usePrefersReducedMotion } from '../hooks/useReducedMotion';
import { FireflyCanvas } from './FireflyCanvas';
import { MagneticButton } from './MagneticButton';

const LanternScene3D = lazy(() => import('./LanternScene3D'));

class WebGLErrorBoundary extends React.Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function LanternFallbackEmblem() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center">
      <svg
        viewBox="0 0 120 170"
        className="h-56 w-40 drop-shadow-[0_0_32px_rgba(212,168,87,0.55)]"
        aria-hidden="true"
      >
        <circle cx="60" cy="18" r="10" fill="none" stroke="#D4A857" strokeWidth="2.5" />
        <path d="M28 52 L60 26 L92 52 Z" fill="#0F3D32" stroke="#D4A857" strokeWidth="2" />
        <rect
          x="32"
          y="52"
          width="56"
          height="78"
          rx="8"
          fill="rgba(212,168,87,0.12)"
          stroke="#D4A857"
          strokeWidth="2"
        />
        <ellipse cx="60" cy="92" rx="12" ry="22" fill="#FFCA6B" opacity="0.9" />
        <ellipse cx="60" cy="96" rx="6" ry="12" fill="#FFF4D6" />
        <rect x="24" y="130" width="72" height="14" rx="4" fill="#D4A857" />
      </svg>
    </div>
  );
}

const HERO_PLATES = [
  {
    src: '/media/bonfire-night.webp',
    alt: 'Night forest cabin with warm glowing windows and stone bonfire pit in Dandeli',
    caption: 'Nightfall · Forest Firepit & Warm Cabins',
  },
  {
    src: '/media/hero-kali-valley.webp',
    alt: 'Aerial misty Kali River winding through lush Dandeli Western Ghats forest',
    caption: 'Dawn · Kali River Valley, Western Ghats',
  },
  {
    src: '/media/river-inn-twilight.webp',
    alt: 'River Inn Homestay Bailpar glowing under golden pathway lights at twilight',
    caption: 'Dusk · River Inn Homestay, Bailpar',
  },
];

interface HeroSectionProps {
  ready: boolean;
}

export function HeroSection({ ready }: HeroSectionProps) {
  const isDesktop = useIsDesktop(1024);
  const reducedMotion = usePrefersReducedMotion();

  const [plateIdx, setPlateIdx] = useState(0);
  const [barFocused, setBarFocused] = useState(false);

  // 4-field high-converting inquiry state
  const [checkIn, setCheckIn] = useState('');
  const [guests, setGuests] = useState('4 Guests');
  const [pkgType, setPkgType] = useState('1N/2D Stay + Activities');
  const [phone, setPhone] = useState('');
  const [submittedPreview, setSubmittedPreview] = useState(false);

  // Smooth cinematic backdrop crossfade
  useEffect(() => {
    if (reducedMotion) return;
    const interval = setInterval(() => {
      setPlateIdx((prev) => (prev + 1) % HERO_PLATES.length);
    }, 6800);
    return () => clearInterval(interval);
  }, [reducedMotion]);

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const datePart = checkIn ? `Check-in: ${checkIn}` : 'Check-in: Flexible dates';
    const phonePart = phone.trim() ? ` | My Phone: ${phone.trim()}` : '';
    const msg = `Hi Arun / Dandeli Wild Horse! I'd like an instant quote.\n• ${datePart}\n• Guests: ${guests}\n• Package: ${pkgType}${phonePart}`;
    setSubmittedPreview(true);
    window.open(buildWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
  };

  const headlineLines = ['Sleep Under', 'Stories'];

  return (
    <section
      id="hero"
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#0B0F0E] pb-10 pt-28 md:pb-14 md:pt-32"
    >
      {/* Fullscreen Cinematic Looping Backdrop (or Optional <3MB Muted Video) */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        {CLIENT.heroVideoSrc ? (
          <video
            autoPlay
            muted
            loop
            playsInline
            poster="/media/bonfire-night.webp"
            className="h-full w-full object-cover opacity-75"
          >
            <source src={CLIENT.heroVideoSrc} type="video/mp4" />
          </video>
        ) : (
          <AnimatePresence mode="sync">
            <motion.img
              key={HERO_PLATES[plateIdx].src}
              src={HERO_PLATES[plateIdx].src}
              alt={HERO_PLATES[plateIdx].alt}
              initial={{ opacity: 0, scale: 1.08 }}
              animate={{ opacity: 0.72, scale: 1.02 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.9, ease: [0.22, 1, 0.36, 1] }}
              className="animate-ken-burns absolute inset-0 h-full w-full object-cover"
            />
          </AnimatePresence>
        )}

        {/* Deep Cinematic Gradients for AAA Legibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B0F0E]/82 via-[#0B0F0E]/38 to-[#0B0F0E]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0F0E]/92 via-[#0B0F0E]/45 to-[#0F3D32]/25" />
      </div>

      {/* Firefly Atmosphere */}
      <FireflyCanvas density={34} className="z-[2]" />

      {/* Main Hero Editorial Grid */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 items-center gap-8 px-5 md:px-10 lg:grid-cols-12">
        {/* Left: Giant Letter-by-Letter Editorial Headline & Brand Story */}
        <div className="lg:col-span-8">
          {/* Verified Reputation & Location Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mb-6 flex flex-wrap items-center gap-3"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D4A857]/40 bg-[#0B0F0E]/65 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.26em] text-[#D4A857] backdrop-blur-md">
              <Star className="h-3 w-3 fill-[#D4A857] text-[#D4A857]" />
              5.0★ Rated · Google &amp; Justdial
            </span>
            <span className="text-[11px] uppercase tracking-[0.26em] text-[#F4EFE6]/75">
              Bailpar · Near Kali River Bridge · Dandeli
            </span>
          </motion.div>

          {/* Giant Editorial Headline "Sleep Under Stories" — Letter-by-Letter Mask Reveal */}
          <h1 className="font-serif font-light leading-[0.9] tracking-[-0.02em] text-[#F4EFE6] text-[clamp(3.6rem,10vw,8.9rem)]">
            {headlineLines.map((line, lineIdx) => {
              const offset = lineIdx === 0 ? 0 : headlineLines[0].length;
              return (
                <span key={line} className="block overflow-hidden pb-2">
                  {line.split('').map((char, idx) => (
                    <motion.span
                      key={`${lineIdx}-${idx}`}
                      className={`inline-block ${
                        lineIdx === 1 ? 'italic text-[#E8C988]' : ''
                      }`}
                      initial={reducedMotion ? { y: 0, opacity: 1 } : { y: '115%', opacity: 0 }}
                      animate={ready ? { y: '0%', opacity: 1 } : {}}
                      transition={{
                        duration: 0.85,
                        delay: 0.14 + (offset + idx) * 0.032,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      {char === ' ' ? '\u00A0' : char}
                    </motion.span>
                  ))}
                </span>
              );
            })}
          </h1>

          {/* Concise Brand & Service Descriptor */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.62 }}
            className="mt-6 max-w-2xl text-sm font-light leading-relaxed text-[#F4EFE6]/82 md:text-base"
          >
            Welcome to <strong className="font-medium text-[#F4EFE6]">{CLIENT.gbpFullName}</strong>
            . Hosted by <span className="text-[#E8C988]">{CLIENT.ownerName}</span> at{' '}
            <span className="text-[#F4EFE6]">River Inn Homestay</span>—combining twilight jungle
            stays, Kali River white-water rafting, wildlife safaris, and 24/7 private cabs from
            Hubli, Belgaum &amp; Goa.
          </motion.p>

          {/* Scene Plate Indicator + Quick Trust Pills */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={ready ? { opacity: 1 } : {}}
            transition={{ duration: 0.9, delay: 0.82 }}
            className="mt-7 flex flex-wrap items-center gap-6"
          >
            <div className="flex items-center gap-2">
              {HERO_PLATES.map((p, i) => (
                <button
                  key={p.src}
                  type="button"
                  onClick={() => setPlateIdx(i)}
                  aria-label={`Show scene ${p.caption}`}
                  className={`h-1.5 rounded-full transition-all duration-500 ${
                    i === plateIdx ? 'w-10 bg-[#D4A857]' : 'w-3 bg-[#F4EFE6]/30 hover:bg-[#F4EFE6]/60'
                  }`}
                />
              ))}
              <span className="ml-2 text-[10px] uppercase tracking-[0.22em] text-[#8A9490]">
                {HERO_PLATES[plateIdx].caption}
              </span>
            </div>
          </motion.div>
        </div>

        {/* Right: 3D Floating Brass Lantern (R3F Desktop Only) OR Lightweight Parallax Emblem (Mobile) */}
        <div className="relative flex items-center justify-center lg:col-span-4">
          {isDesktop && !reducedMotion ? (
            <div
              data-cursor="3D"
              className="relative h-[430px] w-full max-w-[390px] xl:h-[470px]"
            >
              <div className="bg-radial-gold pointer-events-none absolute inset-0 rounded-full blur-2xl" />
              <WebGLErrorBoundary fallback={<LanternFallbackEmblem />}>
                <Suspense
                  fallback={
                    <div className="flex h-full items-center justify-center text-[10px] uppercase tracking-[0.28em] text-[#D4A857]/70">
                      Lighting Lantern…
                    </div>
                  }
                >
                  <LanternScene3D />
                </Suspense>
              </WebGLErrorBoundary>
              <p className="pointer-events-none absolute bottom-2 inset-x-0 text-center text-[10px] uppercase tracking-[0.28em] text-[#8A9490]">
                Move cursor · Interactive Sanctuary Lantern
              </p>
            </div>
          ) : (
            <div className="my-2 flex items-center gap-4 rounded-2xl border border-[#D4A857]/25 bg-[#0B0F0E]/60 px-5 py-3.5 backdrop-blur-md lg:hidden">
              {/* Lightweight SVG Lantern Fallback for Mobile Lighthouse >85 */}
              <svg
                viewBox="0 0 64 84"
                className="h-12 w-10 shrink-0 drop-shadow-[0_0_16px_rgba(212,168,87,0.65)]"
                aria-hidden="true"
              >
                <circle cx="32" cy="10" r="5" fill="none" stroke="#D4A857" strokeWidth="2" />
                <path d="M18 26 L32 14 L46 26 Z" fill="#0F3D32" stroke="#D4A857" strokeWidth="1.5" />
                <rect x="20" y="26" width="24" height="36" rx="4" fill="rgba(212,168,87,0.16)" stroke="#D4A857" strokeWidth="1.6" />
                <ellipse cx="32" cy="45" rx="5" ry="9" fill="#FFCA6B" />
                <rect x="16" y="62" width="32" height="7" rx="2" fill="#D4A857" />
              </svg>
              <div>
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#D4A857]">
                  Direct Local Host
                </p>
                <p className="font-serif text-lg text-[#F4EFE6]">
                  River Inn Homestay &amp; 24/7 Cabs
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Glass 4-Field Instant Inquiry Bar (Expands on Focus) */}
      <div className="relative z-20 mx-auto mt-8 w-full max-w-[1320px] px-5 md:px-10">
        <motion.form
          onSubmit={handleInquirySubmit}
          onFocus={() => setBarFocused(true)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node)) {
              setBarFocused(false);
            }
          }}
          animate={{
            scale: barFocused ? 1.015 : 1,
            borderColor: barFocused ? 'rgba(212,168,87,0.65)' : 'rgba(212,168,87,0.28)',
          }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="glass-gold rounded-2xl p-4 md:rounded-full md:p-2.5 md:pl-6"
        >
          <div className="grid grid-cols-1 items-center gap-3 md:grid-cols-12 md:gap-2">
            {/* Field 1: Check-In Date */}
            <label className="flex flex-col border-b border-[#D4A857]/15 pb-2.5 md:col-span-2 md:border-b-0 md:border-r md:pb-0 md:pr-3">
              <span className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D4A857]">
                <Calendar className="h-3 w-3" /> Check-In
              </span>
              <input
                type="date"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                aria-label="Check-in Date"
                className="mt-1 bg-transparent text-xs font-medium text-[#F4EFE6] [color-scheme:dark] focus:outline-none"
              />
            </label>

            {/* Field 2: Guests */}
            <label className="flex flex-col border-b border-[#D4A857]/15 pb-2.5 md:col-span-2 md:border-b-0 md:border-r md:px-3 md:pb-0">
              <span className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D4A857]">
                <Users className="h-3 w-3" /> Guests
              </span>
              <select
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                aria-label="Number of Guests"
                className="mt-1 bg-transparent text-xs font-medium text-[#F4EFE6] focus:outline-none [&>option]:bg-[#0B0F0E]"
              >
                <option value="2 Guests (Couple)">2 Guests (Couple)</option>
                <option value="4 Guests">4 Guests</option>
                <option value="6–10 Group">6–10 Friends / Family</option>
                <option value="12–25+ Group">12–25+ Corporate / College</option>
              </select>
            </label>

            {/* Field 3: Package Type */}
            <label className="flex flex-col border-b border-[#D4A857]/15 pb-2.5 md:col-span-3 md:border-b-0 md:border-r md:px-3 md:pb-0">
              <span className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D4A857]">
                <Compass className="h-3 w-3" /> Experience
              </span>
              <select
                value={pkgType}
                onChange={(e) => setPkgType(e.target.value)}
                aria-label="Package Type"
                className="mt-1 bg-transparent text-xs font-medium text-[#F4EFE6] focus:outline-none [&>option]:bg-[#0B0F0E]"
              >
                <option value="1N/2D Stay + Activities">1N/2D Stay + Rafting + Meals</option>
                <option value="Day Outing Package">Day Outing + Water Sports</option>
                <option value="2N/3D Stay + Safari + Cab">2N/3D Stay + Jungle Safari + Cab</option>
                <option value="Taxi & Transfers Only">Taxi Only (Hubli / Goa / Belgaum)</option>
              </select>
            </label>

            {/* Field 4: Phone Number */}
            <label className="flex flex-col pb-1 md:col-span-2 md:px-3 md:pb-0">
              <span className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D4A857]">
                <Phone className="h-3 w-3" /> Your Phone
              </span>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98XXX XXXXX"
                aria-label="Your Phone Number"
                className="mt-1 bg-transparent text-xs font-medium text-[#F4EFE6] placeholder:text-[#8A9490]/75 focus:outline-none"
              />
            </label>

            {/* Submit CTA */}
            <div className="md:col-span-3 md:flex md:justify-end">
              <MagneticButton
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#D4A857] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#0B0F0E] transition-all duration-300 hover:bg-[#E8C988] hover:shadow-goldGlow md:w-auto"
              >
                <span>Instant Quote</span>
                <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>
            </div>
          </div>

          {submittedPreview && (
            <div className="mt-3 flex items-center justify-between border-t border-[#D4A857]/20 pt-2.5 text-xs text-[#E8C988] md:px-2">
              <span className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#D4A857]" />
                WhatsApp chat opened with Arun Kumar ({CLIENT.phoneDisplay}) — we respond within
                minutes!
              </span>
              <button
                type="button"
                onClick={() => setSubmittedPreview(false)}
                className="text-[10px] uppercase tracking-widest text-[#8A9490] hover:text-[#F4EFE6]"
              >
                Dismiss
              </button>
            </div>
          )}
        </motion.form>
      </div>
    </section>
  );
}
