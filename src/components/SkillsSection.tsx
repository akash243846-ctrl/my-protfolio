import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import arsenalVisualImg from '../assets/arsenal-visual.jpg';
import { SKILL_CATEGORIES } from '../data/portfolioData';

const OPTIC_NODES = [
  { id: 'left-optic', top: '44%', left: '24%' },
  { id: 'right-optic', top: '44%', left: '76%' },
  { id: 'top-core', top: '34%', left: '50%' },
  { id: 'bottom-core', top: '65%', left: '50%' },
] as const;

export function SkillsSection() {
  const prefersReduced = useReducedMotion();
  const [selectedId, setSelectedId] = useState<string>('all');
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const activeCategory =
    SKILL_CATEGORIES.find((cat) => cat.id === (hoveredId ?? selectedId)) ?? SKILL_CATEGORIES[1];

  const displayedCategories =
    selectedId === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedId);

  return (
    <section
      id="skills"
      className="relative border-t border-[var(--line)] bg-[var(--bg)] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[88rem] px-5 sm:px-8 lg:px-10">
        <div className="mb-12 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--accent-blue)] uppercase">
              04 // Technical Stack
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-[var(--ink)] sm:text-5xl">
              My Technical Arsenal.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--muted)] sm:text-base">
              Core languages, computer vision frameworks, machine learning libraries, and modern web
              engineering tools I actively build with — zero arbitrary percentages.
            </p>

            {/* Category Filter Pills */}
            <div className="mt-7 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setSelectedId('all')}
                className={`rounded-full border px-4 py-2 font-mono text-xs transition-all cursor-pointer ${
                  selectedId === 'all'
                    ? 'border-[var(--ink)] bg-[var(--ink)] text-[var(--bg)]'
                    : 'border-[var(--line)] bg-transparent text-[var(--muted)] hover:text-[var(--ink)]'
                }`}
              >
                All Domains
              </button>
              {SKILL_CATEGORIES.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setSelectedId(category.id)}
                  className={`rounded-full border px-4 py-2 font-mono text-xs transition-all cursor-pointer ${
                    selectedId === category.id
                      ? 'border-[var(--ink)] bg-[var(--ink)] text-[var(--bg)]'
                      : 'border-[var(--line)] bg-transparent text-[var(--muted)] hover:text-[var(--ink)]'
                  }`}
                >
                  {category.label}
                </button>
              ))}
            </div>
          </div>

          {/* Animated Technical Arsenal Showcase */}
          <div className="group relative overflow-hidden rounded-3xl border border-[var(--line)] bg-[var(--card-surface)] p-4 shadow-xl sm:p-5 lg:col-span-5">
            <div className="mb-3 flex items-center justify-between font-mono text-[10px] tracking-[0.18em] text-[var(--muted)] uppercase">
              <span className="inline-flex items-center gap-2">
                <span
                  className="h-2 w-2 animate-pulse rounded-full transition-colors duration-500"
                  style={{
                    backgroundColor: activeCategory.accentHex,
                    boxShadow: `0 0 12px ${activeCategory.accentHex}`,
                  }}
                />
                <span>Architecture Stack Visual</span>
              </span>
              <span style={{ color: activeCategory.accentHex }}>{activeCategory.label}</span>
            </div>

            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[var(--line)] bg-[#101116]">
              {/* Smooth animated 3D architectural hardware artwork */}
              <motion.img
                src={arsenalVisualImg}
                alt="Akash Singh Technical Arsenal modular smoked glass and titanium architecture visual"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03] select-none"
                animate={
                  prefersReduced
                    ? undefined
                    : {
                        scale: [1.02, 1.075, 1.02],
                        y: [0, -5, 0],
                      }
                }
                transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
              />

              {/* Domain-reactive ambient halo glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 transition-all duration-700"
                style={{
                  background: `radial-gradient(circle at 50% 48%, ${activeCategory.accentHex}26 0%, transparent 62%)`,
                }}
              />

              {/* Soft specular glass sheen sweep */}
              {!prefersReduced && (
                <motion.div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 w-36 -skew-x-12 opacity-30"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${activeCategory.accentHex}44, transparent)`,
                  }}
                  animate={{ left: ['-30%', '130%'] }}
                  transition={{
                    duration: 6.4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    repeatDelay: 1.5,
                  }}
                />
              )}

              {/* Subtle pulsing fiber-optic light nodes */}
              {OPTIC_NODES.map((node, index) => (
                <motion.span
                  key={node.id}
                  aria-hidden="true"
                  style={{
                    top: node.top,
                    left: node.left,
                    backgroundColor: activeCategory.accentHex,
                    boxShadow: `0 0 16px ${activeCategory.accentHex}`,
                  }}
                  className="pointer-events-none absolute h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full transition-colors duration-500"
                  animate={
                    prefersReduced
                      ? undefined
                      : {
                          scale: [0.8, 1.65, 0.8],
                          opacity: [0.3, 0.9, 0.3],
                        }
                  }
                  transition={{
                    duration: 2.5,
                    delay: index * 0.6,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                />
              ))}
            </div>

            {/* Active Domain Chips */}
            <div className="mt-3.5 border-t border-[var(--line)] pt-3">
              <div className="flex flex-wrap gap-1.5">
                {activeCategory.items.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-[var(--line)] bg-[var(--surface)]/80 px-2.5 py-1 font-mono text-[10px] text-[var(--ink)] transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Categorized Tech Showcase */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {displayedCategories.map((category) => (
            <div
              key={category.id}
              onMouseEnter={() => setHoveredId(category.id)}
              onMouseLeave={() => setHoveredId(null)}
              className="group relative flex flex-col justify-between rounded-3xl border border-[var(--line)] bg-[var(--card-surface)] p-6 transition-all duration-300 hover:border-[var(--ink)]/30"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: category.accentHex }}
                  />
                  <span className="font-mono text-[10px] tracking-[0.18em] text-[var(--muted)] uppercase">
                    {category.items.length} Technologies
                  </span>
                </div>

                <h3 className="mt-4 text-xl font-bold text-[var(--ink)]">{category.label}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[var(--muted)]">
                  {category.description}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {category.items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3.5 py-2 text-xs font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent-blue)]/60"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
