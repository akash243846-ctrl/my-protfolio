import { useEffect, useRef, useState } from 'react';
import { Award, Briefcase, CheckCircle2, GraduationCap } from 'lucide-react';
import { EDUCATION_ITEMS, EXPERIENCE_ITEMS } from '../data/portfolioData';

interface TimelineMilestone {
  id: string;
  dialText: string;
  periodLabel: string;
  category: 'Education' | 'Internship' | 'Certification';
  title: string;
  subtitle: string;
  badge: string;
  bullets: string[];
}

const MILESTONES: TimelineMilestone[] = [
  {
    id: EDUCATION_ITEMS[0].id,
    dialText: '2024–28',
    periodLabel: '2024 – 2028 · CURRENTLY IN 3RD YEAR',
    category: 'Education',
    title: EDUCATION_ITEMS[0].institution,
    subtitle: EDUCATION_ITEMS[0].qualification,
    badge: EDUCATION_ITEMS[0].score,
    bullets: [
      'Specializing in Artificial Intelligence & Machine Learning',
      'Current Academic Standing: CGPA 7.40',
      'Building applied projects across Computer Vision, ML & Web APIs',
    ],
  },
  {
    id: EXPERIENCE_ITEMS[0].id,
    dialText: 'OPENCV',
    periodLabel: 'EXPERIENCE · PYTHON & OPENCV',
    category: 'Internship',
    title: EXPERIENCE_ITEMS[0].title,
    subtitle: EXPERIENCE_ITEMS[0].description,
    badge: 'Internship',
    bullets: EXPERIENCE_ITEMS[0].highlights,
  },
  {
    id: EXPERIENCE_ITEMS[1].id,
    dialText: 'TCS',
    periodLabel: 'CERTIFICATION · PROFESSIONAL SKILLS',
    category: 'Certification',
    title: EXPERIENCE_ITEMS[1].title,
    subtitle: EXPERIENCE_ITEMS[1].description,
    badge: 'Course',
    bullets: EXPERIENCE_ITEMS[1].highlights,
  },
  {
    id: EDUCATION_ITEMS[1].id,
    dialText: '2023',
    periodLabel: '2023 · HIGHER SECONDARY',
    category: 'Education',
    title: 'Class XII — MP Board',
    subtitle: EDUCATION_ITEMS[1].qualification,
    badge: EDUCATION_ITEMS[1].score,
    bullets: ['Completed Class XII under MP Board with 91%'],
  },
  {
    id: EDUCATION_ITEMS[2].id,
    dialText: '2021',
    periodLabel: '2021 · SECONDARY',
    category: 'Education',
    title: 'Class X — MP Board',
    subtitle: EDUCATION_ITEMS[2].qualification,
    badge: EDUCATION_ITEMS[2].score,
    bullets: ['Completed Class X under MP Board with 88%'],
  },
];

