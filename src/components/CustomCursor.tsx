import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export function CustomCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [enabled] = useState(() => {
    if (typeof window === 'undefined') return false;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    return finePointer.matches && !reducedMotion.matches;
  });
  const [cursorLabel, setCursorLabel] = useState<string | null>(null);
  const [isPressed, setIsPressed] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!enabled) return;

    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!ring || !dot) return;

    const xRing = gsap.quickTo(ring, 'x', { duration: 0.32, ease: 'power3.out' });
    const yRing = gsap.quickTo(ring, 'y', { duration: 0.32, ease: 'power3.out' });
    const xDot = gsap.quickTo(dot, 'x', { duration: 0.1, ease: 'power3.out' });
    const yDot = gsap.quickTo(dot, 'y', { duration: 0.1, ease: 'power3.out' });

    const onMove = (e: MouseEvent) => {
      setIsVisible(true);
      xRing(e.clientX);
      yRing(e.clientY);
      xDot(e.clientX);
      yDot(e.clientY);

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest<HTMLElement>('[data-cursor], a, button, [role="button"]');
      if (interactive) {
        setCursorLabel(interactive.getAttribute('data-cursor') ?? '');
      } else {
        setCursorLabel(null);
      }
    };

    const onClickRefresh = () => {
      // Clear cursor pill immediately on click so modals/transitions never inherit stale badges
      setCursorLabel(null);
    };

    const onLeave = () => setIsVisible(false);
    const onDown = () => setIsPressed(true);
    const onUp = () => setIsPressed(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('click', onClickRefresh, { capture: true, passive: true });
    document.addEventListener('mouseleave', onLeave);
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('click', onClickRefresh, { capture: true });
      document.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
    };
  }, [enabled]);

  if (!enabled) return null;

  const isHoveringInteractive = cursorLabel !== null;
  const hasText = Boolean(cursorLabel && cursorLabel.length > 0);
  const isLongPill = Boolean(cursorLabel && cursorLabel.length > 6);

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-0 z-[110] flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full transition-[width,height,background-color,border-color,opacity] duration-200 ${
          isVisible ? 'opacity-100' : 'opacity-0'
        } ${
          isLongPill
            ? 'h-8 w-auto bg-[#141316] px-3.5 text-[#ebe7e2] shadow-xl border border-white/15'
            : hasText
              ? 'h-14 w-14 border border-blue-400/70 bg-blue-500/15 backdrop-blur-xs text-[var(--ink)]'
              : isHoveringInteractive
                ? 'h-10 w-10 border border-blue-400/60 bg-blue-400/10'
                : 'h-7 w-7 border border-[var(--ink)]/30 bg-transparent'
        } ${isPressed ? 'scale-90' : 'scale-100'}`}
      >
        {hasText && (
          <span
            className={`font-medium whitespace-nowrap ${
              isLongPill ? 'text-[11px] tracking-wide' : 'font-mono text-[9px] font-semibold tracking-[0.16em] uppercase'
            }`}
          >
            {cursorLabel}
          </span>
        )}
      </div>

      <div
        ref={dotRef}
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-0 z-[111] h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-400 transition-opacity duration-200 ${
          isVisible && !hasText ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </>
  );
}
