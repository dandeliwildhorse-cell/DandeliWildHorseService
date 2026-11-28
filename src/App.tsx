import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { Preloader } from './components/Preloader';
import { CustomCursor } from './components/CustomCursor';
import { GoldCurtain } from './components/GoldCurtain';
import { Navbar } from './components/Navbar';
import { StickyContactDock } from './components/StickyContactDock';
import { HeroSection } from './components/HeroSection';
import { MarqueeSection } from './components/MarqueeSection';
import { StaysShowcase } from './components/StaysShowcase';
import { ImmersiveTourSection } from './components/ImmersiveTourSection';
import { ExperiencesSection } from './components/ExperiencesSection';
import { PackagesAndFleetSection } from './components/PackagesAndFleetSection';
import { InteractiveMapSection } from './components/InteractiveMapSection';
import { NumbersSection } from './components/NumbersSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { SeasonRibbon } from './components/SeasonRibbon';
import { FinalCtaSection } from './components/FinalCtaSection';
import { FooterSection } from './components/FooterSection';
import { usePrefersReducedMotion } from './hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const reducedMotion = usePrefersReducedMotion();
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [curtain, setCurtain] = useState<{ active: boolean; label: string }>({
    active: false,
    label: 'DANDELI WILD HORSE',
  });
  const lenisRef = useRef<Lenis | null>(null);

  // Sync Lenis smooth scrolling cleanly with GSAP ScrollTrigger
  useEffect(() => {
    if (reducedMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tickerFn = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerFn);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tickerFn);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);

  const handlePreloaderComplete = useCallback(() => {
    setPreloaderDone(true);
    setTimeout(() => ScrollTrigger.refresh(), 250);
  }, []);

  // Gold curtain section navigation transition
  const handleNavigate = useCallback(
    (sectionId: string, label: string) => {
      const target = document.getElementById(sectionId);
      if (!target) return;

      if (reducedMotion) {
        target.scrollIntoView({ behavior: 'auto' });
        return;
      }

      setCurtain({ active: true, label });
      setTimeout(() => {
        if (lenisRef.current) {
          lenisRef.current.scrollTo(target, { immediate: true });
        } else {
          target.scrollIntoView({ behavior: 'auto' });
        }
        ScrollTrigger.refresh();
      }, 360);

      setTimeout(() => {
        setCurtain({ active: false, label });
      }, 560);
    },
    [reducedMotion]
  );

  return (
    <div className="relative min-h-screen bg-[#0B0F0E] text-[#F4EFE6]">
      {/* Subtle Film Grain Overlay */}
      <div className="film-grain" aria-hidden="true" />

      {/* Desktop Custom Gold Cursor */}
      <CustomCursor />

      {/* Initial 0-100 Preloader + Curtain Wipe */}
      <Preloader onComplete={handlePreloaderComplete} />

      {/* Gold Curtain Navigation Transition */}
      <GoldCurtain active={curtain.active} label={curtain.label} />

      {/* Editorial Floating Navigation */}
      <Navbar onNavigate={handleNavigate} />

      {/* Main Vertical Cinematic Flow */}
      <main>
        <HeroSection ready={preloaderDone} />
        <MarqueeSection />
        <StaysShowcase />
        <ImmersiveTourSection />
        <ExperiencesSection />
        <PackagesAndFleetSection />
        <InteractiveMapSection />
        <NumbersSection />
        <TestimonialsSection />
        <SeasonRibbon />
        <FinalCtaSection />
      </main>

      <FooterSection onNavigate={handleNavigate} />

      {/* Persistent Instant WhatsApp & Call Dock */}
      <StickyContactDock />
    </div>
  );
}
