'use client';

import { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface MagneticWrapProps {
  children: React.ReactNode;
  className?: string;
}

export function MagneticWrap({ children, className = '' }: MagneticWrapProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced) return;
    if (typeof window !== 'undefined' && !window.matchMedia('(pointer: fine)').matches) {
      return;
    }
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const relY = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    const maxPull = 6;
    setOffset({
      x: Math.max(-maxPull, Math.min(maxPull, relX * maxPull)),
      y: Math.max(-maxPull, Math.min(maxPull, relY * maxPull)),
    });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: 'spring', stiffness: 150, damping: 15 }}
      className={className ? className : 'inline-block'}
    >
      {children}
    </motion.div>
  );
}
