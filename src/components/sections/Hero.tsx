'use client';

import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Download, Terminal } from 'lucide-react';
import { MagneticWrap } from '@/components/ui/MagneticButton';
import { PortfolioImage } from '@/components/ui/PortfolioImage';
import { SkillIcon } from '@/components/ui/SkillIcon';
import { useSiteLang } from '@/components/LanguageContext';
import { getLocalizedProfile, getUiStrings } from '@/data/translations';

interface HeroProps {
  onOpenTerminal: () => void;
}

function buildSeamlessSinePath(
  cyclesPerHalf: number,
  amplitude: number,
  centerY: number,
  phase = 0,
  step = 8
): string {
  const width = 2400;
  const halfWidth = 1200;
  const points: string[] = [];
  for (let x = 0; x <= width; x += step) {
    const theta = (x / halfWidth) * cyclesPerHalf * Math.PI * 2 + phase;
    const y = centerY + Math.sin(theta) * amplitude;
    points.push(`${x === 0 ? 'M' : 'L'}${x} ${y.toFixed(2)}`);
  }
  return points.join(' ');
}

const SINE_WAVE_ONE = buildSeamlessSinePath(3, 24, 44, 0);
const SINE_WAVE_TWO = buildSeamlessSinePath(4, 24, 44, 1.1);
const SINE_WAVE_THREE = buildSeamlessSinePath(5, 24, 44, 2.2);

function HeroWibClock({ city }: { city: string }) {
  const [timeStr, setTimeStr] = useState<string>('--:--:--');

  useEffect(() => {
    const formatWib = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Jakarta',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(new Date());
        setTimeStr(formatted);
      } catch {
        setTimeStr('WIB');
      }
    };
    formatWib();
    const id = window.setInterval(formatWib, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className="font-mono text-xs font-medium tracking-wider text-[var(--ink-2)]">
      {city} · {timeStr} WIB
    </span>
  );
}

