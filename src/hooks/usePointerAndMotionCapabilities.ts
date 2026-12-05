import { useEffect, useState } from 'react';

export function usePointerAndMotionCapabilities() {
  const [isFinePointer, setIsFinePointer] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const pointerQuery = window.matchMedia('(pointer: fine)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const sync = () => {
      setIsFinePointer(pointerQuery.matches);
      setPrefersReducedMotion(motionQuery.matches);
    };

    sync();
    pointerQuery.addEventListener('change', sync);
    motionQuery.addEventListener('change', sync);

    return () => {
      pointerQuery.removeEventListener('change', sync);
      motionQuery.removeEventListener('change', sync);
    };
  }, []);

  return {
    isFinePointer,
    prefersReducedMotion,
    enableRichHover: isFinePointer && !prefersReducedMotion,
  };
}
