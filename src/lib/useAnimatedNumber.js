import { useEffect, useRef, useState } from 'react';

const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function useAnimatedNumber(target, duration = 800) {
  const reduce = prefersReducedMotion();
  const [value, setValue] = useState(reduce ? target : 0);
  const valueRef = useRef(reduce ? target : 0);
  const rafRef = useRef(null);

  useEffect(() => {
    if (reduce) {
      valueRef.current = target;
      return;
    }

    const from = valueRef.current;
    if (from === target) return;

    let start = null;

    const tick = (now) => {
      if (start === null) start = now;
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeOutCubic(progress);
      const current = from + (target - from) * eased;

      valueRef.current = current;
      setValue(current);

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        valueRef.current = target;
        setValue(target);
      }
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [target, duration, reduce]);

  return reduce ? target : value;
}
