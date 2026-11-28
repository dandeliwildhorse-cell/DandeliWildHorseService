import { useEffect, useRef, useState } from 'react';
import { useIsDesktop, usePrefersReducedMotion } from '../hooks/useReducedMotion';

export function CustomCursor() {
  const isDesktop = useIsDesktop(1024);
  const reducedMotion = usePrefersReducedMotion();
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  const [cursorLabel, setCursorLabel] = useState<string | null>(null);
  const [isPointer, setIsPointer] = useState(false);
  const [visible, setVisible] = useState(false);
  const visibleRef = useRef(false);

  useEffect(() => {
    if (!isDesktop || reducedMotion) {
      document.body.classList.remove('custom-cursor-active');
      return;
    }

    document.body.classList.add('custom-cursor-active');

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;

    const handleMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!visibleRef.current) {
        visibleRef.current = true;
        ringX = mouseX;
        ringY = mouseY;
        setVisible(true);
      }

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }

      const target = e.target as HTMLElement | null;
      const cursorEl = target?.closest('[data-cursor]') as HTMLElement | null;
      if (cursorEl) {
        setCursorLabel(cursorEl.getAttribute('data-cursor'));
        setIsPointer(false);
      } else {
        setCursorLabel(null);
        const interactive = target?.closest('a, button, input, select, [role="button"]');
        setIsPointer(Boolean(interactive));
      }
    };

    const handleLeave = () => {
      visibleRef.current = false;
      setVisible(false);
    };

    const tick = () => {
      ringX += (mouseX - ringX) * 0.14;
      ringY += (mouseY - ringY) * 0.14;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      cancelAnimationFrame(rafId);
    };
  }, [isDesktop, reducedMotion]);

  if (!isDesktop || reducedMotion) return null;

  const expanded = Boolean(cursorLabel);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[120] transition-opacity duration-300 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {/* Crisp warm gold inner dot */}
      <div
        ref={dotRef}
        className={`fixed left-0 top-0 -ml-1 -mt-1 h-2 w-2 rounded-full bg-[#D4A857] transition-opacity duration-200 ${
          expanded ? 'opacity-0' : 'opacity-100'
        }`}
      />

      {/* Smooth trailing ring / "VIEW" pill */}
      <div
        ref={ringRef}
        className="fixed left-0 top-0 flex items-center justify-center rounded-full transition-[width,height,margin,background-color,border-color] duration-300 ease-out"
        style={{
          width: expanded ? 78 : isPointer ? 44 : 28,
          height: expanded ? 78 : isPointer ? 44 : 28,
          marginLeft: expanded ? -39 : isPointer ? -22 : -14,
          marginTop: expanded ? -39 : isPointer ? -22 : -14,
          border: expanded
            ? '1px solid rgba(212, 168, 87, 0.85)'
            : isPointer
            ? '1px solid rgba(212, 168, 87, 0.7)'
            : '1px solid rgba(212, 168, 87, 0.38)',
          backgroundColor: expanded
            ? 'rgba(11, 15, 14, 0.72)'
            : isPointer
            ? 'rgba(212, 168, 87, 0.08)'
            : 'transparent',
          backdropFilter: expanded ? 'blur(8px)' : 'none',
        }}
      >
        {expanded && (
          <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#F4EFE6]">
            {cursorLabel}
          </span>
        )}
      </div>
    </div>
  );
}
