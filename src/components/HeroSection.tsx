import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowRight, Sparkles } from 'lucide-react';
import akashCutout from '../assets/akash-cutout.png';
import { PERSONAL_INFO } from '../data/portfolioData';
import { LinkedInIcon } from './Icons';

const HeroBackdropCanvas = lazy(() =>
  import('./three/HeroBackdropCanvas').then((m) => ({ default: m.HeroBackdropCanvas }))
);

interface HeroSectionProps {
  ready: boolean;
  onOpenAbilityCard: () => void;
}

const FLIP_ROLES = [
  'AI-Based Web Developer',
  'AI / ML Enthusiast',
  'Computer Vision Builder',
  'Generative AI Explorer',
  'Problem Solver',
];

export function HeroSection({ ready, onOpenAbilityCard }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const leafRef = useRef<HTMLDivElement>(null);

  const [roleIndex, setRoleIndex] = useState(0);
  const [nextRoleIndex, setNextRoleIndex] = useState(1);
  const [flipping, setFlipping] = useState(false);

  // Staggered Hero line-mask & stage entrance once preloader lifts
  useEffect(() => {
    if (!ready) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-line-inner',
        { yPercent: 105, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.11,
          ease: 'power3.out',
          clearProps: 'transform',
        }
      );

      gsap.fromTo(
        '.hero-reveal-item',
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.08,
          delay: 0.16,
          ease: 'power3.out',
          clearProps: 'transform',
        }
      );

      gsap.fromTo(
        stageRef.current,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.1,
          delay: 0.12,
          ease: 'power3.out',
          clearProps: 'transform',
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [ready]);

  // Mechanical 3D rotating-leaf desk flip calendar (matches therishithakor.com #cal)
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const triggerFlip = () => {
      if (flipping || document.hidden) return;
      const next = (roleIndex + 1) % FLIP_ROLES.length;
      setNextRoleIndex(next);
      setFlipping(true);

      const leaf = leafRef.current;
      if (leaf) {
        const anim = leaf.animate(
          [
            { transform: 'translateZ(2px) rotateX(0deg)' },
            { transform: 'translateZ(4px) rotateX(-180deg)' },
          ],
          { duration: 900, easing: 'cubic-bezier(.5, .05, .2, 1)', fill: 'forwards' }
        );
        anim.onfinish = () => {
          setRoleIndex(next);
          setFlipping(false);
          anim.cancel();
        };
      } else {
        setTimeout(() => {
          setRoleIndex(next);
          setFlipping(false);
        }, 450);
      }
    };

    const id = setInterval(triggerFlip, 2600);
    return () => clearInterval(id);
  }, [roleIndex, flipping]);

  const handleManualFlip = () => {
    if (flipping) return;
    const next = (roleIndex + 1) % FLIP_ROLES.length;
    setNextRoleIndex(next);
    setFlipping(true);
    const leaf = leafRef.current;
    if (leaf) {
      const anim = leaf.animate(
        [
          { transform: 'translateZ(2px) rotateX(0deg)' },
          { transform: 'translateZ(4px) rotateX(-180deg)' },
        ],
        { duration: 700, easing: 'cubic-bezier(.4, .05, .2, 1)', fill: 'forwards' }
      );
      anim.onfinish = () => {
        setRoleIndex(next);
        setFlipping(false);
        anim.cancel();
      };
    } else {
      setRoleIndex(next);
      setFlipping(false);
    }
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      aria-label="Introduction"
      style={{ background: 'var(--hero-grad)' }}
      className="relative z-20 flex min-h-[100svh] flex-col justify-between overflow-hidden rounded-b-[26px] pt-16 shadow-[0_24px_48px_-18px_rgba(0,0,0,0.45)] sm:pt-24"
    >
      {/* Subtle Drifting Particle Field */}
      <Suspense fallback={null}>
        <HeroBackdropCanvas />
      </Suspense>

      {/* Main Content Grid (Hero Text Left + Borderless Cutout Portrait Anchored Flush Bottom) */}
      <div className="relative z-10 mx-auto flex w-full max-w-[88rem] flex-1 flex-col justify-end px-5 sm:px-8 lg:px-10">
        <div className="relative grid min-h-0 flex-1 grid-cols-1 items-end gap-3 sm:gap-6 lg:grid-cols-12">
          {/* LEFT COLUMN — Line-masked Display Headline + 3D Mechanical Flipbook + Pill CTAs */}
          <div className="relative z-20 my-auto flex flex-col items-start py-2 sm:py-4 lg:col-span-7">
            <p className="hero-reveal-item mb-2 inline-flex items-center gap-2 text-[10px] font-medium tracking-[0.14em] text-[var(--muted)] uppercase sm:mb-3 sm:text-[11px]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-blue)]" />
              <span>{PERSONAL_INFO.identityLine}</span>
            </p>

            <h1 className="text-[2rem] leading-[1.02] font-semibold tracking-[-0.025em] text-[var(--ink)] sm:text-5xl lg:text-[4.1rem]">
              <span className="block overflow-hidden pb-1">
                <span className="hero-line-inner block">{PERSONAL_INFO.heroHeading}</span>
              </span>
              <span className="block overflow-hidden pb-1 text-[var(--muted)]">
                <span className="hero-line-inner block">
                  Building Intelligent Digital Experiences.
                </span>
              </span>
            </h1>

            {/* Spiral-Bound 3D Rotating-Leaf Mechanical Flip Calendar */}
            <div className="hero-reveal-item mt-4 w-full max-w-[430px] perspective-1200 sm:mt-7">
              <button
                type="button"
                onClick={handleManualFlip}
                aria-label="Flip role card"
                data-cursor="FLIP"
                className="group relative w-full -rotate-1 cursor-pointer text-left transition-transform duration-300 hover:rotate-0"
              >
                {/* 13 Spiral Twin-Wire Rings */}
                <div aria-hidden="true" className="relative z-30 -mb-2.5 flex justify-between px-4">
                  {Array.from({ length: 13 }).map((_, idx) => (
                    <span
                      key={idx}
                      className="h-4 w-1.5 rounded-full border border-[#a8a098] bg-gradient-to-b from-[#f8f6f2] to-[#8f877f] shadow-sm"
                    />
                  ))}
                </div>

                {/* Base Card Deck */}
                <div className="relative rounded-2xl border border-black/15 bg-[#f4f1ec] text-[#1a1818] shadow-[0_14px_0_-4px_#100f12,0_22px_38px_rgba(0,0,0,0.34)] preserve-3d">
                  {/* Under Page (revealed while top leaf flips) */}
                  <div className="px-5 pt-6 pb-4">
                    <p className="text-xl font-bold tracking-tight text-[#1a1818] sm:text-2xl">
                      {FLIP_ROLES[flipping ? nextRoleIndex : roleIndex]}
                    </p>
                    <div className="mt-2 flex items-center justify-between font-mono text-[10px] tracking-widest text-[#7d756f]">
                      <span>CLICK TO FLIP</span>
                      <span className="tabular-nums">
                        0{(flipping ? nextRoleIndex : roleIndex) + 1} / 0{FLIP_ROLES.length}
                      </span>
                    </div>
                  </div>

                  {/* Top Rotating Flip Leaf */}
                  <div
                    ref={leafRef}
                    style={{ transformOrigin: '50% 0%' }}
                    className={`backface-hidden absolute inset-0 rounded-2xl border border-black/10 bg-[#f7f4ef] px-5 pt-6 pb-4 ${
                      flipping ? 'pointer-events-none' : ''
                    }`}
                  >
                    <p className="text-xl font-bold tracking-tight text-[#1a1818] sm:text-2xl">
                      {FLIP_ROLES[roleIndex]}
                    </p>
                    <div className="mt-2 flex items-center justify-between font-mono text-[10px] tracking-widest text-[#7d756f]">
                      <span>CLICK TO FLIP</span>
                      <span className="tabular-nums">
                        0{roleIndex + 1} / 0{FLIP_ROLES.length}
                      </span>
                    </div>
                  </div>
                </div>
              </button>
            </div>

            <p className="hero-reveal-item mt-4 max-w-xl text-xs leading-relaxed text-[var(--muted)] sm:mt-7 sm:text-base">
              {PERSONAL_INFO.heroSubtext}
            </p>

            {/* Dual Signature Pill CTAs */}
            <div className="hero-reveal-item mt-4 flex flex-wrap items-center gap-3 sm:mt-7 sm:gap-3.5">
              <a
                href="#explore"
                data-cursor="DOORS"
                className="group inline-flex items-center gap-3 rounded-full bg-[var(--btn-bg)] py-1.5 pr-1.5 pl-5 text-xs font-medium text-[var(--btn-fg)] shadow-lg transition-transform duration-300 hover:-translate-y-0.5 sm:text-sm"
              >
                <span>Explore My Work</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--btn-fg)] text-[var(--btn-bg)] transition-transform duration-300 group-hover:translate-x-0.5">
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </a>

              <a
                href="#contact"
                data-cursor="CHAT"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-transparent px-5 py-3 text-xs font-medium text-[var(--ink)] transition-all duration-300 hover:border-[var(--ink)]/45 hover:bg-[var(--surface)]/50 sm:text-sm"
              >
                <span>Let&apos;s Connect</span>
              </a>

              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Akash Singh LinkedIn"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--line)] text-[var(--muted)] transition-colors hover:border-[var(--ink)]/40 hover:text-[var(--ink)]"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* RIGHT COLUMN — Full-Color Cutout Portrait Elevated Slightly Upward in Fixed Position */}
          <div className="relative flex items-end justify-center self-end lg:col-span-5 lg:justify-end">
            {/* Soft Translucent Typographic Watermark Behind Portrait */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-0 bottom-[32%] z-0 hidden text-[7.5rem] leading-none font-bold tracking-tight text-[var(--ink)]/[0.045] select-none lg:block xl:text-[9.5rem]"
            >
              AKASH
            </span>

            {/* Fixed Upward-Positioned Full-Color Cutout Stage */}
            <figure
              ref={stageRef}
              onClick={(e) => {
                if ((e.target as HTMLElement).closest('button')) return;
                onOpenAbilityCard();
              }}
              data-cursor="3D CARD"
              className="group relative z-10 mb-5 flex h-[255px] w-full max-w-[300px] cursor-pointer items-end justify-center sm:mb-8 sm:h-[375px] sm:max-w-[420px] lg:mb-12 lg:h-[min(68vh,505px)] lg:max-w-[520px]"
            >
              {/* Subtle soft studio rim aura behind full-color portrait */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-10 top-8 bottom-6 rounded-full bg-gradient-to-tr from-blue-500/12 via-transparent to-violet-500/12 blur-2xl"
              />

              <img
                src={akashCutout}
                alt="Akash Singh — AI-Based Web Developer"
                width={840}
                height={1093}
                fetchPriority="high"
                decoding="async"
                style={{
                  maskImage: 'linear-gradient(to bottom, #000 84%, transparent 100%)',
                  WebkitMaskImage: 'linear-gradient(to bottom, #000 84%, transparent 100%)',
                }}
                className="relative z-10 block h-full w-full object-contain object-bottom select-none transition-transform duration-500 ease-out group-hover:scale-[1.02]"
              />

              {/* Floating "My ability card" Pill Trigger */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenAbilityCard();
                }}
                data-cursor="3D CARD"
                className="absolute bottom-[4%] left-[6%] z-20 inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#1a1818]/85 px-4 py-2.5 text-xs font-semibold tracking-wide text-[#f3eeec] shadow-[0_12px_28px_-10px_rgba(0,0,0,0.65)] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1a1818] cursor-pointer"
              >
                <Sparkles className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
                <span>My ability card</span>
              </button>
            </figure>
          </div>
        </div>

        {/* Bottom Hero Status Hairline Bar — Portrait sits flush right onto this line! */}
        <div className="relative z-20 border-t border-[var(--line)] py-4">
          <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-[10px] tracking-[0.16em] text-[var(--muted)] uppercase sm:text-[11px]">
            <span>{PERSONAL_INFO.availability}</span>
            <span className="hidden sm:inline">{PERSONAL_INFO.location}</span>
            <a
              href="#explore"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--ink)]"
            >
              <span>SCROLL TO EXPLORE</span>
              <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
