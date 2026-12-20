import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowLeft, ArrowRight, CheckCircle2, Layers } from 'lucide-react';
import { INTERACTIVE_DOORS, PROJECTS, type DoorItem } from '../data/portfolioData';

const DOOR_COLORS = [
  { main: '#1e3050', dark: '#17253e' }, // DOOR 01 — AI
  { main: '#462f42', dark: '#372434' }, // DOOR 02 — Computer Vision
  { main: '#33524d', dark: '#27403c' }, // DOOR 03 — Web Development
  { main: '#954b27', dark: '#7b3c1d' }, // DOOR 04 — GenAI & Automation
];

export function InteractiveDoorsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const corridorRef = useRef<HTMLDivElement>(null);
  const unitRefs = useRef<(HTMLDivElement | null)[]>([]);
  const leafRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [mobileIdx, setMobileIdx] = useState(0);
  const [enteredDoor, setEnteredDoor] = useState<DoorItem | null>(null);
  const [isWalking, setIsWalking] = useState(false);

  // Swing door inward on hover (+20deg) or wide open on enter (+74deg) — exact reference door physics
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const duration = prefersReduced ? 0.05 : 0.6;

    INTERACTIVE_DOORS.forEach((door, idx) => {
      const leaf = leafRefs.current[door.id];
      if (!leaf) return;

      const isEntered = enteredDoor?.id === door.id;
      const isHovered = hoveredIdx === idx;

      gsap.to(leaf, {
        rotateY: isEntered ? 76 : isHovered ? 18 : 0,
        duration,
        ease: isEntered ? 'power3.inOut' : 'power3.out',
      });
    });
  }, [hoveredIdx, enteredDoor]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && enteredDoor) {
        setEnteredDoor(null);
        setHoveredIdx(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [enteredDoor]);

  const handleEnterDoor = (door: DoorItem, idx: number) => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setIsWalking(true);
    setHoveredIdx(idx);

    const leaf = leafRefs.current[door.id];
    const corridor = corridorRef.current;
    const unit = unitRefs.current[idx];

    if (!prefersReduced && leaf && corridor && unit) {
      // Swing door wide first, then walk camera straight into that doorway's illuminated gap
      const cRect = corridor.getBoundingClientRect();
      const uRect = unit.getBoundingClientRect();
      const originX = ((uRect.left + uRect.width * 0.72 - cRect.left) / cRect.width) * 100;
      const originY = ((uRect.top + uRect.height * 0.55 - cRect.top) / cRect.height) * 100;

      gsap.to(leaf, { rotateY: 76, duration: 0.48, ease: 'power3.out' });
      gsap.set(corridor, { transformOrigin: `${originX.toFixed(1)}% ${originY.toFixed(1)}%` });
      gsap.to(corridor, {
        scale: 2.6,
        opacity: 0,
        duration: 0.65,
        delay: 0.16,
        ease: 'power3.in',
        onComplete: () => {
          setEnteredDoor(door);
          setIsWalking(false);
          gsap.set(corridor, { scale: 1, opacity: 1, clearProps: 'transformOrigin' });
        },
      });
    } else {
      setEnteredDoor(door);
      setIsWalking(false);
    }
  };

  const handleExitRoom = () => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setEnteredDoor(null);
    setHoveredIdx(null);

    if (!prefersReduced && corridorRef.current) {
      gsap.fromTo(
        corridorRef.current,
        { scale: 1.35, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.6, ease: 'power3.out' }
      );
    }
  };

  const hoveredDoor = hoveredIdx !== null ? INTERACTIVE_DOORS[hoveredIdx] : null;
  const infoOnRight = hoveredIdx !== null && hoveredIdx < 2;
  const mobileDoor = INTERACTIVE_DOORS[mobileIdx] ?? INTERACTIVE_DOORS[0];

  const relatedProjects = enteredDoor
    ? PROJECTS.filter((p) => enteredDoor.relatedProjectIds.includes(p.id))
    : [];

  return (
    <section
      id="explore"
      ref={sectionRef}
      style={{ backgroundColor: 'var(--wall-bg)' }}
      className="relative -mt-6 overflow-hidden pt-24 pb-20 sm:pt-32 sm:pb-24"
    >
      {/* Overhead hallway ambient lighting + subtle vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(60% 45% at 50% 24%, var(--wall-hi), transparent 72%), linear-gradient(180deg, rgba(0,0,0,0.2) 0%, transparent 18%, transparent 86%, rgba(0,0,0,0.16) 100%)',
        }}
      />

      {/* Baseboard + Perspective Floor */}
      <div
        aria-hidden="true"
        style={{ backgroundColor: 'var(--baseboard)', borderColor: 'var(--line)' }}
        className="pointer-events-none absolute inset-x-0 bottom-10 h-5 border-t"
      />
      <div
        aria-hidden="true"
        style={{
          background: 'linear-gradient(180deg, var(--floor-1) 0%, var(--floor-2) 100%)',
        }}
        className="pointer-events-none absolute inset-x-0 bottom-0 h-10"
      />

      <div ref={corridorRef} className="relative z-10 mx-auto max-w-[88rem] px-5 sm:px-8 lg:px-10">
        {/* Centered Architectural Header */}
        <div className="mb-10 text-center sm:mb-14">
          <p className="font-mono text-[11px] tracking-[0.22em] text-[var(--muted)] uppercase">
            • Interactive Thresholds
          </p>
          <h2 className="mt-2.5 text-3xl font-bold tracking-[-0.03em] text-[var(--ink)] sm:text-5xl lg:text-[3.4rem]">
            Explore My World
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-[var(--muted)] sm:text-base">
            Different interests. One passion — building intelligent technology.
          </p>
        </div>

        {/* Mobile Active Door Info & Dot Selector (< 1024px) */}
        <div className="mb-6 rounded-3xl border border-[var(--line)] bg-[color-mix(in_srgb,var(--panel)_88%,transparent)] p-5 backdrop-blur-md lg:hidden">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="font-mono text-[10px] tracking-[0.18em] text-[var(--accent-blue)] uppercase">
                {mobileDoor.number} // {mobileDoor.tagline}
              </p>
              <h3 className="mt-1 text-xl font-bold text-[var(--ink)]">{mobileDoor.shortTitle}</h3>
            </div>
            <button
              type="button"
              onClick={() => handleEnterDoor(mobileDoor, mobileIdx)}
              className="shrink-0 whitespace-nowrap rounded-full bg-[var(--btn-bg)] px-4 py-2 text-xs font-semibold text-[var(--btn-fg)]"
            >
              Open Room →
            </button>
          </div>

          <ul className="mt-3 grid grid-cols-2 gap-1.5">
            {mobileDoor.topics.map((t) => (
              <li key={t} className="flex items-center gap-1.5 text-xs text-[var(--ink)]/85">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[var(--accent-blue)]" />
                <span className="truncate">{t}</span>
              </li>
            ))}
          </ul>

          {/* Mobile Dot Controls */}
          <div className="mt-4 flex items-center justify-center gap-2">
            {INTERACTIVE_DOORS.map((d, i) => (
              <button
                key={d.id}
                type="button"
                aria-label={`Select ${d.shortTitle}`}
                onClick={() => setMobileIdx(i)}
                className={`h-2 rounded-full transition-all ${
                  mobileIdx === i ? 'w-6 bg-[var(--ink)]' : 'w-2 bg-[var(--muted)]/45'
                }`}
              />
            ))}
          </div>
        </div>

        {/* 4 Arched Fluted Doors Corridor */}
        <div className="relative">
          {/* Desktop Floating Domain Checklist Overlay (appears over faded doors on hover!) */}
          {hoveredDoor && !isWalking && (
            <div
              aria-live="polite"
              className={`pointer-events-none absolute top-1/2 z-20 hidden w-[38%] -translate-y-1/2 transition-all duration-300 lg:block ${
                infoOnRight ? 'right-6' : 'left-6'
              }`}
            >
              <div className="rounded-3xl border border-[var(--line)] bg-[color-mix(in_srgb,var(--panel)_86%,transparent)] p-7 shadow-2xl backdrop-blur-xl">
                <p className="font-mono text-[10px] tracking-[0.2em] text-[var(--accent-blue)] uppercase">
                  {hoveredDoor.number} // {hoveredDoor.tagline}
                </p>
                <h3 className="mt-2 text-2xl font-bold tracking-tight text-[var(--ink)]">
                  {hoveredDoor.shortTitle}
                </h3>

                <ul className="mt-5 space-y-2.5">
                  {hoveredDoor.topics.map((topic) => (
                    <li key={topic} className="flex items-center gap-2.5 text-sm text-[var(--ink)]">
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-[var(--accent-blue)]"
                        aria-hidden="true"
                      />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-5 font-mono text-[10px] tracking-[0.18em] text-[var(--muted)] uppercase">
                  Click door to enter →
                </p>
              </div>
            </div>
          )}

          {/* Doors Grid (Mobile horizontal swipe / Desktop 4-door wall) */}
          <div className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 lg:grid lg:grid-cols-4 lg:gap-8 lg:overflow-visible lg:pb-0">
            {INTERACTIVE_DOORS.map((door, idx) => {
              const palette = DOOR_COLORS[idx % DOOR_COLORS.length];
              const isHovered = hoveredIdx === idx;
              const isDimmed = hoveredIdx !== null && hoveredIdx !== idx;

              return (
                <div
                  key={door.id}
                  ref={(el) => {
                    unitRefs.current[idx] = el;
                  }}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  onFocus={() => setMobileIdx(idx)}
                  className={`flex min-w-[74vw] snap-center flex-col items-center transition-opacity duration-500 sm:min-w-[44vw] lg:min-w-0 ${
                    isDimmed ? 'lg:opacity-15' : 'opacity-100'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => handleEnterDoor(door, idx)}
                    aria-label={`Open ${door.title} door`}
                    data-cursor="Click to enter"
                    className="group relative h-[345px] w-full max-w-[265px] cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-blue-400 sm:h-[395px]"
                  >
                    {/* Arched Outer Frame / Casing */}
                    <div
                      style={{
                        backgroundColor: 'var(--casing)',
                        boxShadow:
                          '0 22px 44px -18px rgba(0,0,0,0.55), inset 0 2px 6px rgba(255,255,255,0.12)',
                      }}
                      className="relative h-full w-full rounded-t-[999px] p-3 pb-0"
                    >
                      {/* Doorway Recess + Glowing Threshold Wedge */}
                      <div className="perspective-1400 relative h-full w-full overflow-hidden rounded-t-[999px] bg-[#0b0a0d]">
                        {/* Bright Illuminated Interior Behind Door */}
                        <div
                          aria-hidden="true"
                          style={{
                            background:
                              'radial-gradient(circle at 75% 48%, #fff6df 0%, #f7cb88 34%, rgba(96,165,250,0.24) 70%, #0d0c10 100%)',
                          }}
                          className={`absolute inset-0 transition-opacity duration-500 ${
                            isHovered ? 'opacity-100' : 'opacity-25'
                          }`}
                        />

                        {/* Hinged 3D Fluted Door Leaf (swings INWARD on left hinge) */}
                        <div
                          ref={(el) => {
                            leafRefs.current[door.id] = el;
                          }}
                          style={{
                            transformOrigin: 'left center',
                            backgroundColor: palette.main,
                          }}
                          className="door-fluted preserve-3d relative flex h-full w-full flex-col items-center justify-between rounded-t-[999px] px-4 pt-20 pb-8 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]"
                        >
                          {/* Brushed Brass Nameplate */}
                          <div className="brass-plaque relative z-10 w-[86%] rounded-[3px] px-2.5 py-2 text-center">
                            <p className="font-mono text-[8.5px] font-bold tracking-[0.2em] text-[#2a1f10]/80 uppercase">
                              {door.number}
                            </p>
                            <p className="mt-0.5 text-[11px] leading-tight font-bold tracking-wide text-[#1d160b] uppercase">
                              {door.shortTitle}
                            </p>
                          </div>

                          {/* Brass Door Handle & Keyhole */}
                          <div className="relative z-10 flex w-full items-center justify-end pr-2">
                            <div className="flex flex-col items-end gap-2">
                              <div className="relative flex items-center">
                                <span className="h-2.5 w-11 rounded-full bg-gradient-to-b from-[#f3de9f] via-[#c7a14f] to-[#7c6127] shadow-[0_3px_6px_rgba(0,0,0,0.45)] transition-transform duration-300 group-hover:-rotate-6" />
                                <span className="-ml-2 h-4 w-4 rounded-full border border-[#7c6127] bg-gradient-to-br from-[#f3de9f] to-[#9b7a35]" />
                              </div>
                              <div className="mr-0.5 flex h-5 w-2.5 items-center justify-center rounded-full border border-[#7c6127] bg-gradient-to-b from-[#ebd493] to-[#9a7933]">
                                <span className="h-2 w-0.5 rounded-full bg-[#241b0c]" />
                              </div>
                            </div>
                          </div>

                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-black/35 to-transparent"
                          />
                        </div>
                      </div>
                    </div>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ENTERED ROOM FULLSCREEN VIEW + Floating "← Back to the doors" Pill */}
      {enteredDoor && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="room-title"
          style={{ backgroundColor: 'var(--bg)', color: 'var(--ink)' }}
          className="fixed inset-0 z-[85] overflow-y-auto px-5 pt-24 pb-24 sm:px-8 lg:px-12"
        >
          <div className="mx-auto max-w-[82rem]">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--line)] pb-6">
              <p className="font-mono text-xs tracking-[0.2em] text-[var(--accent-blue)] uppercase">
                {enteredDoor.number} // ROOM OPEN
              </p>

              <div className="flex flex-wrap gap-2">
                {INTERACTIVE_DOORS.map((d, i) => (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => setEnteredDoor(d)}
                    className={`rounded-full border px-3.5 py-1.5 font-mono text-[11px] transition-colors cursor-pointer ${
                      d.id === enteredDoor.id
                        ? 'border-[var(--ink)] bg-[var(--ink)] text-[var(--bg)]'
                        : 'border-[var(--line)] text-[var(--muted)] hover:text-[var(--ink)]'
                    }`}
                  >
                    0{i + 1} · {d.shortTitle}
                  </button>
                ))}
              </div>
            </div>

            <h3
              id="room-title"
              className="mt-8 text-4xl leading-[0.98] font-bold tracking-[-0.03em] text-[var(--ink)] sm:text-6xl lg:text-[5.25rem]"
            >
              {enteredDoor.shortTitle}
            </h3>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--muted)] sm:text-lg">
              {enteredDoor.description}
            </p>

            <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="rounded-3xl border border-[var(--line)] bg-[var(--card-surface)] p-6 sm:p-8 lg:col-span-6">
                <p className="font-mono text-xs tracking-[0.18em] text-[var(--muted)] uppercase">
                  Core Domain Focus
                </p>
                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {enteredDoor.topics.map((topic) => (
                    <div
                      key={topic}
                      className="flex items-center gap-3 rounded-2xl border border-[var(--line)] bg-[var(--bg)]/50 px-4 py-3.5 text-sm font-medium text-[var(--ink)]"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--accent-blue)]" />
                      <span>{topic}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl border border-[var(--line)] bg-[var(--card-surface)] p-6 sm:p-8 lg:col-span-6">
                <p className="font-mono text-xs tracking-[0.18em] text-[var(--muted)] uppercase">
                  Engineering Workflow
                </p>
                <ol className="mt-5 space-y-3">
                  {enteredDoor.workflowSteps.map((step, i) => (
                    <li
                      key={step}
                      className="flex items-start gap-3.5 rounded-2xl border border-[var(--line)] bg-[var(--bg)]/50 p-4 text-sm text-[var(--ink)]"
                    >
                      <span className="font-mono text-xs font-bold text-[var(--accent-blue)]">
                        0{i + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="mt-10">
              <p className="mb-4 font-mono text-xs tracking-[0.18em] text-[var(--muted)] uppercase">
                Projects Built With {enteredDoor.shortTitle}
              </p>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {relatedProjects.map((project) => (
                  <a
                    key={project.id}
                    href={`#project-${project.id}`}
                    onClick={handleExitRoom}
                    className="group flex flex-col justify-between rounded-3xl border border-[var(--line)] bg-[var(--card-surface)] p-6 transition-transform duration-300 hover:-translate-y-1 sm:p-7"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs text-[var(--accent-blue)]">
                          PROJECT {project.number}
                        </span>
                        <Layers className="h-4 w-4 text-[var(--muted)] group-hover:text-[var(--ink)]" />
                      </div>
                      <h4 className="mt-3 text-xl font-bold text-[var(--ink)]">{project.title}</h4>
                      <p className="mt-2 text-sm text-[var(--muted)]">{project.description}</p>
                    </div>
                    <span className="mt-5 inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[var(--ink)]">
                      Inspect Project Showcase <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={handleExitRoom}
            className="fixed bottom-6 left-6 z-[90] inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[color-mix(in_srgb,var(--panel)_92%,transparent)] px-5 py-3 text-xs font-medium text-[var(--ink)] shadow-2xl backdrop-blur-xl transition-transform hover:-translate-y-0.5 cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to the doors</span>
          </button>
        </div>
      )}
    </section>
  );
}
