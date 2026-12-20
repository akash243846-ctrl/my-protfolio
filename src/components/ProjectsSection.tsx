import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, CheckCircle2, Code2, Eye, Layers, Sparkles, X } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';
import { PlacementMockup, TrafficMockup } from './ProjectMockups';

gsap.registerPlugin(ScrollTrigger);

interface ProjectsSectionProps {
  onRequestProjectInfo: (projectTitle: string) => void;
}

export function ProjectsSection({ onRequestProjectInfo }: ProjectsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.project-editorial-card').forEach((card) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 32 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 80%',
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const renderMockup = (projectId: string) => {
    if (projectId === 'traffic-control') return <TrafficMockup />;
    return <PlacementMockup />;
  };

  const handleRequestDemoOrCode = (title: string) => {
    setSelectedProject(null);
    onRequestProjectInfo(title);
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative border-t border-[var(--line)] bg-[var(--bg)] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[88rem] px-5 sm:px-8 lg:px-10">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--accent-blue)] uppercase">
              03 // Selected Work
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-[var(--ink)] sm:text-5xl">
              Selected Projects.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[var(--muted)] sm:text-base">
            Large editorial showcases across Computer Vision and Machine Learning — featuring live
            animated architecture previews and interactive system breakdowns.
          </p>
        </div>

        {/* Editorial Alternating Project Showcases (inspired by therishithakor.com room cards) */}
        <div className="space-y-12 sm:space-y-16">
          {PROJECTS.map((project, index) => {
            const reverseOrder = index % 2 === 1;

            return (
              <article
                key={project.id}
                id={`project-${project.id}`}
                className="project-editorial-card group relative overflow-hidden rounded-[2rem] border border-[var(--line)] bg-[var(--card-surface)] p-6 shadow-xl sm:p-9 lg:p-11"
              >
                <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
                  {/* Editorial Copy Column */}
                  <div
                    className={`flex flex-col lg:col-span-6 ${
                      reverseOrder ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="text-4xl font-extrabold tracking-tight text-[var(--ink)]/25">
                        {project.number}
                      </span>
                      <span className="rounded-full border border-[var(--line)] bg-[var(--surface)] px-3.5 py-1 font-mono text-[10px] font-medium tracking-[0.16em] text-[var(--ink)] uppercase">
                        {project.category}
                      </span>
                    </div>

                    <h3 className="mt-4 text-2xl leading-tight font-bold tracking-tight text-[var(--ink)] sm:text-3xl">
                      {project.title}
                    </h3>

                    <p className="mt-4 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
                      {project.description}
                    </p>

                    {/* Key Features */}
                    <div className="mt-6">
                      <p className="mb-3 font-mono text-[10px] tracking-[0.2em] text-[var(--muted)] uppercase">
                        Key Features
                      </p>

                      {project.featureBreakdown ? (
                        <ul className="space-y-2">
                          {project.featureBreakdown.map((item) => (
                            <li
                              key={item.label}
                              className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--line)] bg-[var(--bg)]/45 px-3.5 py-2.5 text-xs sm:text-sm"
                            >
                              <span className="flex items-center gap-2 text-[var(--ink)]">
                                <CheckCircle2
                                  className={`h-3.5 w-3.5 shrink-0 ${
                                    item.status === 'implemented'
                                      ? 'text-emerald-400'
                                      : 'text-amber-400'
                                  }`}
                                  aria-hidden="true"
                                />
                                <span>{item.label}</span>
                              </span>
                              <span
                                className={`rounded-full px-2.5 py-0.5 font-mono text-[9px] uppercase ${
                                  item.status === 'implemented'
                                    ? 'bg-emerald-500/15 text-emerald-400'
                                    : 'bg-amber-500/15 text-amber-400'
                                }`}
                              >
                                {item.status === 'implemented' ? 'Implemented UI' : 'Prototype'}
                              </span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                          {project.features.map((feat) => (
                            <li
                              key={feat}
                              className="flex items-start gap-2 text-xs leading-snug text-[var(--ink)]/85 sm:text-sm"
                            >
                              <CheckCircle2
                                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-blue)]"
                                aria-hidden="true"
                              />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    {/* Technology Stack Pills */}
                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-[var(--line)] bg-[var(--surface)] px-2.5 py-1 font-mono text-[11px] text-[var(--ink)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Buttons */}
                    <div className="mt-8 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        data-cursor="PREVIEW"
                        className="inline-flex items-center gap-2 rounded-full bg-[var(--btn-bg)] px-5 py-2.5 text-xs font-semibold tracking-wide text-[var(--btn-fg)] transition-transform hover:-translate-y-0.5 cursor-pointer"
                      >
                        <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Live Architecture &amp; Preview</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleRequestDemoOrCode(project.title)}
                        data-cursor="CODE"
                        className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-transparent px-5 py-2.5 text-xs font-medium text-[var(--ink)] transition-colors hover:border-[var(--ink)]/45 hover:bg-[var(--surface)] cursor-pointer"
                      >
                        <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Request GitHub / Demo</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  {/* Interactive Visual Preview Frame */}
                  <figure
                    className={`lg:col-span-6 ${reverseOrder ? 'lg:order-1' : 'lg:order-2'}`}
                  >
                    <div className="transform transition-transform duration-700 ease-out group-hover:-translate-y-1 group-hover:scale-[1.015]">
                      {renderMockup(project.id)}
                    </div>
                    <figcaption className="mt-3 px-1 font-mono text-[10px] text-[var(--muted)]">
                      {project.implementationNote}
                    </figcaption>
                  </figure>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Case Study & Architecture Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-[95] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          onClick={() => setSelectedProject(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-[var(--line)] bg-[var(--panel)] p-6 text-[var(--ink)] shadow-2xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[var(--line)] pb-5">
              <div>
                <div className="flex items-center gap-2 font-mono text-xs text-[var(--accent-blue)]">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>PROJECT {selectedProject.number} // ARCHITECTURE</span>
                </div>
                <h3 id="project-modal-title" className="mt-2 text-2xl font-bold text-[var(--ink)]">
                  {selectedProject.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project preview modal"
                className="rounded-full border border-[var(--line)] p-2 text-[var(--muted)] transition-colors hover:text-[var(--ink)] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 space-y-6">
              <div>{renderMockup(selectedProject.id)}</div>

              <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)]/50 p-5">
                <p className="mb-2 flex items-center gap-2 font-mono text-[11px] tracking-widest text-[var(--accent-blue)] uppercase">
                  <Layers className="h-3.5 w-3.5" />
                  System Flow
                </p>
                <p className="text-sm leading-relaxed text-[var(--ink)]/90">
                  {selectedProject.architectureSummary}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--line)] pt-5">
                <p className="text-xs text-[var(--muted)]">
                  Repository URLs and live walkthroughs are available on direct request below.
                </p>
                <button
                  type="button"
                  onClick={() => handleRequestDemoOrCode(selectedProject.title)}
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--btn-bg)] px-5 py-2.5 text-xs font-semibold text-[var(--btn-fg)] cursor-pointer"
                >
                  <span>Inquire About This Project</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
