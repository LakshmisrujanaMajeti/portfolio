import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { usePointerAndMotionCapabilities } from '../../hooks/usePointerAndMotionCapabilities';

/**
 * Global custom cursor with precision center dot + spring-interpolated trailing ring.
 * Reads `data-cursor="<label>"` on hovered elements to morph into a contextual pill.
 * Automatically disabled on touch devices and under `prefers-reduced-motion`.
 */
export function CustomCursor() {
  const { enableRichHover } = usePointerAndMotionCapabilities();
  const [visible, setVisible] = useState(false);
  const [cursorLabel, setCursorLabel] = useState<string | null>(null);
  const [isInteractive, setIsInteractive] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 320, damping: 28, mass: 0.45 });
  const ringY = useSpring(mouseY, { stiffness: 320, damping: 28, mass: 0.45 });

  useEffect(() => {
    if (!enableRichHover) {
      document.body.classList.remove('has-custom-cursor');
      return;
    }

    document.body.classList.add('has-custom-cursor');

    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const cursorTarget = target.closest<HTMLElement>('[data-cursor]');
      const interactiveTarget = target.closest<HTMLElement>(
        'a, button, [role="button"], input, textarea, select'
      );

      setCursorLabel(cursorTarget?.dataset.cursor || null);
      setIsInteractive(Boolean(cursorTarget || interactiveTarget));
    };

    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);
    const handleDown = () => setIsPressed(true);
    const handleUp = () => setIsPressed(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);
    window.addEventListener('mousedown', handleDown);
    window.addEventListener('mouseup', handleUp);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
      window.removeEventListener('mousedown', handleDown);
      window.removeEventListener('mouseup', handleUp);
    };
  }, [enableRichHover, mouseX, mouseY, visible]);

  if (!enableRichHover) return null;

  const hasLabel = Boolean(cursorLabel);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[100] overflow-hidden"
    >
      {/* Precision center dot */}
      <motion.div
        style={{ x: mouseX, y: mouseY }}
        animate={{
          opacity: visible && !hasLabel ? 1 : 0,
          scale: isPressed ? 0.65 : 1,
        }}
        transition={{ duration: 0.15 }}
        className="fixed top-0 left-0 -ml-1 -mt-1 h-2 w-2 rounded-full bg-cyan-400 mix-blend-difference"
      />

      {/* Trailing spring ring / contextual label */}
      <motion.div
        style={{ x: ringX, y: ringY }}
        animate={{
          opacity: visible ? 1 : 0,
          width: hasLabel ? 78 : isInteractive ? 44 : 30,
          height: hasLabel ? 32 : isInteractive ? 44 : 30,
          marginLeft: hasLabel ? -39 : isInteractive ? -22 : -15,
          marginTop: hasLabel ? -16 : isInteractive ? -22 : -15,
          scale: isPressed ? 0.88 : 1,
        }}
        transition={{ type: 'spring', stiffness: 360, damping: 26 }}
        className={`fixed top-0 left-0 flex items-center justify-center rounded-full border backdrop-blur-sm transition-colors duration-200 ${
          hasLabel
            ? 'border-cyan-400/70 bg-gradient-to-r from-violet-600/90 to-cyan-500/90 text-[11px] font-medium tracking-wide text-white shadow-lg shadow-violet-500/25'
            : isInteractive
              ? 'border-cyan-400/70 bg-violet-500/10'
              : 'border-violet-400/40 dark:border-white/25'
        }`}
      >
        {hasLabel ? <span>{cursorLabel}</span> : null}
      </motion.div>
    </div>
  );
}