export function Hero({ onOpenTerminal }: HeroProps) {
  const prefersReduced = useReducedMotion();
  const { lang } = useSiteLang();
  const t = getUiStrings(lang);
  const profile = getLocalizedProfile(lang);
  const [cursorShift, setCursorShift] = useState({ x: 0, y: 0, scaleY: 1 });

  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReduced) return;
    if (
      typeof window !== 'undefined' &&
      !window.matchMedia('(pointer: fine)').matches
    ) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setCursorShift({
      x: nx * 24,
      y: ny * 10,
      scaleY: 1 + ny * 0.22,
    });
  };

  const handleHeroMouseLeave = () => {
    setCursorShift({ x: 0, y: 0, scaleY: 1 });
  };

  return (
    <section
      id="hero"
      onMouseMove={handleHeroMouseMove}
      onMouseLeave={handleHeroMouseLeave}
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden bg-[var(--paper)] px-5 pt-28 pb-16 sm:px-8 lg:px-12"
    >
      {/* Top-Right Luminous Blue Gradient + Soft Daylight Wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 92% 8%, rgba(56, 189, 248, 0.36) 0%, rgba(14, 165, 233, 0.16) 28%, transparent 58%), radial-gradient(circle at 14% 28%, rgba(186, 230, 253, 0.38), transparent 46%), radial-gradient(circle at 52% 94%, rgba(191, 219, 254, 0.26), transparent 55%)',
        }}
      />

      {/* Subtle 40px Architectural Grid */}
      <div
        aria-hidden="true"
        className="animate-rf-grid pointer-events-none absolute -inset-[40px] opacity-[0.34]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(51,65,85,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(51,65,85,0.05) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      {/* Editorial Split Grid */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1320px] grid-cols-1 items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        {/* LEFT COLUMN */}
        <div className="flex flex-col items-start text-left">
          {/* Status & Clock Capsules */}
          <div className="mb-7 flex flex-wrap items-center gap-2.5">
            <div className="glass-pill inline-flex max-w-full items-center gap-2 rounded-full px-4 py-1.5">
              <span
                aria-hidden="true"
                className="animate-pulse-sky h-2 w-2 shrink-0 rounded-full bg-[var(--cyan)]"
              />
              <span className="font-mono text-[12px] font-medium tracking-[0.12em] text-[var(--ink)] uppercase">
                {t.hero.badge}
              </span>
            </div>
            <div className="glass-pill inline-flex items-center rounded-full px-3.5 py-1.5">
              <HeroWibClock city={profile.locationClockLabel} />
            </div>
          </div>

          {/* Single H1: Upright Slate + Continuous Shimmer Italic Accent */}
          <h1 className="type-hero-name w-full max-w-full text-[var(--ink)]">
            <motion.span
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="slate-shimmer block"
            >
              Muhammad Ilman
            </motion.span>
            <motion.span
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="khakima-shimmer mt-1 inline-block pr-2 italic"
            >
              Khakima
            </motion.span>
          </h1>

          {/* Accent Dash + Role Label */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 flex items-center gap-3"
          >
            <span
              aria-hidden="true"
              className="h-[2px] w-7 rounded-full bg-[var(--blue-deep)]"
            />
            <span className="font-mono text-xs font-semibold tracking-[0.14em] text-[var(--blue-deep)] uppercase">
              {t.hero.role}
            </span>
          </motion.div>

          {/* Bio Copy */}
          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.36, ease: [0.16, 1, 0.3, 1] }}
            className="type-body mt-5 max-w-[540px] text-[var(--ink-2)]"
          >
            {profile.subHeadline}
          </motion.p>

          {/* Frosted Action Pills */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.44, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 flex w-full flex-wrap items-center gap-3"
          >
            <MagneticWrap>
              <button
                type="button"
                onClick={scrollToContact}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[var(--ink)] px-6 text-sm font-semibold text-white shadow-[var(--shadow)] transition-all duration-200 hover:bg-[var(--blue-deep)] active:scale-[0.98]"
              >
                <span>{t.hero.contactBtn}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </MagneticWrap>

            <MagneticWrap>
              <button
                type="button"
                onClick={scrollToProjects}
                className="glass-pill inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold text-[var(--ink)] transition-all duration-200 hover:border-[var(--blue-deep)]/40 hover:bg-white active:scale-[0.98]"
              >
                <span>{t.hero.portfolioBtn}</span>
                <ArrowUpRight className="h-4 w-4 text-[var(--blue-deep)]" aria-hidden="true" />
              </button>
            </MagneticWrap>

            <MagneticWrap>
              <a
                href={profile.cvUrl}
                download
                className="glass-pill inline-flex h-12 items-center justify-center gap-2 rounded-full px-5 font-mono text-xs font-semibold text-[var(--ink)] uppercase transition-all duration-200 hover:border-[var(--sky)] hover:bg-white active:scale-[0.98]"
              >
                <Download className="h-4 w-4 text-[var(--blue-deep)]" aria-hidden="true" />
                <span>CV</span>
              </a>
            </MagneticWrap>

            <MagneticWrap>
              <button
                type="button"
                onClick={onOpenTerminal}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-[#BAE6FD] bg-[#E0F2FE]/85 px-5 font-mono text-xs font-semibold text-[var(--blue-deep)] uppercase backdrop-blur-md transition-all duration-200 hover:border-[var(--sky)] hover:bg-[#BAE6FD]/75 active:scale-[0.98]"
              >
                <Terminal className="h-4 w-4" aria-hidden="true" />
                <span>{t.hero.terminalBtn}</span>
              </button>
            </MagneticWrap>
          </motion.div>

          {/* Bottom Hairline + 3 KPI Metrics */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.52, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 w-full max-w-[540px] border-t border-[var(--line)] pt-7"
          >
            <div className="grid grid-cols-3 gap-4 sm:gap-8">
              <div>
                <div className="font-display text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-4xl">
                  3.70
                </div>
                <div className="mt-1 font-mono text-xs font-medium tracking-wider text-[var(--ink-2)] uppercase">
                  {t.hero.kpiGpa}
                </div>
              </div>
              <div>
                <div className="font-display text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-4xl">
                  {t.hero.kpiInternVal}
                </div>
                <div className="mt-1 font-mono text-xs font-medium tracking-wider text-[var(--ink-2)] uppercase">
                  {t.hero.kpiIntern}
                </div>
              </div>
              <div>
                <div className="font-display text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-4xl">
                  10+
                </div>
                <div className="mt-1 font-mono text-xs font-medium tracking-wider text-[var(--ink-2)] uppercase">
                  {t.hero.kpiAwards}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* RIGHT COLUMN: Rounded-2xl Portrait + Wider Sine Wave Base + Tight Ambient Glow */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto w-full max-w-[440px] px-4 pt-3 sm:px-6"
        >
          {/* Tight Pulsing Ambient Glow (#38BDF8/45, blur-xl) */}
          <div
            aria-hidden="true"
            className="animate-pulse-sky pointer-events-none absolute -inset-1 rounded-3xl bg-[#38BDF8]/45 blur-xl"
          />

          <div className="relative flex flex-col items-center">
            {/* Portrait Frame (rounded-2xl, slightly narrower than sine base) */}
            <div className="relative z-10 w-full max-w-[330px] overflow-hidden rounded-t-2xl border border-b-0 border-[var(--line)] bg-gradient-to-b from-[#DCE8F6] via-[#E8F1FA] to-white shadow-[0_18px_45px_rgba(51,65,85,0.10)]">
              <div className="relative aspect-[4/4.35] w-full overflow-hidden">
                <PortfolioImage
                  src={profile.photoUrl}
                  alt={`Foto profil ${profile.fullName}`}
                  sizes="(max-width: 768px) 330px, 340px"
                  fallbackLabel="/profile.jpg"
                  monogram="MIK"
                  darkSurface={false}
                  priority
                  className="grayscale-[15%] transition-all duration-500 hover:scale-[1.02] hover:grayscale-0"
                />

                <div className="glass-pill absolute bottom-3 right-3 z-10 flex items-center gap-2 rounded-full px-3 py-1 whitespace-nowrap">
                  <span
                    aria-hidden="true"
                    className="animate-pulse-sky h-2 w-2 rounded-full bg-[var(--cyan)]"
                  />
                  <span className="font-mono text-xs font-semibold tracking-wider text-[var(--blue-deep)] uppercase">
                    {t.hero.archStatus}
                  </span>
                </div>
              </div>
            </div>

            {/* Directly Connected Wider Sine Wave Base (Zero Gap, Layered Silhouette) */}
            <div
              aria-hidden="true"
              className="relative z-10 h-20 w-full max-w-[390px] overflow-hidden rounded-2xl border border-[var(--line)] bg-white/90 px-1 shadow-[0_20px_50px_rgba(51,65,85,0.10)] backdrop-blur-md"
            >
              <div
                className="relative h-full w-full overflow-hidden transition-transform duration-300 ease-out"
                style={{
                  transform: prefersReduced
                    ? undefined
                    : `translate3d(${cursorShift.x}px, ${cursorShift.y}px, 0) scaleY(${cursorShift.scaleY})`,
                }}
              >
                <div className="absolute inset-x-0 top-1/2 border-t border-dashed border-[var(--blue-deep)]/15" />

                <svg
                  viewBox="0 0 2400 88"
                  preserveAspectRatio="none"
                  className="animate-sine-slow absolute inset-y-0 left-0 h-full w-[200%] will-change-transform"
                >
                  <path
                    d={SINE_WAVE_ONE}
                    fill="none"
                    stroke="var(--blue-deep)"
                    strokeOpacity="0.45"
                    strokeWidth="2"
                  />
                </svg>

                <svg
                  viewBox="0 0 2400 88"
                  preserveAspectRatio="none"
                  className="animate-sine-fast absolute inset-y-0 left-0 h-full w-[200%] will-change-transform"
                >
                  <path
                    d={SINE_WAVE_TWO}
                    fill="none"
                    stroke="var(--sky)"
                    strokeOpacity="0.72"
                    strokeWidth="1.9"
                  />
                </svg>

                <svg
                  viewBox="0 0 2400 88"
                  preserveAspectRatio="none"
                  className="animate-sine-reverse absolute inset-y-0 left-0 h-full w-[200%] will-change-transform"
                >
                  <path
                    d={SINE_WAVE_THREE}
                    fill="none"
                    stroke="var(--indigo)"
                    strokeOpacity="0.45"
                    strokeWidth="1.5"
                    strokeDasharray="6 6"
                  />
                </svg>
              </div>
            </div>
          </div>

          {/* Floating Telemetry Card 1 (Real SVG Icon) */}
          <div className="animate-rf-float glass-pill absolute left-0 top-14 z-20 flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5 sm:-left-1">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#E0F2FE] text-[var(--blue-deep)]">
              <SkillIcon name="Radio" className="h-4 w-4" />
            </span>
            <div>
              <div className="font-mono text-[12px] font-medium text-[var(--ink-2)] uppercase">
                {t.hero.floatFocusLabel}
              </div>
              <div className="text-xs font-bold text-[var(--ink)]">
                {t.hero.floatFocusVal}
              </div>
            </div>
          </div>

          {/* Floating Telemetry Card 2 (Real SVG Icon) */}
          <div
            className="animate-rf-float glass-pill absolute right-0 top-[44%] z-20 flex -translate-y-1/2 items-center gap-2.5 rounded-2xl px-3.5 py-2.5 sm:-right-1"
            style={{ animationDelay: '0.9s' }}
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#E0F2FE] text-[var(--blue-deep)]">
              <SkillIcon name="Code2" className="h-4 w-4" />
            </span>
            <div>
              <div className="font-mono text-[12px] font-medium text-[var(--ink-2)] uppercase">
                {t.hero.floatAutoLabel}
              </div>
              <div className="text-xs font-bold text-[var(--ink)]">
                {t.hero.floatAutoVal}
              </div>
            </div>
          </div>

          {/* Floating Telemetry Card 3 (Real SVG Icon) */}
          <div
            className="animate-rf-float glass-pill absolute bottom-24 left-0 z-20 flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5 sm:left-1"
            style={{ animationDelay: '1.6s' }}
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#E0F2FE] text-[var(--blue-deep)]">
              <SkillIcon name="Network" className="h-4 w-4" />
            </span>
            <div>
              <div className="font-mono text-[12px] font-medium text-[var(--ink-2)] uppercase">
                {t.hero.floatCredLabel}
              </div>
              <div className="text-xs font-bold text-[var(--ink)]">
                {t.hero.floatCredVal}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
