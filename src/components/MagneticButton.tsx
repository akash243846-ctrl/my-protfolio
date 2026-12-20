import type { ReactNode } from 'react';
import { useRef, useState } from 'react';

interface MagneticButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  variant?: 'primary' | 'secondary' | 'ghost';
  type?: 'button' | 'submit' | 'reset';
  target?: string;
  rel?: string;
  ariaLabel?: string;
  cursorText?: string;
  disabled?: boolean;
}

export function MagneticButton({
  children,
  href,
  onClick,
  className = '',
  variant = 'primary',
  type = 'button',
  target,
  rel,
  ariaLabel,
  cursorText,
  disabled = false,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (disabled) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    setOffset({ x: dx * 0.22, y: dy * 0.22 });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  const baseStyles =
    'group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full px-6 py-3.5 text-sm font-medium tracking-wide transition-all duration-300 focus-visible:outline-2 focus-visible:outline-blue-400';

  const variantStyles = {
    primary:
      'bg-[#f4f3ef] text-[#08090d] hover:bg-white shadow-[0_0_30px_rgba(96,165,250,0.2)] hover:shadow-[0_0_36px_rgba(96,165,250,0.35)]',
    secondary:
      'border border-white/15 bg-white/[0.04] text-[#f4f3ef] hover:border-blue-400/50 hover:bg-white/[0.08] backdrop-blur-md',
    ghost:
      'border border-white/10 bg-transparent text-[#98a0b3] hover:text-[#f4f3ef] hover:border-white/25',
  }[variant];

  const innerContent = (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-blue-400/15 to-transparent transition-transform duration-700 group-hover:translate-x-full"
      />
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </>
  );

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        transition: offset.x === 0 && offset.y === 0 ? 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)' : 'transform 0.08s linear',
      }}
      className="inline-block"
    >
      {href ? (
        <a
          href={href}
          target={target}
          rel={rel}
          aria-label={ariaLabel}
          data-cursor={cursorText}
          onClick={onClick}
          className={`${baseStyles} ${variantStyles} ${className}`}
        >
          {innerContent}
        </a>
      ) : (
        <button
          type={type}
          onClick={onClick}
          aria-label={ariaLabel}
          data-cursor={cursorText}
          disabled={disabled}
          className={`${baseStyles} ${variantStyles} ${disabled ? 'cursor-not-allowed opacity-60' : 'cursor-pointer'} ${className}`}
        >
          {innerContent}
        </button>
      )}
    </div>
  );
}
