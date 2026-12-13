'use client';

import { useEffect, useState } from 'react';

export function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [coords, setCoords] = useState({ x: -100, y: -100 });

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    const onMove = (e: MouseEvent) => {
      setCoords({ x: e.clientX, y: e.clientY });
      const target = e.target as HTMLElement | null;
      if (!target) {
        setVisible(true);
        setExpanded(false);
        return;
      }

      if (target.closest('input, textarea, select, [contenteditable="true"]')) {
        setVisible(false);
        setExpanded(false);
        return;
      }

      setVisible(true);
      const isInteractive = Boolean(
        target.closest('a, button, [role="button"], [data-cursor="expand"]')
      );
      setExpanded(isInteractive);
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[95] hidden md:block"
      style={{
        transform: `translate3d(${coords.x}px, ${coords.y}px, 0)`,
        transition: 'opacity 150ms ease-out',
      }}
    >
      {/* True negative-color lens matching site colors (dark <-> light) */}
      <div
        className="h-5 w-5 rounded-full border border-white/40 backdrop-invert transition-transform duration-200"
        style={{
          transform: `translate(-50%, -50%) scale(${expanded ? 3.2 : 1})`,
          transitionTimingFunction: 'var(--ease-out)',
        }}
      />
    </div>
  );
}
