import { useRef, useState } from 'react';

/**
 * React Bits SpotlightCard wrapped as a semantic .card for aligned internal typography.
 */
export function SpotlightCard({
  children,
  className = '',
  spotlightColor = 'rgba(241, 90, 36, 0.14)',
}) {
  const ref = useRef(null);
  const [coords, setCoords] = useState({ x: 0, y: 0, active: false });

  const handleMove = (e) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  const handleLeave = () => {
    setCoords((prev) => ({ ...prev, active: false }));
  };

  return (
    <article
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`card m-nolift rb-spotlight ${className}`.trim()}
      style={{
        '--rb-spot-x': `${coords.x}px`,
        '--rb-spot-y': `${coords.y}px`,
        '--rb-spot-color': spotlightColor,
        '--rb-spot-opacity': coords.active ? '1' : '0',
      }}
    >
      <div className="rb-spotlight__glow" aria-hidden="true" />
      {children}
    </article>
  );
}
