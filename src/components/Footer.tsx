import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUp, Mail, Phone } from 'lucide-react';
import { NAV_ITEMS, PERSONAL_INFO } from '../data/portfolioData';
import { LinkedInIcon } from './Icons';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setScrollPct(h > 0 ? Math.min(1, Math.max(0, window.scrollY / h)) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const showToTop = scrollPct > 0.12;
  const circumference = 2 * Math.PI * 18;
  const dashOffset = circumference * (1 - scrollPct);

  return (
    <>
      {/* Signature Rounded Dark Charcoal Architectural Footer (step_77_media_0.jpg) */}
      <footer className="relative z-20 overflow-hidden rounded-t-[26px] bg-[#161519] pt-16 pb-10 text-[#ebe7e2] sm:pt-24">
        <div className="mx-auto max-w-[88rem] px-5 sm:px-8 lg:px-10">
          {/* Top Availability + Giant Two-Tone CTA */}
          <div className="border-b border-white/10 pb-14">
            <p className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-[#ebe7e2]/75 uppercase">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <span>{PERSONAL_INFO.availability}</span>
            </p>

            <h2 className="mt-4 max-w-4xl text-4xl leading-[0.98] font-bold tracking-[-0.03em] sm:text-6xl lg:text-[4.5rem]">
              <span className="block text-[#ebe7e2]">{PERSONAL_INFO.name}</span>
              <span className="block text-[#7e7a86]">{PERSONAL_INFO.footerTagline}</span>
            </h2>

            <p className="mt-6 max-w-xl text-sm leading-relaxed text-[#a29ea9] sm:text-base">
              Open to AI/ML internships, full-stack web engineering collaborations, and impactful
              software projects.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#contact"
                className="group inline-flex items-center gap-3 rounded-full bg-[#ebe7e2] py-1.5 pr-1.5 pl-5 text-xs font-semibold text-[#161519] transition-transform hover:-translate-y-0.5 sm:text-sm"
              >
                <span>Let&apos;s Connect</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#161519] text-[#ebe7e2]">
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </a>

              <a
                href="#explore"
                className="inline-flex items-center rounded-full border border-white/20 px-5 py-3 text-xs font-medium text-[#ebe7e2] transition-colors hover:border-white/45 sm:text-sm"
              >
                Explore 3D Doors
              </a>
            </div>
          </div>

          {/* 3-Column Editorial Footer Grid */}
          <div className="grid grid-cols-1 gap-8 py-12 sm:grid-cols-3">
            <div>
              <h3 className="font-mono text-[11px] tracking-[0.2em] text-[#7e7a86] uppercase">
                Connect
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="inline-flex items-center gap-2 text-[#ebe7e2]/85 hover:text-white"
                  >
                    <Mail className="h-3.5 w-3.5 text-blue-400" />
                    <span>{PERSONAL_INFO.email}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={PERSONAL_INFO.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[#ebe7e2]/85 hover:text-white"
                  >
                    <LinkedInIcon className="h-3.5 w-3.5 text-blue-400" />
                    <span>LinkedIn Profile</span>
                  </a>
                </li>
                <li>
                  <a
                    href={PERSONAL_INFO.phoneHref}
                    className="inline-flex items-center gap-2 text-[#ebe7e2]/85 hover:text-white"
                  >
                    <Phone className="h-3.5 w-3.5 text-violet-400" />
                    <span>{PERSONAL_INFO.phone}</span>
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[11px] tracking-[0.2em] text-[#7e7a86] uppercase">
                Navigate
              </h3>
              <ul className="mt-4 grid grid-cols-2 gap-2 text-sm">
                {NAV_ITEMS.map((item) => (
                  <li key={item.id}>
                    <a href={item.href} className="text-[#ebe7e2]/80 hover:text-white">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[11px] tracking-[0.2em] text-[#7e7a86] uppercase">
                Status
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-[#ebe7e2]/80">
                <li>{PERSONAL_INFO.availability}</li>
                <li>B.Tech AIML (2024–2028)</li>
                <li>{PERSONAL_INFO.location}</li>
              </ul>
            </div>
          </div>

          {/* Copyright Bottom Strip */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#7e7a86]">
            <span>
              &copy; {CURRENT_YEAR} {PERSONAL_INFO.name}. Built with React, Three.js &amp; GSAP.
            </span>
            <a
              href="#home"
              className="inline-flex items-center gap-1.5 text-[#ebe7e2]/85 hover:text-white"
            >
              <span>Back to top</span>
              <span aria-hidden="true">↑</span>
            </a>
          </div>
        </div>
      </footer>

      {/* Floating Circular Scroll-Progress Back-to-Top Button (therishithakor.com signature!) */}
      {showToTop && (
        <a
          href="#home"
          aria-label="Back to top"
          className="fixed right-5 bottom-5 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-[var(--btn-bg)] text-[var(--btn-fg)] shadow-xl transition-transform hover:scale-105"
        >
          <svg
            viewBox="0 0 40 40"
            className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
            aria-hidden="true"
          >
            <circle
              cx="20"
              cy="20"
              r="18"
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.18"
              strokeWidth="2"
            />
            <circle
              cx="20"
              cy="20"
              r="18"
              fill="none"
              stroke="#60a5fa"
              strokeWidth="2"
              strokeDasharray={circumference}
              strokeDashoffset={dashOffset}
              strokeLinecap="round"
            />
          </svg>
          <ArrowUp className="relative z-10 h-4 w-4" aria-hidden="true" />
        </a>
      )}
    </>
  );
}
