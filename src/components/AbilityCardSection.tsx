import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight, Cpu, RotateCw, Sparkles, X } from 'lucide-react';
import akashCutout from '../assets/akash-cutout.png';
import { ABILITY_CARD_BACK_SKILLS, PERSONAL_INFO } from '../data/portfolioData';

interface AbilityCardContentProps {
  flipped: boolean;
  onFlip: () => void;
}

function InteractiveHoloCard({ flipped, onFlip }: AbilityCardContentProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const smoothX = useSpring(mouseX, { stiffness: 220, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 220, damping: 24 });

  const tiltRotateX = useTransform(smoothY, [0, 1], [13, -13]);
  const tiltRotateY = useTransform(smoothX, [0, 1], [-15, 15]);
  const sheenX = useTransform(smoothX, [0, 1], ['0%', '100%']);
  const sheenY = useTransform(smoothY, [0, 1], ['0%', '100%']);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  const handlePointerLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onClick={onFlip}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onFlip();
        }
      }}
      role="button"
      tabIndex={0}
      aria-pressed={flipped}
      aria-label="Interactive 3D Ability Card for Akash Singh. Click or tap to flip."
      data-cursor="FLIP"
      className="perspective-1200 relative h-[415px] w-full max-w-[330px] cursor-pointer select-none sm:h-[455px] sm:max-w-[360px]"
    >
      <motion.div
        style={{ rotateX: tiltRotateX, rotateY: tiltRotateY }}
        className="preserve-3d h-full w-full"
      >
        <motion.div
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ type: 'spring', stiffness: 170, damping: 20, mass: 0.9 }}
          className="preserve-3d relative h-full w-full"
        >
          {/* CARD FRONT — Collector Foil Frame */}
          <div className="backface-hidden absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[1.85rem] border-2 border-[#d6b468]/55 bg-gradient-to-br from-[#231f28] via-[#151319] to-[#0b0a0e] p-5 text-[#ebe7e2] shadow-[0_32px_90px_rgba(0,0,0,0.65)]">
            {/* Holographic Rainbow Foil Sheen */}
            <motion.div
              aria-hidden="true"
              style={{
                background: useTransform(
                  [sheenX, sheenY],
                  ([x, y]) =>
                    `radial-gradient(circle at ${x} ${y}, rgba(96,165,250,0.28), rgba(167,139,250,0.16) 28%, rgba(214,180,104,0.14) 48%, transparent 68%)`
                ),
              }}
              className="pointer-events-none absolute inset-0"
            />

            {/* Top Name Plate */}
            <div className="relative z-10 flex items-center justify-between rounded-xl border border-[#d6b468]/40 bg-black/35 px-3.5 py-2">
              <span className="text-sm font-bold tracking-wide text-[#f3e5c0] uppercase">
                {PERSONAL_INFO.name}
              </span>
              <span className="font-mono text-[10px] tracking-widest text-[#d6b468]">AS // 01</span>
            </div>

            {/* Portrait Window */}
            <div className="relative z-10 my-3 flex aspect-[4/3] w-full items-end justify-center overflow-hidden rounded-xl border border-[#d6b468]/40 bg-gradient-to-b from-[#231f28] to-[#111015] pt-2">
              <img
                src={akashCutout}
                alt="Akash Singh Ability Card Portrait"
                className="h-full w-auto object-contain object-bottom"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-blue-500/12 via-transparent to-violet-500/12" />
            </div>

            {/* Title & Identity Strip (No fake numeric skill %!) */}
            <div className="relative z-10 space-y-2.5">
              <div className="rounded-xl border border-white/12 bg-white/[0.04] px-3.5 py-2.5 text-center">
                <p className="font-mono text-[10px] tracking-[0.18em] text-blue-300 uppercase">
                  AI-BASED WEB DEVELOPER
                </p>
                <p className="mt-1 text-[11px] text-[#b4b0bd]">
                  AI/ML • Computer Vision • Full-Stack Python
                </p>
              </div>

              <div className="flex items-center justify-between px-1 font-mono text-[9.5px] text-[#9b97a3]">
                <span>BASED IN BHOPAL, IN</span>
                <span>B.Tech AIML • 7.40</span>
              </div>
            </div>

            <div className="relative z-10 mt-2 flex items-center justify-between border-t border-white/10 pt-2.5 font-mono text-[10px] tracking-[0.16em] text-[#9b97a3] uppercase">
              <span>Tap / Click to Flip</span>
              <RotateCw className="h-3.5 w-3.5 text-[#d6b468]" aria-hidden="true" />
            </div>
          </div>

          {/* CARD BACK */}
          <div
            style={{ transform: 'rotateY(180deg)' }}
            className="backface-hidden absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[1.85rem] border-2 border-violet-400/45 bg-gradient-to-br from-[#191527] via-[#111019] to-[#09080d] p-6 text-[#ebe7e2] shadow-[0_32px_90px_rgba(0,0,0,0.65)]"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-violet-300 uppercase">
                <Cpu className="h-4 w-4" aria-hidden="true" />
                CORE ABILITIES
              </span>
              <span className="font-mono text-[10px] text-[#9b97a3]">BACK // 02</span>
            </div>

            <ul className="my-auto grid grid-cols-1 gap-2.5">
              {ABILITY_CARD_BACK_SKILLS.map((skill, idx) => (
                <li
                  key={skill}
                  className="flex items-center justify-between rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm font-medium text-[#ebe7e2]"
                >
                  <span>{skill}</span>
                  <span className="font-mono text-[10px] text-[#d6b468]">0{idx + 1}</span>
                </li>
              ))}
            </ul>

            <div className="flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[10px] tracking-[0.16em] text-[#9b97a3] uppercase">
              <span>Tap / Click to Return</span>
              <RotateCw className="h-3.5 w-3.5 text-violet-300" aria-hidden="true" />
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

