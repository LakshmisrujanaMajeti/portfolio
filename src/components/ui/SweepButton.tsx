import { useRef, useState, type ReactNode } from 'react';
import { Magnetic } from './Magnetic';
import { usePointerAndMotionCapabilities } from '../../hooks/usePointerAndMotionCapabilities';

interface SweepButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  variant?: 'primary' | 'secondary';
  className?: string;
  cursorLabel?: string;
  download?: boolean | string;
  target?: string;
  rel?: string;
  type?: 'button' | 'submit';
  ariaLabel?: string;
}

/**
 * Interactive CTA button with magnetic attraction and a radial fill-sweep
 * originating from the exact cursor entry coordinates.
 */
export function SweepButton({
  children,
  href,
  onClick,
  variant = 'primary',
  className = '',
  cursorLabel = 'Open',
  download,
  target,
  rel,
  type = 'button',
  ariaLabel,
}: SweepButtonProps) {
  const { enableRichHover } = usePointerAndMotionCapabilities();
  const containerRef = useRef<HTMLElement>(null);
  const [coords, setCoords] = useState({ x: 50, y: 50 });
  const [hovered, setHovered] = useState(false);

  const updateOrigin = (e: React.MouseEvent<HTMLElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const baseClasses =
    variant === 'primary'
      ? 'bg-slate-900 text-white dark:bg-white dark:text-[#0A0A0F] border border-transparent shadow-lg shadow-violet-500/10'
      : 'glass-card text-[#0E0E14] dark:text-[#F4F4F8] border border-black/10 dark:border-white/15 hover:border-cyan-400/50';

  const sweepFillClasses =
    variant === 'primary'
      ? 'bg-accent-gradient'
      : 'bg-gradient-to-r from-violet-500/20 to-cyan-400/20';

  const content = (
    <>
      {enableRichHover ? (
        <span
          aria-hidden="true"
          style={{
            left: coords.x,
            top: coords.y,
            transform: hovered
              ? 'translate(-50%, -50%) scale(1)'
              : 'translate(-50%, -50%) scale(0)',
          }}
          className={`pointer-events-none absolute h-[260%] w-[260%] rounded-full transition-transform duration-300 ease-out ${sweepFillClasses}`}
        />
      ) : null}
      <span
        className={`relative z-10 inline-flex items-center gap-2 transition-colors duration-200 ${
          variant === 'primary' && hovered && enableRichHover ? 'text-white' : ''
        }`}
      >
        {children}
      </span>
    </>
  );

  const sharedClasses = `group relative inline-flex items-center justify-center overflow-hidden rounded-full px-6 py-3 text-sm font-medium transition-transform duration-200 active:scale-[0.98] ${baseClasses} ${className}`;

  const handlers = {
    onMouseEnter: (e: React.MouseEvent<HTMLElement>) => {
      updateOrigin(e);
      setHovered(true);
    },
    onMouseMove: (e: React.MouseEvent<HTMLElement>) => {
      if (!hovered) updateOrigin(e);
    },
    onMouseLeave: (e: React.MouseEvent<HTMLElement>) => {
      updateOrigin(e);
      setHovered(false);
    },
  };

  return (
    <Magnetic strength={0.22}>
      {href ? (
        <a
          ref={containerRef as React.RefObject<HTMLAnchorElement>}
          href={href}
          download={download}
          target={target}
          rel={rel}
          aria-label={ariaLabel}
          data-cursor={cursorLabel}
          onClick={onClick}
          className={sharedClasses}
          {...handlers}
        >
          {content}
        </a>
      ) : (
        <button
          ref={containerRef as React.RefObject<HTMLButtonElement>}
          type={type}
          aria-label={ariaLabel}
          data-cursor={cursorLabel}
          onClick={onClick}
          className={sharedClasses}
          {...handlers}
        >
          {content}
        </button>
      )}
    </Magnetic>
  );
}
