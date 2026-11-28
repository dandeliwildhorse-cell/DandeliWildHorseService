import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  CalendarClock,
  Car,
  Check,
  Compass,
  MessageCircle,
  Phone,
  Plane,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  CLIENT,
  PACKAGE_TIERS,
  TAXI_FLEET,
  TAXI_TARIFFS,
  buildWhatsAppUrl,
} from '../data/siteData';
import { MagneticButton } from './MagneticButton';

export function PackagesAndFleetSection() {
  const [activeTab, setActiveTab] = useState<'packages' | 'fleet'>('packages');

  return (
    <section
      id="packages"
      className="relative overflow-hidden border-t border-[#D4A857]/15 bg-[#0D1311] py-24 md:py-32"
    >
      {/* Subtle Ambient Gold/Emerald Light */}
      <div className="bg-radial-emerald pointer-events-none absolute right-0 top-0 h-[620px] w-[620px] rounded-full blur-3xl" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 md:px-10">
        {/* Header + Segmented Pill Switcher */}
        <div className="mb-12 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-[#D4A857]">
              <Sparkles className="h-3.5 w-3.5" />
              04 · Transparent Packages &amp; 24/7 Travel Desk
            </p>
            <h2 className="mt-3 font-serif text-4xl font-light leading-[1.02] text-[#F4EFE6] md:text-6xl lg:text-7xl">
              Clear Tariffs, <span className="italic text-[#E8C988]">Zero Surprises</span>
            </h2>
          </div>

          {/* Luxury Glass Tab Control */}
          <div
            role="tablist"
            aria-label="Choose Packages or Taxi Fleet"
            className="inline-flex rounded-full border border-[#D4A857]/30 bg-[#0B0F0E]/85 p-1.5 backdrop-blur-md"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'packages'}
              onClick={() => setActiveTab('packages')}
              className={`flex items-center gap-2 rounded-full px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] transition-all duration-300 ${
                activeTab === 'packages'
                  ? 'bg-[#D4A857] text-[#0B0F0E] shadow-goldGlow'
                  : 'text-[#F4EFE6]/75 hover:text-[#F4EFE6]'
              }`}
            >
              <Compass className="h-3.5 w-3.5" />
              <span>Stay &amp; Activity Packages</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'fleet'}
              onClick={() => setActiveTab('fleet')}
              className={`flex items-center gap-2 rounded-full px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] transition-all duration-300 ${
                activeTab === 'fleet'
                  ? 'bg-[#D4A857] text-[#0B0F0E] shadow-goldGlow'
                  : 'text-[#F4EFE6]/75 hover:text-[#F4EFE6]'
              }`}
            >
              <Car className="h-3.5 w-3.5" />
              <span>24/7 Taxi Fleet &amp; Tariffs</span>
            </button>
          </div>
        </div>

        {/* Seasonal Rafting Transparency Strip */}
        <div className="mb-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#D4A857]/28 bg-[#0F3D32]/28 px-5 py-4 backdrop-blur-md md:flex-row md:items-center md:px-7">
          <div className="flex items-start gap-3.5 md:items-center">
            <CalendarClock className="mt-0.5 h-5 w-5 shrink-0 text-[#D4A857] md:mt-0" />
            <p className="text-xs leading-relaxed text-[#F4EFE6]/90 md:text-sm">
              <strong className="font-semibold text-[#E8C988]">Seasonal Transparency:</strong> Kali
              River White-Water Rafting operates <strong>October – May</strong> (subject to dam
              release). Visiting during monsoon (June – September)? Jungle safaris, trekking,
              coracle rides, waterfalls &amp; misty homestays stay open and magical all year!
            </p>
          </div>
          <a
            href={buildWhatsAppUrl(
              'Hi Arun! Could you confirm today’s Kali River rafting water release & live Dandeli package rates?'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D4A857] underline decoration-[#D4A857]/40 underline-offset-4 hover:text-[#E8C988]"
          >
            Check Today’s River Status →
          </a>
        </div>

        <AnimatePresence mode="wait">
          {activeTab === 'packages' ? (
            <motion.div
              key="packages-panel"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 gap-6 lg:grid-cols-3"
            >
              {PACKAGE_TIERS.map((pkg) => (
                <article
                  key={pkg.id}
                  className={`relative flex flex-col justify-between rounded-[28px] border p-7 transition-all duration-500 md:p-8 ${
                    pkg.featured
                      ? 'glass-emerald border-[#D4A857]/70 shadow-[0_28px_80px_-20px_rgba(212,168,87,0.2)]'
                      : 'glass-gold border-[#D4A857]/24 hover:border-[#D4A857]/55'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`rounded-full px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.24em] ${
                          pkg.featured
                            ? 'bg-[#D4A857] text-[#0B0F0E]'
                            : 'border border-[#D4A857]/35 text-[#E8C988]'
                        }`}
                      >
                        {pkg.badge}
                      </span>
                      <span className="text-[11px] tracking-wide text-[#8A9490]">
                        {pkg.duration}
                      </span>
                    </div>

                    <h3 className="mt-5 font-serif text-3xl font-normal leading-tight text-[#F4EFE6]">
                      {pkg.title}
                    </h3>

                    <div className="mt-5 flex items-baseline gap-2 border-b border-[#D4A857]/20 pb-5">
                      <span className="text-xs uppercase tracking-[0.2em] text-[#8A9490]">
                        From
                      </span>
                      <span className="font-serif text-5xl font-light text-[#E8C988]">
                        {pkg.price}
                      </span>
                      <span className="text-xs text-[#8A9490]">{pkg.unit}</span>
                    </div>

                    <p className="mt-4 text-xs leading-relaxed text-[#E8C988]/85">
                      {pkg.seasonalNote}
                    </p>

                    <ul className="mt-5 space-y-3">
                      {pkg.inclusions.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm leading-snug text-[#F4EFE6]/85"
                        >
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#D4A857]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Direct Call + WhatsApp Action Row on Every Card */}
                  <div className="mt-8 grid grid-cols-5 gap-2.5 pt-2">
                    <a
                      href={`tel:${CLIENT.phoneRaw}`}
                      aria-label={`Call about ${pkg.title}`}
                      className="col-span-2 flex items-center justify-center gap-2 rounded-full border border-[#D4A857]/45 bg-[#0B0F0E]/60 py-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F4EFE6] transition-colors hover:border-[#D4A857] hover:text-[#D4A857]"
                    >
                      <Phone className="h-3.5 w-3.5" />
                      <span>Call</span>
                    </a>
                    <a
                      href={buildWhatsAppUrl(pkg.waMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`col-span-3 flex items-center justify-center gap-2 rounded-full py-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] transition-all duration-300 ${
                        pkg.featured
                          ? 'bg-[#D4A857] text-[#0B0F0E] hover:bg-[#E8C988] hover:shadow-goldGlow'
                          : 'border border-[#D4A857]/60 bg-[#D4A857]/15 text-[#F4EFE6] hover:bg-[#D4A857] hover:text-[#0B0F0E]'
                      }`}
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </article>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="fleet-panel"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-10"
            >
              {/* Host Spotlight Banner with Real Client Photo */}
              <div className="glass-emerald grid grid-cols-1 items-center gap-6 overflow-hidden rounded-[28px] p-6 md:grid-cols-12 md:p-8">
                <div className="overflow-hidden rounded-2xl border border-[#D4A857]/35 md:col-span-4 lg:col-span-3">
                  <img
                    src="/media/arun-wildhorse-dzire.webp"
                    alt="Arun Kumar Anand H beside the Dandeli Wild Horse Swift Dzire cab"
                    loading="lazy"
                    className="h-64 w-full object-cover object-top"
                  />
                </div>
                <div className="md:col-span-8 lg:col-span-9">
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#D4A857]/40 bg-[#0B0F0E]/60 px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#D4A857]">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Direct Local Operator · No Middlemen
                  </div>
                  <h3 className="mt-3 font-serif text-3xl font-normal text-[#F4EFE6] md:text-4xl">
                    Hosted &amp; Driven by{' '}
                    <span className="italic text-[#E8C988]">{CLIENT.ownerName}</span>
                  </h3>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#F4EFE6]/82">
                    Based at <strong className="text-[#F4EFE6]">River Inn Homestay, Bailpar</strong>
                    , Wild Horse operates a spotless commercial tourist fleet across Uttara Kannada.
                    Count on punctual airport/railway pickups from Hubli, Belgaum &amp; Goa, honest
                    local pricing, and full Bus, Railway, Flight &amp; Outstation tour assistance.
                  </p>
                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <MagneticButton
                      href={buildWhatsAppUrl(
                        'Hi Arun! I need a cab pickup / Dandeli sightseeing taxi. Please share availability.'
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#D4A857] px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#0B0F0E] hover:bg-[#E8C988]"
                    >
                      <span>Book Directly With Arun</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </MagneticButton>
                    <a
                      href={`tel:${CLIENT.phoneRaw}`}
                      className="inline-flex items-center gap-2 rounded-full border border-[#D4A857]/45 px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#F4EFE6] hover:border-[#D4A857] hover:text-[#D4A857]"
                    >
                      <Phone className="h-3.5 w-3.5 text-[#D4A857]" />
                      {CLIENT.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>

              {/* Real Fleet Cards */}
              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                {TAXI_FLEET.map((car) => (
                  <article
                    key={car.id}
                    data-cursor="CAB"
                    className="glass-gold group overflow-hidden rounded-[26px] transition-all duration-500 hover:border-[#D4A857]/60"
                  >
                    <div className="relative h-60 overflow-hidden bg-[#0B0F0E]">
                      <img
                        src={car.image}
                        alt={car.name}
                        loading="lazy"
                        className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F0E] via-transparent to-transparent" />
                      <span className="absolute right-4 top-4 rounded-full border border-[#D4A857]/45 bg-[#0B0F0E]/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#E8C988] backdrop-blur-md">
                        {car.rateTag}
                      </span>
                    </div>
                    <div className="p-6">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#D4A857]">
                        {car.seats}
                      </p>
                      <h4 className="mt-1.5 font-serif text-2xl text-[#F4EFE6]">{car.name}</h4>
                      <p className="mt-1.5 text-xs text-[#8A9490]">{car.role}</p>

                      <ul className="mt-4 space-y-2 border-t border-[#D4A857]/15 pt-4">
                        {car.features.map((f) => (
                          <li key={f} className="flex items-center gap-2 text-xs text-[#F4EFE6]/82">
                            <Check className="h-3.5 w-3.5 shrink-0 text-[#D4A857]" />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>

                      <a
                        href={buildWhatsAppUrl(
                          `Hi Arun! I'd like to book the ${car.name} (${car.seats}) in Dandeli.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-5 flex w-full items-center justify-between rounded-full border border-[#D4A857]/45 px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F4EFE6] transition-all hover:bg-[#D4A857] hover:text-[#0B0F0E]"
                      >
                        <span>Reserve {car.name.split(' ').slice(-1)[0]}</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    </div>
                  </article>
                ))}
              </div>

              {/* Transparent Taxi Tariff Table */}
              <div className="glass-gold overflow-hidden rounded-[26px]">
                <div className="flex flex-col justify-between gap-3 border-b border-[#D4A857]/20 px-6 py-5 md:flex-row md:items-center md:px-8">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#D4A857]">
                      Indicative Starting Tariffs
                    </p>
                    <h4 className="mt-1 font-serif text-2xl text-[#F4EFE6] md:text-3xl">
                      Hubli, Belgaum, Goa &amp; Local Dandeli Cab Rates
                    </h4>
                  </div>
                  <div className="inline-flex items-center gap-2 text-xs text-[#8A9490]">
                    <Plane className="h-4 w-4 text-[#D4A857]" />
                    <span>Bus · Rail · Flight &amp; Outstation Hotel Desk Included</span>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full min-w-[680px] text-left text-sm">
                    <thead>
                      <tr className="border-b border-[#D4A857]/15 text-[10px] uppercase tracking-[0.24em] text-[#8A9490]">
                        <th className="px-6 py-4 font-medium md:px-8">Route / Circuit</th>
                        <th className="px-4 py-4 font-medium">Distance</th>
                        <th className="px-4 py-4 font-medium text-[#E8C988]">Sedan (Dzire)</th>
                        <th className="px-4 py-4 font-medium text-[#E8C988]">SUV / Innova</th>
                        <th className="px-6 py-4 text-right font-medium md:px-8">Book</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#F4EFE6]/8">
                      {TAXI_TARIFFS.map((row) => (
                        <tr
                          key={row.route}
                          className="transition-colors hover:bg-[#0F3D32]/20"
                        >
                          <td className="px-6 py-4 md:px-8">
                            <p className="font-medium text-[#F4EFE6]">{row.route}</p>
                            <p className="mt-0.5 text-xs text-[#8A9490]">{row.note}</p>
                          </td>
                          <td className="px-4 py-4 text-xs text-[#F4EFE6]/80">{row.distance}</td>
                          <td className="px-4 py-4 font-serif text-xl text-[#E8C988]">
                            {row.sedan}
                          </td>
                          <td className="px-4 py-4 font-serif text-xl text-[#E8C988]">
                            {row.suvInnova}
                          </td>
                          <td className="px-6 py-4 text-right md:px-8">
                            <a
                              href={buildWhatsAppUrl(
                                `Hi Arun! Please confirm cab rate for: ${row.route}.`
                              )}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-full border border-[#D4A857]/45 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#F4EFE6] hover:bg-[#D4A857] hover:text-[#0B0F0E]"
                            >
                              <span>Quote</span>
                              <ArrowUpRight className="h-3 w-3" />
                            </a>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
