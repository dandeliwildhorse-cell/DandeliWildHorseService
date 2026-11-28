import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Clock, MapPin, MessageCircle, Phone } from 'lucide-react';
import { CLIENT, buildWhatsAppUrl } from '../data/siteData';

interface FooterSectionProps {
  onNavigate: (sectionId: string, label: string) => void;
}

export function FooterSection({ onNavigate }: FooterSectionProps) {
  const [contactInput, setContactInput] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactInput.trim()) return;
    setSubscribed(true);
    setContactInput('');
  };

  return (
    <footer className="relative overflow-hidden border-t border-[#D4A857]/20 bg-[#080B0A] pt-20">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        {/* Top 4-Column Editorial Grid */}
        <div className="grid grid-cols-1 gap-12 pb-16 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: GBP NAP & Authority Details */}
          <div className="lg:col-span-5">
            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#D4A857]">
              Official Travel Desk &amp; Homestay
            </p>
            <h3 className="mt-2 font-serif text-3xl font-normal text-[#F4EFE6]">
              {CLIENT.gbpFullName}
            </h3>
            <p className="mt-2 text-xs text-[#8A9490]">
              Owner &amp; Direct Host: <span className="text-[#F4EFE6]">{CLIENT.ownerName}</span>
            </p>

            <div className="mt-6 space-y-3.5 text-sm text-[#F4EFE6]/80">
              <a
                href={CLIENT.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 transition-colors hover:text-[#E8C988]"
              >
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D4A857]" />
                <span>{CLIENT.addressFull}</span>
              </a>

              <a
                href={`tel:${CLIENT.phoneRaw}`}
                className="flex items-center gap-3 transition-colors hover:text-[#E8C988]"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#D4A857]" />
                <span>{CLIENT.phoneDisplay} (Direct Call &amp; WhatsApp)</span>
              </a>

              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#D4A857]" />
                <div className="text-xs leading-relaxed">
                  <p className="text-[#F4EFE6]">{CLIENT.hoursPrimary}</p>
                  <p className="mt-0.5 text-[#8A9490]">{CLIENT.hoursWednesdayNote}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Column 2: Explore */}
          <div className="lg:col-span-2">
            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#D4A857]">
              Explore
            </p>
            <ul className="mt-5 space-y-3 text-sm text-[#F4EFE6]/75">
              {[
                { id: 'stays', label: 'Homestays & Resorts' },
                { id: 'tour', label: 'Sanctuary Tour' },
                { id: 'experiences', label: 'Rafting & Wildlife' },
                { id: 'packages', label: 'Packages & Cabs' },
                { id: 'map', label: 'Dandeli Atlas' },
                { id: 'reviews', label: '5.0★ Reviews' },
              ].map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id, item.label.toUpperCase())}
                    className="transition-colors hover:text-[#D4A857]"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Outstation & Travel Desk */}
          <div className="lg:col-span-2">
            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#D4A857]">
              Outstation Circuits
            </p>
            <ul className="mt-5 space-y-3 text-sm text-[#F4EFE6]/75">
              {[
                'Hubli Airport ↔ Dandeli',
                'Goa ↔ Dandeli Cabs',
                'Belgaum ↔ Dandeli',
                'Gokarna & Murdeshwar',
                'Munnar & Ooty Tours',
                'Bus · Rail · Flight Desk',
              ].map((route) => (
                <li key={route}>
                  <a
                    href={buildWhatsAppUrl(
                      `Hi Arun! Please share cab & tour details for: ${route}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 transition-colors hover:text-[#D4A857]"
                  >
                    <span>{route}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Rafting Season Alerts & Socials */}
          <div className="lg:col-span-3">
            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#D4A857]">
              River Season &amp; Offer Alerts
            </p>
            <p className="mt-4 text-xs leading-relaxed text-[#8A9490]">
              Receive Kali River water-release updates, long-weekend cottage openings, and group
              seasonal offers directly.
            </p>

            {subscribed ? (
              <div className="mt-4 flex items-center gap-2 rounded-2xl border border-[#D4A857]/40 bg-[#0F3D32]/40 px-4 py-3 text-xs text-[#E8C988]">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#D4A857]" />
                <span>You’re on the Wild Horse seasonal alert list!</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="mt-4 flex gap-2">
                <input
                  type="text"
                  value={contactInput}
                  onChange={(e) => setContactInput(e.target.value)}
                  placeholder="Email or WhatsApp number"
                  aria-label="Email or WhatsApp number for seasonal alerts"
                  className="w-full rounded-full border border-[#D4A857]/30 bg-[#0F1513] px-4 py-2.5 text-xs text-[#F4EFE6] placeholder:text-[#8A9490] focus:border-[#D4A857] focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to alerts"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#D4A857] text-[#0B0F0E] transition-colors hover:bg-[#E8C988]"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </form>
            )}

            <div className="mt-6 flex flex-wrap gap-2.5">
              <a
                href={buildWhatsAppUrl('Hi Arun / Dandeli Wild Horse!')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#D4A857]/30 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F4EFE6] hover:border-[#D4A857] hover:text-[#D4A857]"
              >
                <MessageCircle className="h-3 w-3 text-[#D4A857]" />
                WhatsApp
              </a>
              <a
                href={CLIENT.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#D4A857]/30 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F4EFE6] hover:border-[#D4A857] hover:text-[#D4A857]"
              >
                Google Maps
              </a>
              <a
                href={`tel:${CLIENT.phoneRaw}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#D4A857]/30 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F4EFE6] hover:border-[#D4A857] hover:text-[#D4A857]"
              >
                Call Desk
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Line */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-[#D4A857]/15 py-6 text-[11px] text-[#8A9490] md:flex-row">
          <p>
            © {new Date().getFullYear()} {CLIENT.gbpFullName}. All rights reserved.
          </p>
          <p className="uppercase tracking-[0.22em] text-[#D4A857]/80">
            Sleep Under Stories · Bailpar, Dandeli
          </p>
        </div>
      </div>

      {/* Monumental Scroll-Revealing Brand Wordmark (Up to 14vw) */}
      <div className="overflow-hidden border-t border-[#D4A857]/12 pt-4">
        <motion.div
          initial={{ y: '65%', opacity: 0.15 }}
          whileInView={{ y: '0%', opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
          className="select-none text-center font-serif text-[clamp(3.8rem,14vw,14.5rem)] font-light leading-[0.82] tracking-[0.04em] text-transparent [-webkit-text-stroke:1px_rgba(212,168,87,0.34)]"
        >
          WILD HORSE
        </motion.div>
      </div>
    </footer>
  );
}
