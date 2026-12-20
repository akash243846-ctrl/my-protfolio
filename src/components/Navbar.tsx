import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, PERSONAL_INFO } from '../data/portfolioData';

function formatLocalTime() {
  const now = new Date();
  const hours = now.getHours();
  const mins = String(now.getMinutes()).padStart(2, '0');
  const suffix = hours < 12 ? 'am' : 'pm';
  const h12 = hours % 12 || 12;
  const dateStr = now.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
  return { timeStr: `${h12}:${mins}${suffix}`, dateStr };
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [clock, setClock] = useState(() => formatLocalTime());

  useEffect(() => {
    const id = setInterval(() => setClock(formatLocalTime()), 30000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionToNavMap: Record<string, string> = {
      home: 'home',
      explore: 'explore',
      about: 'about',
      projects: 'projects',
      skills: 'explore',
      journey: 'journey',
      'ability-card': 'journey',
      contact: 'contact',
    };

    const elements = Object.keys(sectionToNavMap)
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          const mapped = sectionToNavMap[visible[0].target.id];
          if (mapped) setActiveId(mapped);
        }
      },
      { rootMargin: '-28% 0px -48% 0px', threshold: [0.1, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[65] transition-all duration-300 ${
        scrolled
          ? 'border-b border-[var(--line)] bg-[color-mix(in_srgb,var(--bg)_90%,transparent)] py-2.5 backdrop-blur-xl'
          : 'bg-transparent py-4 sm:py-5'
      }`}
    >
      {/* Keep right-edge padding (pr-16 sm:pr-24) so Pull Cord never overlaps time pill */}
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-[88rem] items-center justify-between gap-4 px-5 pr-16 sm:px-8 sm:pr-24 lg:px-10 lg:pr-28"
      >
        {/* Left Identity */}
        <a href="#home" className="group flex items-center gap-2.5 shrink-0">
          <span className="flex h-7 w-7 items-center justify-center rounded-md border border-[var(--line)] bg-[var(--surface)] font-bold text-[11px] tracking-wider text-[var(--ink)] transition-colors group-hover:border-blue-400">
            {PERSONAL_INFO.initials}
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-xs font-bold tracking-[0.12em] text-[var(--ink)] uppercase">
              AKASH SINGH
            </span>
            <span className="hidden text-[10px] text-[var(--muted)] sm:block">
              Personal Portfolio
            </span>
          </span>
        </a>

        {/* Center Nav Links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.id}>
                <a
                  href={item.href}
                  className={`relative px-3.5 py-1.5 text-[13px] transition-colors duration-200 ${
                    isActive
                      ? 'font-semibold text-[var(--ink)]'
                      : 'font-normal text-[var(--muted)] hover:text-[var(--ink)]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-3.5 -bottom-0.5 h-[1.5px] rounded-full bg-[var(--ink)]"
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right Status & Live Local Time Pill */}
        <div className="flex items-center gap-2.5">
          <div className="hidden items-center gap-2.5 rounded-full border border-[var(--line)] bg-[color-mix(in_srgb,var(--panel)_75%,transparent)] px-3.5 py-1.5 text-[11px] text-[var(--muted)] backdrop-blur-md xl:flex">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
            </span>
            <span className="text-[var(--ink)] font-medium">{PERSONAL_INFO.availability}</span>
            <span aria-hidden="true" className="opacity-40">•</span>
            <span>Local time</span>
            <strong className="font-semibold text-[var(--ink)] tabular-nums">
              {clock.timeStr}
            </strong>
          </div>

          <a
            href="#contact"
            className="hidden items-center gap-2 rounded-full border border-[var(--line)] bg-[color-mix(in_srgb,var(--panel)_75%,transparent)] px-3 py-1.5 text-[11px] font-medium text-[var(--ink)] sm:inline-flex xl:hidden"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            <span>{PERSONAL_INFO.availability}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--panel)] text-[var(--ink)] lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Full-Height Editorial Drawer */}
      {mobileOpen && (
        <div className="mx-4 mt-2 rounded-3xl border border-[var(--line)] bg-[var(--panel)] p-6 shadow-2xl lg:hidden">
          <div className="mb-5 flex items-center justify-between border-b border-[var(--line)] pb-4 text-xs text-[var(--muted)]">
            <span className="inline-flex items-center gap-2 text-[var(--ink)] font-medium">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              {PERSONAL_INFO.availability}
            </span>
            <span className="font-mono">{clock.timeStr}</span>
          </div>

          <ul className="space-y-1.5">
            {NAV_ITEMS.map((item, idx) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-base transition-colors ${
                      isActive
                        ? 'bg-[var(--surface)] font-semibold text-[var(--ink)]'
                        : 'text-[var(--muted)] hover:text-[var(--ink)]'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <small className="font-mono text-[11px] opacity-60">0{idx + 1}</small>
                      <span>{item.label}</span>
                    </span>
                    {isActive && <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </header>
  );
}
