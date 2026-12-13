'use client';

import { useEffect, useState } from 'react';
import { useSiteLang } from '@/components/LanguageContext';
import { getUiStrings } from '@/data/translations';

const SECTION_ORDER = [
  'hero',
  'about',
  'projects',
  'experience',
  'awards',
  'skills',
  'expertise',
  'contact',
] as const;

const DARK_SECTION_IDS = new Set(['projects', 'skills']);

export function SectionRail() {
  const { lang } = useSiteLang();
  const t = getUiStrings(lang);
  const [activeId, setActiveId] = useState<string>('hero');
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [onDark, setOnDark] = useState(false);

  useEffect(() => {
    const updateActive = () => {
      const centerY = window.innerHeight * 0.45;
      let current = 'hero';
      for (const id of SECTION_ORDER) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= centerY && rect.bottom >= centerY) {
          current = id;
          break;
        }
      }
      setActiveId(current);
      setOnDark(DARK_SECTION_IDS.has(current));
    };

    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    window.addEventListener('resize', updateActive, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateActive);
      window.removeEventListener('resize', updateActive);
    };
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
  };

  return (
    <nav
      aria-label={lang === 'en' ? 'Section quick navigation' : 'Navigasi cepat bagian'}
      className="fixed right-4 top-1/2 z-[35] hidden -translate-y-1/2 flex-col items-end gap-3.5 xl:flex"
    >
      {SECTION_ORDER.map((id) => {
        const isActive = activeId === id;
        const showLabel = isActive || hoveredId === id;
        const label = t.nav.railLabels[id] ?? id;

        return (
          <button
            key={id}
            type="button"
            onClick={() => scrollToSection(id)}
            onMouseEnter={() => setHoveredId(id)}
            onMouseLeave={() => setHoveredId(null)}
            aria-label={label}
            aria-current={isActive ? 'location' : undefined}
            className="group flex items-center gap-3 py-0.5 focus:outline-none"
          >
            <span
              className={`rounded-full px-2 py-0.5 font-mono text-[12px] font-semibold tracking-[0.14em] uppercase transition-all duration-200 ${
                showLabel ? 'translate-x-0 opacity-100' : 'translate-x-2 opacity-0'
              } ${
                isActive
                  ? onDark
                    ? 'bg-[var(--night)]/85 text-[var(--sky)] backdrop-blur-md'
                    : 'bg-white/90 text-[var(--blue-deep)] shadow-xs backdrop-blur-md'
                  : onDark
                    ? 'bg-[var(--night)]/75 text-[var(--on-dark-2)] backdrop-blur-md'
                    : 'bg-white/85 text-[var(--ink-2)] backdrop-blur-md'
              }`}
            >
              {label}
            </span>

            <span
              className={`block h-[2px] rounded-full transition-all duration-200 ${
                isActive
                  ? onDark
                    ? 'w-8 bg-[var(--sky)]'
                    : 'w-8 bg-[var(--blue-deep)]'
                  : onDark
                    ? 'w-4 bg-[var(--on-dark-2)]/45 group-hover:w-6 group-hover:bg-[var(--on-dark)]'
                    : 'w-4 bg-[var(--ink-2)]/40 group-hover:w-6 group-hover:bg-[var(--ink)]'
              }`}
            />
          </button>
        );
      })}
    </nav>
  );
}
