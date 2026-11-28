const ROW_ONE = ['Hand-built', 'Fireside', 'Starlit', 'Slow Living', 'Kali River'];
const ROW_TWO = ['River Inn', 'White-Water', 'Wilderness', 'Chauffeur Cabs', 'Dandeli'];

export function MarqueeSection() {
  return (
    <section
      aria-label="Dandeli Wild Horse Ethos"
      className="marquee-track relative overflow-hidden border-y border-[#D4A857]/15 bg-[#0B0F0E] py-14 md:py-20"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-[#0B0F0E] to-transparent md:w-40" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-[#0B0F0E] to-transparent md:w-40" />

      {/* Row 1 */}
      <div className="flex w-max animate-marquee-left items-center whitespace-nowrap">
        {[...ROW_ONE, ...ROW_ONE].map((word, idx) => (
          <div key={`r1-${idx}`} className="flex items-center">
            <span
              data-cursor="FEEL"
              className="marquee-stroke cursor-default px-6 font-serif text-[clamp(3.4rem,9.5vw,8.6rem)] font-light leading-none tracking-[-0.02em] md:px-10"
            >
              {word}
            </span>
            <span className="text-xl text-[#D4A857]/45">✦</span>
          </div>
        ))}
      </div>

      {/* Row 2 — Counter Direction */}
      <div className="mt-2 flex w-max animate-marquee-right items-center whitespace-nowrap md:mt-4">
        {[...ROW_TWO, ...ROW_TWO].map((word, idx) => (
          <div key={`r2-${idx}`} className="flex items-center">
            <span
              data-cursor="EXPLORE"
              className="marquee-stroke cursor-default px-6 font-serif text-[clamp(3rem,8vw,7.4rem)] font-light italic leading-none tracking-[-0.01em] md:px-10"
            >
              {word}
            </span>
            <span className="text-lg text-[#0F3D32]">◆</span>
          </div>
        ))}
      </div>
    </section>
  );
}
