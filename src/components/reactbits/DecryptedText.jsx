import { useEffect, useRef, useState } from 'react';

const GLYPHS = 'QAVRIN0123456789/+-';

/**
 * React Bits DecryptedText hover/focus micro-interaction for technical index tags.
 */
export function DecryptedText({ text, className = '' }) {
  const [display, setDisplay] = useState(text);
  const timerRef = useRef(null);

  useEffect(() => {
    setDisplay(text);
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, [text]);

  const scramble = () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (timerRef.current) window.clearInterval(timerRef.current);

    let iteration = 0;
    timerRef.current = window.setInterval(() => {
      setDisplay(
        text
          .split('')
          .map((char, idx) => {
            if (char === ' ') return ' ';
            if (idx < iteration) return text[idx];
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
          .join('')
      );
      iteration += 0.6;
      if (iteration >= text.length) {
        if (timerRef.current) window.clearInterval(timerRef.current);
        setDisplay(text);
      }
    }, 28);
  };

  return (
    <span
      className={className}
      aria-label={text}
      onMouseEnter={scramble}
      onFocus={scramble}
    >
      <span aria-hidden="true">{display}</span>
    </span>
  );
}
