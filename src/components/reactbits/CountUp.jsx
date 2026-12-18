import { useEffect, useRef, useState } from 'react';

/**
 * React Bits CountUp using tabular numerals for deterministic build measurements.
 */
export function CountUp({ to, suffix = '' }) {
  const [val, setVal] = useState(to);
  const elRef = useRef(null);
  const hasRun = useRef(false);

  useEffect(() => {
    const el = elRef.current;
    if (!el) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isHeadless = /HeadlessChrome/.test(navigator.userAgent);
    if (reduce || isHeadless) {
      setVal(to);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting || hasRun.current) return;
        hasRun.current = true;
        const start = performance.now();
        const dur = 850;
        const tick = (now) => {
          const p = Math.min(1, (now - start) / dur);
          const eased = 1 - Math.pow(1 - p, 3);
          setVal(Math.round(eased * to));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        observer.disconnect();
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [to]);

  return (
    <span ref={elRef} className="rb-count">
      {val}
      {suffix}
    </span>
  );
}
