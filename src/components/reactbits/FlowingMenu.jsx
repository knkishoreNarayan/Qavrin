import { useState } from 'react';

/**
 * React Bits FlowingMenu discipline selector paired with live studio visual switching.
 */
export function FlowingMenu({ items, activeId, onSelect }) {
  const [hoveredId, setHoveredId] = useState(null);

  return (
    <ul className="rb-flowing-menu" role="list">
      {items.map((item) => {
        const isCurrent = item.id === activeId;
        const isLit = hoveredId === item.id || isCurrent;
        return (
          <li key={item.id} className={`rb-flow-item ${isLit ? 'is-active' : ''}`}>
            <button
              type="button"
              className="rb-flow-trigger"
              aria-pressed={isCurrent}
              onMouseEnter={() => {
                setHoveredId(item.id);
                onSelect(item.id);
              }}
              onMouseLeave={() => setHoveredId(null)}
              onFocus={() => onSelect(item.id)}
              onClick={() => onSelect(item.id)}
            >
              <span className="rb-flow-main">
                <span className="rb-flow-title">{item.name}</span>
                <span className="rb-flow-summary">{item.summary}</span>
              </span>
              <span className="rb-flow-deliverables">{item.deliverables}</span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
