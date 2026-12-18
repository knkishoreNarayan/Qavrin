import { useEffect, useRef } from 'react';

/**
 * React Bits SplitText primitive powered by zero-dependency Web Animations API:
 * rises words cleanly once on load while honoring reduced-motion and automated captures.
 */
export function SplitText({ text, className = '' }) {
  const rootRef = useRef(null);
  const words = text.split(' ');

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isHeadless = /HeadlessChrome/.test(navigator.userAgent);
    if (reduce || isHeadless) return;

    const spans = el.querySelectorAll('.rb-split-word');
    const animations = [];

    spans.forEach((wordEl, idx) => {
      const anim = wordEl.animate(
        [
          { transform: 'translateY(105%)', opacity: 0 },
          { transform: 'translateY(0%)', opacity: 1 },
        ],
        {
          duration: 620,
          delay: idx * 45,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          fill: 'backwards',
        }
      );
      animations.push(anim);
    });

    return () => {
      animations.forEach((a) => a.cancel());
    };
  }, [text]);

  return (
    <span ref={rootRef} className={`rb-split ${className}`.trim()}>
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`} className="rb-split-mask">
          <span className="rb-split-word">
            {word}
            {idx < words.length - 1 ? '\u00A0' : ''}
          </span>
        </span>
      ))}
    </span>
  );
}
