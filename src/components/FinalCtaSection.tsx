import { motion } from 'framer-motion';
import { ArrowUpRight, MessageCircle, Phone } from 'lucide-react';
import { CLIENT, buildWhatsAppUrl } from '../data/siteData';
import { FireflyCanvas } from './FireflyCanvas';
import { MagneticButton } from './MagneticButton';

export function FinalCtaSection() {
  const words = ['Your', 'night', 'is', 'waiting'];

  return (
    <section
      aria-label="Reserve Your Dandeli Stay"
      className="relative flex min-h-[82vh] items-center justify-center overflow-hidden bg-[#0B0F0E] px-5 py-28 md:px-10 md:py-36"
    >
      {/* Dark Atmospheric Forest Background */}
      <div className="pointer-events-none absolute inset-0">
        <img
          src="/media/bonfire-night.webp"
          alt=""
          loading="lazy"
          className="h-full w-full object-cover opacity-28"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B0F0E] via-[#0B0F0E]/60 to-[#0B0F0E]" />
        <div className="bg-radial-gold absolute left-1/2 top-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl" />
      </div>

      {/* Drifting Firefly Canvas */}
      <FireflyCanvas density={40} />

      <div className="relative z-10 mx-auto max-w-5xl text-center">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7 }}
          className="text-[11px] font-semibold uppercase tracking-[0.34em] text-[#D4A857]"
        >
          River Inn Homestay · Bailpar, Dandeli
        </motion.p>

        {/* Giant Editorial Headline */}
        <h2 className="mt-6 flex flex-wrap items-center justify-center gap-x-[0.28em] font-serif text-[clamp(3.6rem,10.5vw,9.4rem)] font-light leading-[0.94] tracking-[-0.02em] text-[#F4EFE6]">
          {words.map((word, idx) => (
            <span key={word} className="inline-block overflow-hidden pb-2">
              <motion.span
                initial={{ y: '115%', opacity: 0 }}
                whileInView={{ y: '0%', opacity: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{
                  duration: 0.85,
                  delay: idx * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`inline-block ${idx >= 2 ? 'italic text-[#E8C988]' : ''}`}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </h2>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.75, delay: 0.3 }}
          className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-[#F4EFE6]/80 md:text-base"
        >
          Message <strong className="font-medium text-[#F4EFE6]">{CLIENT.ownerName}</strong>{' '}
          directly on WhatsApp for real-time River Inn room availability, white-water rafting
          slots, or a 24/7 taxi pickup from Hubli, Belgaum, or Goa.
        </motion.p>

        {/* Magnetic Warm Gold CTA + Direct Call */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.75, delay: 0.42 }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <MagneticButton
            href={buildWhatsAppUrl(
              'Hi Arun / Dandeli Wild Horse! My night is waiting — please help me plan our Dandeli stay, activities, and cab.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 rounded-full bg-[#D4A857] px-9 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#0B0F0E] shadow-goldGlow transition-all duration-300 hover:bg-[#E8C988]"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Reserve on WhatsApp</span>
            <ArrowUpRight className="h-4 w-4" />
          </MagneticButton>

          <MagneticButton
            href={`tel:${CLIENT.phoneRaw}`}
            className="inline-flex items-center gap-3 rounded-full border border-[#D4A857]/50 bg-[#0B0F0E]/70 px-8 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#F4EFE6] backdrop-blur-md transition-all duration-300 hover:border-[#D4A857] hover:bg-[#0F3D32]/50"
          >
            <Phone className="h-4 w-4 text-[#D4A857]" />
            <span>Call {CLIENT.phoneDisplay}</span>
          </MagneticButton>
        </motion.div>
      </div>
    </section>
  );
}
