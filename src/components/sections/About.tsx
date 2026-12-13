'use client';

import { ArrowDownRight, GraduationCap, MapPin, ShieldCheck } from 'lucide-react';
import { PortfolioImage } from '@/components/ui/PortfolioImage';
import { Reveal } from '@/components/ui/Reveal';
import { useSiteLang } from '@/components/LanguageContext';
import {
  getLocalizedCollections,
  getLocalizedProfile,
  getUiStrings,
} from '@/data/translations';

export function About() {
  const { lang } = useSiteLang();
  const t = getUiStrings(lang);
  const profile = getLocalizedProfile(lang);
  const { educationItems } = getLocalizedCollections(lang);
  const polines = educationItems[0];

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
  };

  return (
    <section
      id="about"
      className="bg-[var(--paper)] px-5 py-20 text-[var(--ink)] sm:px-8 lg:px-12 lg:py-[120px]"
    >
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 gap-12 lg:grid-cols-[420px_1fr] lg:gap-[80px]">
        {/* Left Sticky Column */}
        <aside className="lg:sticky lg:top-[112px] lg:self-start">
          <Reveal className="space-y-4">
            {/* 4:5 Portrait Frame with Soft Glass & Blue Offset Frame */}
            <div className="relative mx-auto max-w-[360px] lg:max-w-none">
              <div
                aria-hidden="true"
                className="absolute inset-0 translate-x-3 translate-y-3 rounded-2xl border-2 border-[#7DD3FC]"
              />
              <div className="group relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)] shadow-[var(--shadow)]">
                <PortfolioImage
                  src="/profile-about.jpg"
                  alt={`Foto profil ${profile.fullName}`}
                  sizes="(max-width: 1024px) 360px, 420px"
                  fallbackLabel="/profile-about.jpg"
                  monogram="MIK"
                  darkSurface={false}
                  className="grayscale-[30%] transition-all duration-500 group-hover:scale-[1.02] group-hover:grayscale-0"
                />

                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3 top-3 h-4 w-4 rounded-tl-md border-l-2 border-t-2 border-[var(--sky)]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3 top-3 h-4 w-4 rounded-tr-md border-r-2 border-t-2 border-[var(--sky)]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-3 left-3 h-4 w-4 rounded-bl-md border-b-2 border-l-2 border-[var(--sky)]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-3 right-3 h-4 w-4 rounded-br-md border-b-2 border-r-2 border-[var(--sky)]"
                />
              </div>
            </div>

            {/* Status & Location (2 columns) */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="glass-pill rounded-2xl p-3.5">
                <div className="font-mono text-xs font-semibold tracking-wider text-[var(--ink-2)] uppercase">
                  {t.about.statusTitle}
                </div>
                <div className="mt-1.5 flex items-center gap-2 text-sm font-semibold text-[var(--ink)]">
                  <span
                    aria-hidden="true"
                    className="animate-pulse-sky h-2 w-2 rounded-full bg-[var(--cyan)]"
                  />
                  <span>{t.about.statusValue}</span>
                </div>
              </div>

              <div className="glass-pill rounded-2xl p-3.5">
                <div className="font-mono text-xs font-semibold tracking-wider text-[var(--ink-2)] uppercase">
                  {t.about.locationTitle}
                </div>
                <div className="mt-1.5 flex items-center gap-1.5 text-sm font-semibold text-[var(--ink)]">
                  <MapPin className="h-4 w-4 shrink-0 text-[var(--blue-deep)]" aria-hidden="true" />
                  <span>Kendal / Semarang</span>
                </div>
              </div>
            </div>

            {/* 3 Mini Boxes: RF / NET / IoT */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { code: 'RF', label: t.about.rfLabel },
                { code: 'NET', label: t.about.netLabel },
                { code: 'IoT', label: t.about.iotLabel },
              ].map((item) => (
                <div
                  key={item.code}
                  className="glass-pill rounded-2xl p-3 text-center transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--sky)]"
                >
                  <div className="font-mono text-sm font-bold text-[var(--blue-deep)]">
                    {item.code}
                  </div>
                  <div className="mt-0.5 text-xs font-medium text-[var(--ink-2)]">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Credential Badge */}
            <div className="flex items-center justify-center gap-2 rounded-full border border-[#BAE6FD] bg-[#E0F2FE]/80 px-4 py-2.5 font-mono text-xs font-semibold text-[var(--blue-deep)] backdrop-blur-md">
              <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{profile.aboutBadge}</span>
            </div>

            {/* Education Card with GPA & Real Logo */}
            <div className="glass-pill rounded-2xl p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--panel)]">
                    {polines.logoSrc ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={polines.logoSrc}
                        alt={polines.institution}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <GraduationCap className="h-4 w-4 text-[var(--blue-deep)]" aria-hidden="true" />
                    )}
                  </div>
                  <div>
                    <div className="text-sm font-bold text-[var(--ink)]">
                      {polines.institution}
                    </div>
                    <div className="text-xs text-[var(--ink-2)]">
                      {polines.program}
                    </div>
                  </div>
                </div>
                <span className="shrink-0 rounded-full bg-[var(--night)] px-3 py-1 font-mono text-xs font-semibold text-[#BAE6FD]">
                  {polines.scoreLabel} {polines.scoreValue}
                </span>
              </div>
              <div className="mt-2 font-mono text-xs text-[var(--ink-2)]">
                {polines.period} · {polines.location}
              </div>
            </div>
          </Reveal>
        </aside>

        {/* Right Narrative & Metrics Column */}
        <div className="flex flex-col justify-between space-y-8 lg:py-1">
          <Reveal>
            <div className="type-label-mono text-[var(--blue-deep)]">
              {t.about.label}
            </div>
            <h2 className="type-section-title mt-3 text-[var(--ink)]">
              {t.about.titlePart1}{' '}
              <span className="italic text-[var(--blue-deep)]">
                {t.about.titlePart2}
              </span>
            </h2>
            <p className="type-lead mt-5 max-w-[580px] text-[var(--ink)]">
              {profile.aboutSubheadline}
            </p>
          </Reveal>

          <Reveal delay={0.06} className="space-y-5">
            <p className="type-body max-w-[580px] text-[var(--ink-2)]">
              {profile.aboutParagraphs[0]}
            </p>
            <p className="type-body max-w-[580px] text-[var(--ink-2)]">
              {profile.aboutParagraphs[1]}
            </p>
          </Reveal>

          <hr className="border-[var(--line)]" />

          <Reveal delay={0.1}>
            <div className="mb-3 font-mono text-xs font-semibold tracking-wider text-[var(--ink-2)] uppercase">
              {t.about.domainsTitle}
            </div>
            <div className="flex flex-wrap gap-2">
              {profile.aboutChips.map((chip) => (
                <span
                  key={chip}
                  className="glass-pill rounded-full px-3.5 py-1.5 font-mono text-xs font-medium text-[var(--ink)] transition-colors duration-200 hover:border-[var(--sky)]"
                >
                  {chip}
                </span>
              ))}
            </div>
          </Reveal>

          {/* 4 Interactive Smooth-Scroll Metrics (2x2 Grid) */}
          <Reveal delay={0.14}>
            <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-2">
              {profile.metrics.map((metric) => (
                <button
                  key={metric.label}
                  type="button"
                  onClick={() => scrollToSection(metric.targetSection)}
                  className="glass-pill group flex flex-col justify-between rounded-2xl p-5 text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--sky)] active:scale-[0.98]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="font-mono text-2xl font-bold tracking-tight text-[var(--blue-deep)] sm:text-3xl">
                      {metric.value}
                    </span>
                    <ArrowDownRight
                      className="h-4 w-4 shrink-0 text-[var(--ink-2)] transition-transform duration-300 group-hover:rotate-45 group-hover:text-[var(--blue-deep)]"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="mt-3">
                    <div className="text-sm font-bold text-[var(--ink)]">
                      {metric.label}
                    </div>
                    <div className="mt-0.5 text-xs text-[var(--ink-2)]">
                      {metric.detail}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
