'use client';

import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export function Preloader() {
  const prefersReduced = useReducedMotion();
  const [phase, setPhase] = useState<'boot' | 'exit' | 'done'>('boot');
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (phase !== 'boot') return;
    let frame = 0;
    const start = performance.now();
    const duration = 1100;
    const tick = (now: number) => {
      const pct = Math.min(100, Math.round(((now - start) / duration) * 100));
      setProgress(pct);
      if (pct < 100) {
        frame = window.requestAnimationFrame(tick);
      }
    };
    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, [phase]);

  useEffect(() => {
    try {
      if (
        sessionStorage.getItem('mik_preloader_seen') === '1' ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ) {
        const immediate = window.setTimeout(() => setPhase('done'), 0);
        return () => window.clearTimeout(immediate);
      }
    } catch {
      // Ignore storage failures
    }

    const skip = () => {
      try {
        sessionStorage.setItem('mik_preloader_seen', '1');
      } catch {
        // Ignore storage failures
      }
      setPhase((prev) => (prev === 'boot' ? 'exit' : prev));
    };

    const bootTimer = window.setTimeout(skip, 1100);
    const onKeyDown = () => skip();
    window.addEventListener('keydown', onKeyDown, { once: true });

    return () => {
      window.clearTimeout(bootTimer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  useEffect(() => {
    if (phase !== 'exit') return;
    try {
      sessionStorage.setItem('mik_preloader_seen', '1');
    } catch {
      // Ignore storage failures
    }
    const doneTimer = window.setTimeout(() => setPhase('done'), 650);
    return () => window.clearTimeout(doneTimer);
  }, [phase]);

  if (prefersReduced || phase === 'done') return null;

  const handleSkip = () => {
    try {
      sessionStorage.setItem('mik_preloader_seen', '1');
    } catch {
      // Ignore storage failures
    }
    setPhase((prev) => (prev === 'boot' ? 'exit' : prev));
  };

  return (
    <motion.div
      id="rf-preloader"
      role="dialog"
      aria-label="Inisialisasi portofolio"
      onClick={handleSkip}
      initial={{ y: 0 }}
      animate={phase === 'exit' ? { y: '-100%' } : { y: 0 }}
      transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-[100] flex cursor-pointer flex-col justify-between overflow-hidden bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#0B1120] px-6 py-8 text-[var(--on-dark)] sm:px-12 sm:py-12"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(56,189,248,0.16),transparent_60%)]"
      />

      <div className="relative z-10 flex items-center justify-between font-mono text-xs tracking-widest text-[var(--on-dark-2)] uppercase">
        <span>MIK // RF PORTFOLIO</span>
        <span>CLICK OR PRESS ANY KEY</span>
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center text-center">
        <div className="type-hero-name w-full text-[#F8FAFC]">
          <span className="block">
            Muhammad{' '}
            <span className="text-[#38BDF8]">Ilman</span>
          </span>
          <span className="mt-1 block italic text-[#E2E8F0]">Khakima</span>
        </div>

        <div className="mt-10 w-full max-w-md space-y-3">
          <div className="flex items-center justify-between font-mono text-xs tracking-widest text-[var(--on-dark-2)]">
            <span>0%</span>
            <span className="font-bold text-[#38BDF8]">{progress}%</span>
            <span>100%</span>
          </div>

          <div className="h-3.5 w-full overflow-hidden rounded-[4px] border border-white/20 bg-[#0B1120]/80 p-0.5 shadow-[0_0_24px_rgba(56,189,248,0.15)]">
            <div
              style={{ width: `${progress}%` }}
              className="h-full rounded-[2px] bg-gradient-to-r from-[#0369A1] via-[#38BDF8] to-[#7DD3FC] transition-[width] duration-75"
            />
          </div>

          <p className="font-mono text-xs font-semibold tracking-[0.22em] text-[#94A3B8] uppercase">
            LOADING SYSTEM...
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between font-mono text-xs text-[var(--on-dark-2)]">
        <span>2.44 GHz FM CARRIER</span>
        <span className="text-[var(--sky)]">SIGNAL LOCKED</span>
      </div>
    </motion.div>
  );
}
