import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Compass, ExternalLink, Map, MapPin, Navigation } from 'lucide-react';
import { CLIENT, DANDELI_MAP_PINS, buildWhatsAppUrl } from '../data/siteData';

export function InteractiveMapSection() {
  const [selectedId, setSelectedId] = useState(DANDELI_MAP_PINS[0].id);
  const [mapMode, setMapMode] = useState<'stylized' | 'google'>('stylized');

  const selected =
    DANDELI_MAP_PINS.find((p) => p.id === selectedId) ?? DANDELI_MAP_PINS[0];
  const hq = DANDELI_MAP_PINS[0];

  return (
    <section
      id="map"
      className="relative overflow-hidden border-t border-[#D4A857]/15 bg-[#0B0F0E] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        {/* Header */}
        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-[#D4A857]">
              <Compass className="h-3.5 w-3.5" />
              05 · Interactive Wilderness Atlas
            </p>
            <h2 className="mt-3 font-serif text-4xl font-light leading-[1.02] text-[#F4EFE6] md:text-6xl lg:text-7xl">
              Mapped From <span className="italic text-[#E8C988]">Bailpar</span> to Every Trail
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex rounded-full border border-[#D4A857]/30 bg-[#0F1513] p-1">
              <button
                type="button"
                onClick={() => setMapMode('stylized')}
                className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] transition-all ${
                  mapMode === 'stylized'
                    ? 'bg-[#D4A857] text-[#0B0F0E]'
                    : 'text-[#F4EFE6]/75 hover:text-[#F4EFE6]'
                }`}
              >
                <Map className="h-3.5 w-3.5" />
                <span>Wilderness Atlas</span>
              </button>
              <button
                type="button"
                onClick={() => setMapMode('google')}
                className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] transition-all ${
                  mapMode === 'google'
                    ? 'bg-[#D4A857] text-[#0B0F0E]'
                    : 'text-[#F4EFE6]/75 hover:text-[#F4EFE6]'
                }`}
              >
                <Navigation className="h-3.5 w-3.5" />
                <span>Google Maps Pin</span>
              </button>
            </div>

            <a
              href={CLIENT.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#D4A857]/40 px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E8C988] hover:border-[#D4A857] hover:bg-[#D4A857]/10"
            >
              <span>Directions</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Map Canvas + Floating Glass Dossier */}
        <div className="relative grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left/Main Map Container */}
          <div className="relative min-h-[440px] overflow-hidden rounded-[28px] border border-[#D4A857]/28 bg-[#0D1513] md:min-h-[540px] lg:col-span-8">
            {mapMode === 'stylized' ? (
              <div className="relative h-full w-full">
                {/* Stylized Topographic Dark Emerald SVG Map of Dandeli & Kali River */}
                <svg
                  viewBox="0 0 1000 580"
                  className="h-full w-full object-cover"
                  role="img"
                  aria-label="Interactive stylized map of Dandeli landmarks around River Inn Homestay Bailpar"
                >
                  <defs>
                    <radialGradient id="mapGlow" cx="50%" cy="48%" r="60%">
                      <stop offset="0%" stopColor="#123E33" stopOpacity="0.6" />
                      <stop offset="100%" stopColor="#0B0F0E" stopOpacity="1" />
                    </radialGradient>
                    <linearGradient id="kaliRiverGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#1B6656" />
                      <stop offset="50%" stopColor="#D4A857" stopOpacity="0.85" />
                      <stop offset="100%" stopColor="#165748" />
                    </linearGradient>
                    <filter id="goldBlur" x="-50%" y="-50%" width="200%" height="200%">
                      <feGaussianBlur stdDeviation="5" result="blur" />
                      <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>

                  <rect width="1000" height="580" fill="url(#mapGlow)" />

                  {/* Subtle Grid Lines */}
                  <g stroke="rgba(212,168,87,0.06)" strokeWidth="1">
                    {[120, 240, 360, 480, 600, 720, 840].map((x) => (
                      <line key={`vx-${x}`} x1={x} y1="0" x2={x} y2="580" />
                    ))}
                    {[116, 232, 348, 464].map((y) => (
                      <line key={`hy-${y}`} x1="0" y1={y} x2="1000" y2={y} />
                    ))}
                  </g>

                  {/* Topographic Contour Rings (Western Ghats Hills) */}
                  <g fill="none" stroke="rgba(244,239,230,0.07)" strokeWidth="1.2">
                    <path d="M 80 120 Q 250 40 430 130 T 860 95" />
                    <path d="M 40 200 Q 260 110 470 215 T 930 175" />
                    <path d="M 110 490 Q 340 390 540 495 T 910 430" />
                    <ellipse cx="342" cy="122" rx="125" ry="62" strokeDasharray="4 6" />
                    <ellipse cx="688" cy="446" rx="115" ry="60" strokeDasharray="4 6" />
                    <ellipse cx="192" cy="356" rx="110" ry="70" fill="rgba(20,76,65,0.22)" />
                  </g>

                  {/* Winding Kali River Path */}
                  <path
                    d="M 45 365 C 140 355, 190 250, 275 235 C 370 218, 410 295, 505 288 C 595 280, 635 225, 735 230 C 835 235, 895 190, 965 155"
                    fill="none"
                    stroke="url(#kaliRiverGrad)"
                    strokeWidth="6"
                    strokeLinecap="round"
                    opacity="0.8"
                  />
                  <text
                    x="558"
                    y="272"
                    fill="rgba(232,201,136,0.55)"
                    fontSize="11"
                    letterSpacing="4"
                    fontFamily="Manrope, sans-serif"
                  >
                    KALI RIVER
                  </text>

                  {/* Active Dashed Route Line From River Inn HQ to Selected Destination */}
                  {selected.id !== hq.id && (
                    <line
                      x1={hq.x}
                      y1={hq.y}
                      x2={selected.x}
                      y2={selected.y}
                      stroke="#D4A857"
                      strokeWidth="2"
                      strokeDasharray="6 6"
                      opacity="0.85"
                    />
                  )}

                  {/* Glowing Interactive Pins */}
                  {DANDELI_MAP_PINS.map((pin) => {
                    const isActive = pin.id === selected.id;
                    return (
                      <g
                        key={pin.id}
                        transform={`translate(${pin.x}, ${pin.y})`}
                        onClick={() => setSelectedId(pin.id)}
                        className="cursor-pointer"
                        role="button"
                        tabIndex={0}
                        aria-label={`Select ${pin.name}`}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setSelectedId(pin.id);
                          }
                        }}
                      >
                        {/* Outer pulse ring */}
                        <circle
                          r={isActive ? 26 : 16}
                          fill={pin.isHQ ? 'rgba(212,168,87,0.22)' : 'rgba(212,168,87,0.12)'}
                          stroke={isActive ? '#D4A857' : 'rgba(212,168,87,0.45)'}
                          strokeWidth={isActive ? 1.6 : 1}
                        />
                        {/* Glowing core */}
                        <circle
                          r={isActive ? 8.5 : 6}
                          fill={isActive || pin.isHQ ? '#D4A857' : '#F4EFE6'}
                          filter="url(#goldBlur)"
                        />
                        {/* Crisp label pill */}
                        <g transform="translate(0, -24)">
                          <rect
                            x="-78"
                            y="-16"
                            width="156"
                            height="22"
                            rx="11"
                            fill={isActive ? '#D4A857' : 'rgba(11,15,14,0.84)'}
                            stroke="rgba(212,168,87,0.5)"
                            strokeWidth="1"
                          />
                          <text
                            textAnchor="middle"
                            y="-1"
                            fontSize="9.5"
                            fontWeight={isActive ? '700' : '500'}
                            letterSpacing="0.8"
                            fill={isActive ? '#0B0F0E' : '#F4EFE6'}
                            fontFamily="Manrope, sans-serif"
                          >
                            {pin.name.split('(')[0].trim().slice(0, 22)}
                          </text>
                        </g>
                      </g>
                    );
                  })}
                </svg>

                {/* Bottom Legend Bar */}
                <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#D4A857]/20 bg-[#0B0F0E]/75 px-4 py-2.5 text-[10px] uppercase tracking-[0.2em] text-[#8A9490] backdrop-blur-md">
                  <span className="text-[#E8C988]">Click any glowing pin to explore distance &amp; stay routes</span>
                  <span>Bailpar HQ · 15.236° N, 74.617° E</span>
                </div>
              </div>
            ) : (
              <iframe
                title="River Inn Homestay, Bailpar, Dandeli Google Maps"
                src={CLIENT.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[460px] w-full border-0 grayscale-[20%] contrast-[1.05]"
              />
            )}
          </div>

          {/* Right: Floating Glass Location Card + Quick Pin List */}
          <div className="flex flex-col justify-between gap-5 lg:col-span-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={selected.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35 }}
                className="glass-gold overflow-hidden rounded-[26px]"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={selected.image}
                    alt={selected.name}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F0E] via-[#0B0F0E]/20 to-transparent" />
                  <span className="absolute left-4 top-4 rounded-full border border-[#D4A857]/45 bg-[#0B0F0E]/75 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E8C988] backdrop-blur-md">
                    {selected.category}
                  </span>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#D4A857]">
                    <MapPin className="h-3.5 w-3.5" />
                    <span>{selected.distance}</span>
                  </div>
                  <h3 className="mt-2 font-serif text-3xl leading-tight text-[#F4EFE6]">
                    {selected.name}
                  </h3>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#F4EFE6]/80 md:text-sm">
                    {selected.highlight}
                  </p>

                  <a
                    href={buildWhatsAppUrl(
                      `Hi Arun! Please include "${selected.name}" in my Dandeli cab / sightseeing itinerary.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 flex w-full items-center justify-between rounded-full bg-[#D4A857] px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0B0F0E] transition-all hover:bg-[#E8C988]"
                  >
                    <span>Plan Cab / Add to Trip</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Quick Pin Pills */}
            <div className="rounded-2xl border border-[#D4A857]/20 bg-[#0F1513]/80 p-4">
              <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#8A9490]">
                Jump to Landmark
              </p>
              <div className="flex flex-wrap gap-2">
                {DANDELI_MAP_PINS.map((pin) => (
                  <button
                    key={pin.id}
                    type="button"
                    onClick={() => {
                      setMapMode('stylized');
                      setSelectedId(pin.id);
                    }}
                    className={`rounded-full border px-3 py-1.5 text-[11px] transition-all ${
                      pin.id === selected.id
                        ? 'border-[#D4A857] bg-[#D4A857]/20 text-[#E8C988]'
                        : 'border-[#F4EFE6]/12 text-[#8A9490] hover:border-[#D4A857]/40 hover:text-[#F4EFE6]'
                    }`}
                  >
                    {pin.name.split('(')[0].trim()}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