export function JourneySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const dialCanvasRef = useRef<HTMLCanvasElement>(null);
  const itemRefs = useRef<(HTMLElement | null)[]>([]);
  const [activeIdx, setActiveIdx] = useState(0);

  // Observe which timeline milestone is closest to reading focus
  useEffect(() => {
    const nodes = itemRefs.current.filter((n): n is HTMLElement => Boolean(n));
    if (nodes.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          const idx = nodes.indexOf(visible[0].target as HTMLElement);
          if (idx >= 0) setActiveIdx(idx);
        }
      },
      { rootMargin: '-32% 0px -44% 0px', threshold: [0.15, 0.4, 0.7] }
    );

    nodes.forEach((n) => observer.observe(n));
    return () => observer.disconnect();
  }, []);

  // Draw rotating radial chronograph dial behind the sticky milestone display
  useEffect(() => {
    const canvas = dialCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    const drawDial = () => {
      const size = 460;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (canvas.width !== size * dpr) {
        canvas.width = size * dpr;
        canvas.height = size * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }

      const sec = sectionRef.current;
      let progress = 0;
      if (sec) {
        const rect = sec.getBoundingClientRect();
        const span = Math.max(1, rect.height - window.innerHeight);
        progress = Math.min(1, Math.max(0, -rect.top / span));
      }

      const isDark = document.documentElement.dataset.mode !== 'light';
      const strokeBase = isDark ? 'rgba(235, 231, 226, 0.08)' : 'rgba(26, 24, 24, 0.08)';
      const strokeTick = isDark ? 'rgba(235, 231, 226, 0.14)' : 'rgba(26, 24, 24, 0.14)';

      ctx.clearRect(0, 0, size, size);
      const cx = size / 2;
      const cy = size / 2;

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(progress * Math.PI * 0.75);

      // Concentric chronograph rings
      [110, 155, 200].forEach((r) => {
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, Math.PI * 2);
        ctx.strokeStyle = strokeBase;
        ctx.lineWidth = 1;
        ctx.stroke();
      });

      // Radial watch ticks
      for (let i = 0; i < 60; i++) {
        const a = (i / 60) * Math.PI * 2;
        const inner = i % 5 === 0 ? 182 : 192;
        const outer = 200;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * inner, Math.sin(a) * inner);
        ctx.lineTo(Math.cos(a) * outer, Math.sin(a) * outer);
        ctx.strokeStyle = i % 5 === 0 ? strokeTick : strokeBase;
        ctx.lineWidth = i % 5 === 0 ? 1.5 : 1;
        ctx.stroke();
      }
      ctx.restore();
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(drawDial);
    };

    drawDial();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, [activeIdx]);

  const active = MILESTONES[activeIdx] ?? MILESTONES[0];

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="story-diagonal-bg relative overflow-x-clip border-t border-[var(--line)] py-24 sm:py-32"
    >
      {/* Corner ambient washes (inspired by therishithakor.com story section) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-[420px] w-[420px] rounded-full bg-amber-500/[0.12] blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-0 h-[440px] w-[440px] rounded-full bg-blue-500/[0.14] blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-[88rem] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          {/* LEFT STICKY CHRONOGRAPH COLUMN */}
          <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
            <div className="relative py-6">
              {/* Rotating Chronograph Canvas */}
              <canvas
                ref={dialCanvasRef}
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-1/2 h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 opacity-80 sm:h-[440px] sm:w-[440px]"
              />

              <div className="relative z-10">
                <p className="inline-flex items-center gap-2 text-xs font-medium text-[var(--muted)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--ink)]/60" />
                  <span>05 // My Story &amp; Journey</span>
                </p>

                <h2 className="mt-2.5 text-3xl font-bold tracking-[-0.03em] text-[var(--ink)] sm:text-4xl">
                  Experience &amp; Education.
                </h2>

                {/* Giant Rolling Milestone Display */}
                <div className="mt-6 overflow-hidden">
                  <p
                    key={active.id}
                    className="text-6xl leading-none font-bold tracking-[-0.05em] text-[var(--ink)] tabular-nums transition-all duration-300 sm:text-7xl lg:text-[5.5rem]"
                  >
                    {active.dialText}
                  </p>
                </div>

                <p className="mt-4 font-mono text-[11px] tracking-[0.18em] text-[var(--muted)] uppercase">
                  {active.periodLabel}
                </p>

                {/* Step Progress Counter (01 / 05) */}
                <div className="mt-5 flex items-center gap-4">
                  <span className="font-mono text-xs font-semibold text-[var(--ink)] tabular-nums">
                    0{activeIdx + 1} <span className="text-[var(--muted)]">/ 0{MILESTONES.length}</span>
                  </span>
                  <div className="h-[2px] w-36 overflow-hidden rounded-full bg-[var(--line)]">
                    <div
                      className="h-full rounded-full bg-[var(--ink)] transition-all duration-300"
                      style={{ width: `${((activeIdx + 1) / MILESTONES.length) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SCROLLING TIMELINE CHAPTERS */}
          <div className="relative space-y-8 pl-6 sm:pl-9 lg:col-span-7">
            {/* Vertical Spine */}
            <div
              aria-hidden="true"
              className="absolute top-3 bottom-3 left-2 w-[1.5px] bg-[var(--line)] sm:left-3"
            />

            {MILESTONES.map((item, idx) => {
              const isActive = idx === activeIdx;
              const Icon =
                item.category === 'Internship'
                  ? Briefcase
                  : item.category === 'Certification'
                    ? Award
                    : GraduationCap;

              return (
                <article
                  key={item.id}
                  ref={(el) => {
                    itemRefs.current[idx] = el;
                  }}
                  onClick={() => setActiveIdx(idx)}
                  className={`relative cursor-pointer rounded-3xl border p-6 transition-all duration-400 sm:p-8 ${
                    isActive
                      ? 'border-[var(--ink)]/25 bg-[var(--card-surface)] shadow-xl'
                      : 'border-[var(--line)] bg-[color-mix(in_srgb,var(--card-surface)_55%,transparent)] opacity-65 hover:opacity-95'
                  }`}
                >
                  {/* Timeline Node Dot */}
                  <span
                    aria-hidden="true"
                    className={`absolute top-8 -left-[22px] flex h-3.5 w-3.5 items-center justify-center rounded-full border transition-all sm:-left-[30px] ${
                      isActive
                        ? 'scale-125 border-emerald-300 bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.7)]'
                        : 'border-[var(--line)] bg-[var(--bg)]'
                    }`}
                  />

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.18em] text-[var(--muted)] uppercase">
                      <Icon className="h-3.5 w-3.5 text-[var(--accent-blue)]" aria-hidden="true" />
                      {item.periodLabel}
                    </span>

                    <span className="rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 py-1 font-mono text-[11px] font-semibold text-[var(--ink)]">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="mt-3 text-xl font-bold tracking-tight text-[var(--ink)] sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[var(--muted)]">{item.subtitle}</p>

                  <ul className="mt-4 space-y-2">
                    {item.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-xs leading-relaxed text-[var(--ink)]/85 sm:text-sm"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-blue)]"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
