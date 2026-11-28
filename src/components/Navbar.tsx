import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Phone, X, ArrowUpRight } from 'lucide-react';
import { CLIENT, buildWhatsAppUrl } from '../data/siteData';
import { MagneticButton } from './MagneticButton';

interface NavbarProps {
  onNavigate: (sectionId: string, label: string) => void;
}

const NAV_LINKS = [
  { id: 'stays', label: 'Stays' },
  { id: 'tour', label: 'Sanctuary' },
  { id: 'experiences', label: 'Experiences' },
  { id: 'packages', label: 'Packages & Cabs' },
  { id: 'map', label: 'Dandeli Map' },
];

export function Navbar({ onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (id: string, label: string) => {
    setMobileOpen(false);
    onNavigate(id, label);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'border-b border-[#D4A857]/20 bg-[#0B0F0E]/82 py-3.5 backdrop-blur-xl'
            : 'bg-gradient-to-b from-[#0B0F0E]/75 via-[#0B0F0E]/30 to-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 md:px-10">
          {/* Brand Lockup aligned with GBP */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('hero', 'DANDELI WILD HORSE');
            }}
            className="group flex items-center gap-3.5"
          >
            <div className="relative flex h-10 w-10 items-center justify-center rounded-full border border-[#D4A857]/55 bg-[#0F3D32]/35 transition-colors duration-300 group-hover:border-[#D4A857] group-hover:bg-[#D4A857]/15">
              <span className="font-serif text-lg tracking-wider text-[#D4A857]">WH</span>
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-xl font-medium leading-none tracking-wide text-[#F4EFE6] md:text-2xl">
                {CLIENT.brandName}
              </span>
              <span className="mt-1 text-[9px] font-medium uppercase tracking-[0.28em] text-[#D4A857]/90">
                River Inn · Taxi &amp; Tours
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden items-center gap-8 lg:flex">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => handleLinkClick(link.id, link.label.toUpperCase())}
                className="group relative py-1 text-xs font-medium uppercase tracking-[0.22em] text-[#F4EFE6]/80 transition-colors hover:text-[#D4A857]"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 h-[1px] w-0 bg-[#D4A857] transition-all duration-300 group-hover:w-full" />
              </button>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="hidden items-center gap-4 lg:flex">
            <a
              href={`tel:${CLIENT.phoneRaw}`}
              className="flex items-center gap-2 text-xs font-medium tracking-[0.14em] text-[#F4EFE6]/85 transition-colors hover:text-[#D4A857]"
            >
              <Phone className="h-3.5 w-3.5 text-[#D4A857]" />
              <span>{CLIENT.phoneDisplay}</span>
            </a>

            <MagneticButton
              href={buildWhatsAppUrl(
                'Hi Arun / Dandeli Wild Horse! I would like an instant quote for Dandeli Stay, Activities, or Taxi.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#D4A857]/70 bg-[#D4A857] px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0B0F0E] transition-all duration-300 hover:bg-[#E8C988] hover:shadow-goldGlow"
            >
              <span>Instant Quote</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </MagneticButton>
          </div>

          {/* Mobile Hamburger */}
          <div className="flex items-center gap-3 lg:hidden">
            <a
              href={`tel:${CLIENT.phoneRaw}`}
              aria-label="Call Dandeli Wild Horse"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4A857]/40 bg-[#0F3D32]/40 text-[#D4A857]"
            >
              <Phone className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4A857]/40 bg-[#0B0F0E]/80 text-[#F4EFE6]"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Editorial Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#0B0F0E]/98 px-6 pb-10 pt-28 backdrop-blur-2xl lg:hidden"
          >
            <nav className="flex flex-col gap-5">
              {NAV_LINKS.map((link, idx) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleLinkClick(link.id, link.label.toUpperCase())}
                  className="flex items-baseline justify-between border-b border-[#D4A857]/15 pb-4 text-left"
                >
                  <span className="font-serif text-3xl text-[#F4EFE6]">{link.label}</span>
                  <span className="text-xs tracking-[0.25em] text-[#D4A857]">0{idx + 1}</span>
                </button>
              ))}
            </nav>

            <div className="space-y-4">
              <p className="text-xs leading-relaxed text-[#8A9490]">{CLIENT.addressFull}</p>
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={`tel:${CLIENT.phoneRaw}`}
                  className="flex items-center justify-center gap-2 rounded-full border border-[#D4A857]/45 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#F4EFE6]"
                >
                  <Phone className="h-4 w-4 text-[#D4A857]" />
                  Call Now
                </a>
                <a
                  href={buildWhatsAppUrl(
                    'Hi Arun / Dandeli Wild Horse! I would like to inquire about Dandeli stays, activities or taxi.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-full bg-[#D4A857] py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#0B0F0E]"
                >
                  WhatsApp
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