export function AbilityCardSection() {
  const [flipped, setFlipped] = useState(false);

  return (
    <section
      id="ability-card"
      className="relative overflow-hidden border-t border-[var(--line)] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[88rem] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Editorial Prompt Side */}
          <div className="lg:col-span-5">
            <p className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-[var(--accent-blue)] uppercase">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              06 // Interactive 3D Ability Card
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-[var(--ink)] sm:text-5xl">
              Developer Ability Card.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
              Move across the card for real-time 3D tilt and holographic foil reflection, or click
              / tap to flip between Akash&apos;s identity front plate and core technical
              competencies.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => setFlipped((p) => !p)}
                className="inline-flex items-center gap-2.5 rounded-full bg-[var(--btn-bg)] px-5 py-3 text-xs font-semibold text-[var(--btn-fg)] transition-transform hover:-translate-y-0.5 cursor-pointer"
              >
                <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{flipped ? 'Show Card Front' : 'Flip to Core Abilities'}</span>
              </button>

              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--ink)] transition-colors hover:text-[var(--accent-blue)]"
              >
                <span>Collaborate</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* 3D Holographic Card */}
          <div className="flex justify-center lg:col-span-7">
            <InteractiveHoloCard flipped={flipped} onFlip={() => setFlipped((p) => !p)} />
          </div>
        </div>
      </div>
    </section>
  );
}

interface AbilityCardModalProps {
  open: boolean;
  onClose: () => void;
}

export function AbilityCardModal({ open, onClose }: AbilityCardModalProps) {
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Akash Singh 3D Ability Card"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050507]/95 p-6 text-[#ebe7e2] backdrop-blur-xl"
      onClick={onClose}
    >
      {/* Subtle Starry Warm Bokeh Backdrop (matching step_88_media_0.jpg) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 25% 30%, rgba(214,180,104,0.08), transparent 40%), radial-gradient(circle at 75% 70%, rgba(96,165,250,0.09), transparent 45%)',
        }}
      />

      {/* Top Bar */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="absolute inset-x-0 top-0 flex items-center justify-between p-6 sm:px-10"
      >
        <div>
          <p className="font-mono text-xs tracking-[0.22em] text-[#ebe7e2] uppercase">AKASH SINGH</p>
          <p className="text-xs text-[#9b97a3] italic">Ability card</p>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-4 py-2 text-xs font-medium text-[#ebe7e2] transition-colors hover:bg-white/15 cursor-pointer"
        >
          <X className="h-3.5 w-3.5" />
          <span>Close</span>
        </button>
      </div>

      <div onClick={(e) => e.stopPropagation()} className="relative z-10 flex flex-col items-center">
        <InteractiveHoloCard flipped={flipped} onFlip={() => setFlipped((p) => !p)} />
        <p className="mt-6 font-mono text-[10px] tracking-[0.22em] text-[#9b97a3] uppercase">
          HOVER TO TILT · CLICK OR TAP TO FLIP · ESC TO CLOSE
        </p>
      </div>
    </div>
  );
}
