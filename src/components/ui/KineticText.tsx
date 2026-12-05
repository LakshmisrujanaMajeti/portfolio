import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface WordRevealProps {
  text: string;
  className?: string;
  delay?: number;
}

/**
 * Per-word staggered reveal for display headings.
 * Respects `prefers-reduced-motion` automatically.
 */
export function WordReveal({ text, className = '', delay = 0 }: WordRevealProps) {
  const reduced = useReducedMotion();
  const words = text.split(' ');

  if (reduced) {
    return <span className={className}>{text}</span>;
  }

  return (
    <span className={`inline-flex flex-wrap gap-x-[0.26em] ${className}`}>
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`} className="inline-block overflow-hidden py-0.5">
          <motion.span
            className="inline-block"
            initial={{ y: '105%', opacity: 0 }}
            whileInView={{ y: '0%', opacity: 1 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{
              duration: 0.45,
              delay: delay + idx * 0.045,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

interface ScrambleSlideTextProps {
  text: string;
  className?: string;
  scramble?: boolean;
}

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789/#*';

/**
 * Dual-layer vertical slide-up with subtle character scramble on hover.
 * Zero layout shift: the original text reserves width while the animated layer sits cleanly.
 */
export function ScrambleSlideText({
  text,
  className = '',
  scramble = false,
}: ScrambleSlideTextProps) {
  const reduced = useReducedMotion();
  const [display, setDisplay] = useState(text);
  const frameRef = useRef<number | null>(null);

  useEffect(() => {
    setDisplay(text);
    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, [text]);

  const runScramble = () => {
    if (reduced || !scramble) return;
    let iteration = 0;
    const step = () => {
      setDisplay(
        text
          .split('')
          .map((char, index) => {
            if (char === ' ') return ' ';
            if (index < iteration) return text[index];
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
          .join('')
      );
      iteration += 0.55;
      if (iteration < text.length) {
        frameRef.current = requestAnimationFrame(step);
      } else {
        setDisplay(text);
      }
    };
    if (frameRef.current) cancelAnimationFrame(frameRef.current);
    frameRef.current = requestAnimationFrame(step);
  };

  if (reduced) {
    return <span className={className}>{text}</span>;
  }

  return (
    <span
      onMouseEnter={runScramble}
      className={`group/kinetic relative inline-block overflow-hidden align-bottom ${className}`}
    >
      <span className="inline-block transition-transform duration-300 ease-out group-hover/kinetic:-translate-y-full">
        {text}
      </span>
      <span
        aria-hidden="true"
        className="absolute inset-0 inline-block translate-y-full text-gradient transition-transform duration-300 ease-out group-hover/kinetic:translate-y-0"
      >
        {scramble ? display : text}
      </span>
    </span>
  );
}
