import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Code2, Cpu, Eye, Globe, GraduationCap, Sparkles } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const HIGHLIGHT_ICONS = [GraduationCap, Sparkles, Code2, Cpu, Eye, Globe];

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState<number>(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.about-reveal',
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative border-t border-[var(--line)] bg-[var(--bg)] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[88rem] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Narrative */}
          <div className="lg:col-span-7">
            <p className="about-reveal font-mono text-xs tracking-[0.2em] text-[var(--accent-blue)] uppercase">
              02 // About Me
            </p>
            <h2 className="about-reveal mt-3 text-3xl font-bold tracking-[-0.03em] text-[var(--ink)] sm:text-5xl">
              More Than Just Code.
            </h2>

            <div className="about-reveal mt-7 space-y-5 text-base leading-relaxed text-[var(--ink)]/85 sm:text-lg">
              {PERSONAL_INFO.aboutParagraphs.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>

            <blockquote className="about-reveal mt-8 rounded-3xl border border-[var(--line)] bg-[var(--card-surface)] p-6 sm:p-7">
              <p className="text-sm leading-relaxed text-[var(--muted)] italic sm:text-base">
                &ldquo;{PERSONAL_INFO.personalIntro[0]} {PERSONAL_INFO.personalIntro[1]}&rdquo;
              </p>
              <footer className="mt-4 flex items-center gap-3 font-mono text-[11px] tracking-[0.16em] text-[var(--ink)]/80 uppercase">
                <span className="h-[1px] w-6 bg-[var(--accent-blue)]" />
                <span>
                  {PERSONAL_INFO.name} — {PERSONAL_INFO.location}
                </span>
              </footer>
            </blockquote>
          </div>

          {/* Right Interactive Profile Dossier */}
          <div className="about-reveal lg:col-span-5">
            <div className="rounded-3xl border border-[var(--line)] bg-[var(--card-surface)] p-6 shadow-xl sm:p-8">
              <div className="flex items-center justify-between border-b border-[var(--line)] pb-4">
                <div>
                  <span className="font-mono text-[10px] tracking-[0.2em] text-[var(--accent-blue)] uppercase">
                    Developer Dossier
                  </span>
                  <h3 className="mt-1 text-xl font-bold text-[var(--ink)]">{PERSONAL_INFO.name}</h3>
                </div>
                <span className="rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 py-1 font-mono text-[10px] tracking-widest text-[var(--ink)] uppercase">
                  2024–2028
                </span>
              </div>

              <p className="mt-4 text-xs leading-relaxed text-[var(--muted)]">
                Oriental College of Technology, Bhopal • Artificial Intelligence &amp; Machine
                Learning
              </p>

              <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
                {PERSONAL_INFO.aboutHighlights.map((highlight, idx) => {
                  const Icon = HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length];
                  const isFocused = activeIndex === idx;
                  return (
                    <button
                      key={highlight}
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => setActiveIndex(idx)}
                      className={`flex items-center justify-between rounded-2xl border px-4 py-3.5 text-left transition-all duration-300 cursor-pointer ${
                        isFocused
                          ? 'border-[var(--accent-blue)]/50 bg-[var(--surface)] text-[var(--ink)] shadow-sm'
                          : 'border-[var(--line)] bg-transparent text-[var(--muted)] hover:text-[var(--ink)]'
                      }`}
                    >
                      <span className="flex items-center gap-3 text-sm font-medium">
                        <Icon
                          className={`h-4 w-4 ${isFocused ? 'text-[var(--accent-blue)]' : 'text-[var(--muted)]'}`}
                          aria-hidden="true"
                        />
                        <span>{highlight}</span>
                      </span>
                      <span className="font-mono text-[10px] opacity-70">0{idx + 1}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
