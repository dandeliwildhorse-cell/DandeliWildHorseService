import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '../hooks/useReducedMotion';

interface FireflyCanvasProps {
  density?: number;
  className?: string;
}

interface Firefly {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  phase: number;
  speed: number;
}

export function FireflyCanvas({ density = 28, className = '' }: FireflyCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let isVisible = true;
    const isMobile = window.innerWidth < 768;
    const count = isMobile ? Math.max(8, Math.floor(density * 0.4)) : density;

    let width = 0;
    let height = 0;
    let flies: Firefly[] = [];

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = parent.clientWidth;
      height = parent.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (flies.length === 0) {
        flies = Array.from({ length: count }, () => ({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.32,
          vy: -0.08 - Math.random() * 0.25,
          r: 1.2 + Math.random() * 2.2,
          phase: Math.random() * Math.PI * 2,
          speed: 0.012 + Math.random() * 0.022,
        }));
      }
    };

    resize();
    window.addEventListener('resize', resize);

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    let lastTime = 0;
    const frameInterval = isMobile ? 33 : 16;

    const render = (now: number) => {
      rafId = requestAnimationFrame(render);
      if (!isVisible || now - lastTime < frameInterval) return;
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < flies.length; i++) {
        const f = flies[i];
        f.phase += f.speed;
        f.x += f.vx + Math.sin(f.phase * 0.7) * 0.22;
        f.y += f.vy + Math.cos(f.phase * 0.5) * 0.14;

        if (f.y < -15) f.y = height + 15;
        if (f.x < -15) f.x = width + 15;
        if (f.x > width + 15) f.x = -15;

        const alpha = 0.22 + (Math.sin(f.phase) * 0.5 + 0.5) * 0.72;
        const glowRadius = f.r * 5.5;
        const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, glowRadius);
        grad.addColorStop(0, `rgba(244, 218, 152, ${alpha})`);
        grad.addColorStop(0.35, `rgba(212, 168, 87, ${alpha * 0.55})`);
        grad.addColorStop(1, 'rgba(212, 168, 87, 0)');

        ctx.beginPath();
        ctx.fillStyle = grad;
        ctx.arc(f.x, f.y, glowRadius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      observer.disconnect();
    };
  }, [density, reducedMotion]);

  if (reducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
