'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownToLine, Menu, X } from 'lucide-react';
import { MagneticWrap } from '@/components/ui/MagneticButton';
import { useSiteLang } from '@/components/LanguageContext';
import { getUiStrings } from '@/data/translations';

const DARK_SECTIONS = new Set(['marquee', 'projects', 'skills']);

export function Navbar() {
  const prefersReduced = useReducedMotion();
  const { lang, setLang } = useSiteLang();
  const t = getUiStrings(lang);

  const navItems = [
    { id: 'about', label: t.nav.about },
    { id: 'projects', label: t.nav.projects },
    { id: 'experience', label: t.nav.experience },
    { id: 'awards', label: t.nav.awards },
    { id: 'skills', label: t.nav.skills },
    { id: 'contact', label: t.nav.contact },
  ];

  const [activeId, setActiveId] = useState<string>('hero');
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [onDark, setOnDark] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const sectionIds = [
      'hero',
      'marquee',
      'about',
      'projects',
      'experience',
      'awards',
      'skills',
      'expertise',
      'contact',
    ];

    const checkSections = () => {
      const probeY = 52;
      let currentDark = false;
      let currentActive = 'hero';

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom >= probeY) {
          currentDark = DARK_SECTIONS.has(id);
          if (id === 'expertise') {
            currentActive = 'skills';
          } else {
            currentActive = id;
          }
          break;
        }
      }

      setOnDark(currentDark);
      setActiveId(currentActive);
    };

    checkSections();
    window.addEventListener('scroll', checkSections, { passive: true });
    window.addEventListener('resize', checkSections, { passive: true });
    return () => {
      window.removeEventListener('scroll', checkSections);
      window.removeEventListener('resize', checkSections);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        toggleBtnRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const scrollTo = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
    }
  };

  const pillTarget =
    hoveredId ?? (navItems.some((n) => n.id === activeId) ? activeId : null);

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-[40] px-5 pt-4 sm:px-8 lg:px-12">
        <nav
          aria-label={lang === 'en' ? 'Primary navigation' : 'Navigasi utama'}
          className="mx-auto flex max-w-[1320px] items-center justify-between gap-3"
        >
          {/* Center Frosted Glass Pill Menu (Desktop >=1024px) */}
          <div
            onMouseLeave={() => setHoveredId(null)}
            className={`pointer-events-auto hidden items-center gap-1 rounded-full p-1.5 transition-all duration-300 lg:flex ${
              onDark ? 'glass-pill-dark' : 'glass-pill'
            }`}
          >
            {navItems.map((item) => {
              const isHighlighted = pillTarget === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onMouseEnter={() => setHoveredId(item.id)}
                  onFocus={() => setHoveredId(item.id)}
                  onBlur={() => setHoveredId(null)}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(item.id);
                  }}
                  className={`relative z-0 rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors duration-200 ${
                    isHighlighted
                      ? onDark
                        ? 'text-[var(--night)]'
                        : 'text-white'
                      : onDark
                        ? 'text-[var(--on-dark-2)] hover:text-[var(--on-dark)]'
                        : 'text-[var(--ink-2)] hover:text-[var(--ink)]'
                  }`}
                >
                  {isHighlighted && (
                    <motion.span
                      layoutId="navbar-active-pill"
                      transition={
                        prefersReduced
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 400, damping: 30 }
                      }
                      className={`absolute inset-0 z-0 rounded-full ${
                        onDark ? 'bg-[var(--sky)]' : 'bg-[var(--ink)]'
                      }`}
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </div>

          {/* Right Language Switcher + CTA + Mobile Toggle */}
          <div className="pointer-events-auto flex items-center gap-2">
            {/* ID / EN Toggle Capsule */}
            <div
              role="group"
              aria-label="Language switch"
              className={`inline-flex h-11 items-center rounded-full p-1 ${
                onDark ? 'glass-pill-dark' : 'glass-pill'
              }`}
            >
              {(['id', 'en'] as const).map((code) => {
                const active = lang === code;
                return (
                  <button
                    key={code}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setLang(code)}
                    className={`rounded-full px-2.5 py-1 font-mono text-xs font-semibold uppercase transition-colors ${
                      active
                        ? onDark
                          ? 'bg-[var(--sky)] text-[var(--night)]'
                          : 'bg-[var(--ink)] text-white'
                        : onDark
                          ? 'text-[var(--on-dark-2)] hover:text-white'
                          : 'text-[var(--ink-2)] hover:text-[var(--ink)]'
                    }`}
                  >
                    {code}
                  </button>
                );
              })}
            </div>

            <MagneticWrap className="hidden sm:inline-block">
              <a
                href="/CV Muhammad Ilman Khakima.pdf"
                download
                className={`inline-flex h-11 items-center gap-2 rounded-full px-5 font-mono text-xs font-semibold tracking-wider uppercase backdrop-blur-md transition-all duration-300 active:scale-[0.98] ${
                  onDark
                    ? 'border border-[var(--sky)]/60 bg-[var(--sky)] text-[var(--night)] hover:bg-white'
                    : 'border border-[var(--ink)]/20 bg-[var(--ink)] text-white shadow-[var(--shadow)] hover:bg-[var(--blue-deep)]'
                }`}
              >
                <ArrowDownToLine className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Download CV</span>
              </a>
            </MagneticWrap>

            <button
              ref={toggleBtnRef}
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={lang === 'en' ? 'Open navigation menu' : 'Buka menu navigasi'}
              className={`inline-flex h-11 w-11 items-center justify-center rounded-full transition-colors duration-200 active:scale-[0.98] lg:hidden ${
                onDark
                  ? 'glass-pill-dark text-[var(--on-dark)]'
                  : 'glass-pill text-[var(--ink)]'
              }`}
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Fullscreen Numbered Menu */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Menu navigasi mobile"
          className="fixed inset-0 z-[75] flex flex-col justify-between bg-[var(--night)] px-6 py-6 text-[var(--on-dark)]"
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-sm font-bold tracking-[0.18em] text-[var(--sky)]">
              MIK — MENU
            </span>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                toggleBtnRef.current?.focus();
              }}
              aria-label={lang === 'en' ? 'Close navigation menu' : 'Tutup menu navigasi'}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--line-dark)] bg-[var(--card-dark)]/80 text-[var(--on-dark)] transition-colors hover:border-[var(--sky)] hover:text-[var(--sky)] active:scale-[0.98]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <ul className="my-auto space-y-3">
            {navItems.map((item, idx) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(item.id);
                  }}
                  className="group flex items-baseline gap-4 border-b border-[var(--line-dark)] py-3 transition-colors hover:border-[var(--sky)]"
                >
                  <span className="font-mono text-xs font-semibold text-[var(--sky)]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="font-display text-2xl font-semibold tracking-tight transition-transform duration-200 group-hover:translate-x-2 group-hover:text-[var(--sky)] sm:text-3xl">
                    {item.label}
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <a
              href="/CV Muhammad Ilman Khakima.pdf"
              download
              onClick={() => setMobileOpen(false)}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[var(--sky)] px-6 font-mono text-xs font-semibold tracking-wider text-[var(--night)] uppercase"
            >
              <ArrowDownToLine className="h-4 w-4" aria-hidden="true" />
              <span>Download CV</span>
            </a>
            <span className="font-mono text-xs text-[var(--on-dark-2)]">
              {lang === 'en' ? 'Press Esc to close' : 'Tekan Esc untuk menutup'}
            </span>
          </div>
        </div>
      )}
    </>
  );
}
