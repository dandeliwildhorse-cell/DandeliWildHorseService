import { ArrowUpRight } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/siteData';

const GOLD_RIBBON_ITEMS = [
  'WINTER & PEAK RAFTING SPECIAL — 20% OFF GROUP & FAMILY STAYS',
  'OCT – MAY KALI RIVER SEASON OPEN',
  'DIRECT WHATSAPP RATES · ZERO OTA COMMISSION',
  'RIVER INN HOMESTAY BAILPAR',
];

const EMERALD_RIBBON_ITEMS = [
  'HUBLI · BELGAUM · GOA 24/7 TAXI PICKUPS',
  'FREE SIGHTSEEING ROUTE CONSULTATION',
  '5.0★ GOOGLE & JUSTDIAL RATED',
  'DANDELI WILD HORSE',
];

export function SeasonRibbon() {
  const offerUrl = buildWhatsAppUrl(
    'Hi Arun / Dandeli Wild Horse! I saw the Winter / Peak Season 20% OFF group & family banner on your site. Please share discounted package rates!'
  );

  return (
    <section
      aria-label="Seasonal Offer Banner"
      className="relative overflow-hidden bg-[#0B0F0E] py-16 md:py-24"
    >
      {/* Back Emerald Counter-Tilted Ribbon */}
      <div className="-mx-8 rotate-[2.2deg] border-y border-[#D4A857]/25 bg-[#0F3D32]/90 py-3.5 opacity-80">
        <div className="flex w-max animate-marquee-right items-center whitespace-nowrap">
          {[...EMERALD_RIBBON_ITEMS, ...EMERALD_RIBBON_ITEMS].map((text, idx) => (
            <div key={`em-${idx}`} className="flex items-center">
              <span className="px-6 text-xs font-semibold uppercase tracking-[0.28em] text-[#F4EFE6]/85">
                {text}
              </span>
              <span className="text-[#D4A857]">◆</span>
            </div>
          ))}
        </div>
      </div>

      {/* Front Hero Warm-Gold Diagonal Sliding Ribbon */}
      <a
        href={offerUrl}
        target="_blank"
        rel="noopener noreferrer"
        data-cursor="CLAIM"
        className="group relative z-10 -mx-8 -mt-6 block -rotate-[2.2deg] border-y border-[#F4EFE6]/30 bg-gradient-to-r from-[#C89A46] via-[#E8C988] to-[#D4A857] py-5 shadow-[0_22px_60px_rgba(0,0,0,0.75)] transition-all duration-300 hover:brightness-105"
      >
        <div className="flex w-max animate-marquee-left items-center whitespace-nowrap">
          {[...GOLD_RIBBON_ITEMS, ...GOLD_RIBBON_ITEMS].map((text, idx) => (
            <div key={`gd-${idx}`} className="flex items-center">
              <span className="px-7 font-serif text-2xl font-semibold tracking-[0.06em] text-[#0B0F0E] md:text-4xl">
                {text}
              </span>
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#0B0F0E] text-[#D4A857]">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>
          ))}
        </div>
      </a>
    </section>
  );
}
