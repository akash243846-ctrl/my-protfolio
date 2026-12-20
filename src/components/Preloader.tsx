import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

interface PreloaderProps {
  onComplete: () => void;
}

const STACK_PILLS = [
  { label: '01 · ARTIFICIAL INTELLIGENCE', bg: '#22304a', text: '#ebe7e2', dir: -1 },
  { label: '02 · COMPUTER VISION', bg: '#4a3540', text: '#ebe7e2', dir: 1 },
  { label: '03 · WEB DEVELOPMENT', bg: '#4a6050', text: '#ebe7e2', dir: -1 },
  { label: '04 · GEN AI & AUTOMATION', bg: '#9b512b', text: '#ebe7e2', dir: 1 },
];

export function Preloader({ onComplete }: PreloaderProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const pillRefs = useRef<(HTMLDivElement | null)[]>([]);
  const bgRef = useRef<HTMLDivElement>(null);
  const hudRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      onComplete();
      return;
    }

    const counter = { val: 0 };
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          onComplete();
        },
      });

      // Pills stack cleanly downward one per discipline
      tl.fromTo(
        pillRefs.current.filter(Boolean),
        { opacity: 0, y: -26, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.42,
          stagger: 0.1,
          ease: 'power3.out',
        }
      )
        .to(
          counter,
          {
            val: 100,
            duration: 0.9,
            ease: 'power2.inOut',
            onUpdate: () => {
              const p = Math.round(counter.val);
              setPercent(p);
              if (barRef.current) {
                barRef.current.style.transform = `scaleX(${p / 100})`;
              }
            },
          },
          0.1
        )
        // Slide pills horizontally apart in alternating directions
        .to(
          pillRefs.current.filter(Boolean),
          {
            xPercent: (i) => STACK_PILLS[i].dir * 125,
            rotation: (i) => STACK_PILLS[i].dir * 4,
            opacity: 0,
            duration: 0.62,
            stagger: 0.045,
            ease: 'power3.in',
          },
          '+=0.08'
        )
        .to(hudRef.current, { opacity: 0, duration: 0.3 }, '<')
        .to(
          bgRef.current,
          {
            yPercent: -100,
            duration: 0.72,
            ease: 'expo.inOut',
          },
          '-=0.32'
        );
    }, rootRef);

    return () => ctx.revert();
  }, [onComplete]);

  return (
    <div
      ref={rootRef}
      aria-label="Loading Akash Singh Portfolio"
      className="fixed inset-0 z-[120] overflow-hidden text-[#ebe7e2]"
    >
      {/* Ambient Dark Preloader Curtain */}
      <div
        ref={bgRef}
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(42% 55% at 0% 72%, rgba(96, 165, 250, 0.2), transparent 70%), radial-gradient(40% 58% at 100% 70%, rgba(167, 139, 250, 0.16), transparent 72%), radial-gradient(70% 60% at 50% 0%, rgba(74, 53, 64, 0.28), transparent 70%), #0d0c0e',
        }}
      />

      {/* Top & Bottom HUD */}
      <div
        ref={hudRef}
        className="relative z-10 flex h-full flex-col justify-between p-6 sm:p-10 md:p-12"
      >
        <div className="flex items-center justify-between text-xs font-medium tracking-wide text-[#ebe7e2]/75">
          <span className="flex items-center gap-2.5">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-white/20 bg-white/10 font-bold tracking-wider text-white">
              AS
            </span>
            <strong className="font-semibold text-[#ebe7e2]">Akash Singh</strong>
          </span>
          <span className="hidden font-mono text-[11px] tracking-[0.18em] text-[#ebe7e2]/60 uppercase sm:inline">
            AI-Based Web Developer
          </span>
        </div>

        {/* Stacked Door-Color Pills */}
        <div className="relative mx-auto my-auto h-[230px] w-[min(82vw,26rem)] sm:h-[260px]">
          {STACK_PILLS.map((pill, i) => (
            <div
              key={pill.label}
              ref={(el) => {
                pillRefs.current[i] = el;
              }}
              style={{
                top: `${i * 42}px`,
                zIndex: i + 1,
                background: `linear-gradient(180deg, color-mix(in srgb, ${pill.bg} 88%, #fff) 0%, ${pill.bg} 25%, ${pill.bg} 75%, color-mix(in srgb, ${pill.bg} 82%, #000) 100%)`,
                color: pill.text,
                boxShadow:
                  'inset 0 1px 0 rgba(255,255,255,0.16), 0 -1px 0 rgba(0,0,0,0.3), 0 -12px 24px -10px rgba(0,0,0,0.6)',
              }}
              className="absolute left-0 flex h-[66px] w-full items-start rounded-full px-8 pt-3.5 text-xs font-medium tracking-wider opacity-0 sm:h-[74px] sm:text-sm"
            >
              <span className="opacity-90">{pill.label}</span>
            </div>
          ))}
        </div>

        {/* Bottom Big Counter & Thin Progress Line */}
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="mb-2 font-mono text-[11px] font-semibold tracking-[0.18em] text-[#ebe7e2]/60 uppercase">
              AS // PORTFOLIO
            </p>
            <p className="text-5xl leading-none font-bold tracking-tighter tabular-nums sm:text-7xl md:text-8xl">
              {String(percent).padStart(2, '0')}
            </p>
          </div>

          <div className="mb-2 flex flex-col items-end gap-2">
            <span className="font-mono text-[10px] tracking-[0.2em] text-[#ebe7e2]/55 uppercase">
              Initializing 3D Experience
            </span>
            <div className="h-[2px] w-36 overflow-hidden rounded-full bg-white/15 sm:w-56">
              <div
                ref={barRef}
                className="h-full w-full origin-left scale-x-0 rounded-full bg-gradient-to-r from-blue-400 via-[#c4b0b0] to-violet-400"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
