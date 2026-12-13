'use client';

import { ArrowUpRight, Award, BadgeCheck } from 'lucide-react';
import type { PortfolioItem } from '@/types/portfolio';
import { Reveal } from '@/components/ui/Reveal';
import { useSiteLang } from '@/components/LanguageContext';
import { getLocalizedCollections, getUiStrings } from '@/data/translations';

interface AwardsCredentialsProps {
  onOpenItem: (item: PortfolioItem, triggerEl: HTMLElement | null) => void;
}

export function AwardsCredentials({ onOpenItem }: AwardsCredentialsProps) {
  const { lang } = useSiteLang();
  const t = getUiStrings(lang);
  const { awardItems, certificationItems } = getLocalizedCollections(lang);

  return (
    <section
      id="awards"
      className="border-t border-[var(--line)] bg-[var(--paper)] px-5 py-20 text-[var(--ink)] sm:px-8 lg:px-12 lg:py-[120px]"
    >
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 gap-12 lg:grid-cols-[400px_1fr] lg:gap-14">
        {/* Left Sticky Header: Stacked "Awards &" / "Certifications." */}
        <aside className="lg:sticky lg:top-[112px] lg:self-start">
          <Reveal>
            <div className="type-label-mono text-[var(--blue-deep)]">
              {t.awards.label}
            </div>
            <h2 className="type-side-title mt-3 text-[var(--ink)]">
              <span className="block">{t.awards.titleTop}</span>
              <span className="block italic text-[var(--blue-deep)]">
                {t.awards.titleBottom}
              </span>
            </h2>
            <p className="type-body mt-4 text-[var(--ink-2)]">
              {t.awards.desc}
            </p>

            <div className="mt-8 grid grid-cols-2 gap-3">
              <div className="glass-pill rounded-2xl p-4">
                <div className="font-mono text-xl font-bold text-[var(--blue-deep)]">
                  {awardItems.length}
                </div>
                <div className="mt-1 text-xs font-semibold text-[var(--ink)]">
                  {t.awards.statHonors}
                </div>
              </div>
              <div className="glass-pill rounded-2xl p-4">
                <div className="font-mono text-xl font-bold text-[var(--blue-deep)]">
                  3
                </div>
                <div className="mt-1 text-xs font-semibold text-[var(--ink)]">
                  {t.awards.statCerts}
                </div>
              </div>
            </div>
          </Reveal>
        </aside>

        {/* Right Numbered Cards Grid */}
        <div className="space-y-12">
          <div className="space-y-5">
            <div className="flex items-center gap-2.5 font-mono text-xs font-semibold tracking-[0.16em] text-[var(--blue-deep)] uppercase">
              <Award className="h-4 w-4" aria-hidden="true" />
              <span>{t.awards.honorsHeader}</span>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {awardItems.map((award, idx) => (
                <Reveal key={award.id} delay={idx * 0.04}>
                  <article className="glass-pill group flex h-full flex-col justify-between rounded-2xl p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--sky)]">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-bold text-[var(--blue-deep)]">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="rounded-full bg-[var(--panel)] px-3 py-0.5 font-mono text-xs font-semibold text-[var(--ink)]">
                          {award.year || award.period}
                        </span>
                      </div>

                      <div className="font-mono text-xs font-medium text-[var(--ink-2)] uppercase">
                        {award.category}
                      </div>

                      <h3 className="text-lg font-bold leading-snug text-[var(--ink)]">
                        {award.title}
                      </h3>

                      <p className="text-sm font-medium text-[var(--blue-deep)]">
                        {award.issuer}
                      </p>

                      <p className="text-sm leading-relaxed text-[var(--ink-2)]">
                        {award.summary}
                      </p>
                    </div>

                    <div className="mt-6 pt-3">
                      <button
                        type="button"
                        onClick={(e) => onOpenItem(award, e.currentTarget)}
                        className="inline-flex h-10 items-center gap-2 rounded-full border border-[var(--ink)]/25 bg-white/80 px-4 font-mono text-xs font-semibold tracking-wider text-[var(--ink)] uppercase transition-colors hover:border-[var(--ink)] hover:bg-[var(--ink)] hover:text-white active:scale-[0.98]"
                      >
                        <span>{t.awards.detailsBtn}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="space-y-5">
            <div className="flex items-center gap-2.5 font-mono text-xs font-semibold tracking-[0.16em] text-[var(--blue-deep)] uppercase">
              <BadgeCheck className="h-4 w-4" aria-hidden="true" />
              <span>{t.awards.certsHeader}</span>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {certificationItems.map((cert, idx) => (
                <Reveal key={cert.id} delay={idx * 0.05}>
                  <article className="glass-pill group flex h-full flex-col justify-between rounded-2xl p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--sky)]">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-bold text-[var(--blue-deep)]">
                          {String(awardItems.length + idx + 1).padStart(2, '0')}
                        </span>
                        <span className="rounded-full bg-[var(--night)] px-3 py-0.5 font-mono text-xs font-semibold text-[#BAE6FD]">
                          {cert.year || cert.period}
                        </span>
                      </div>

                      <div className="font-mono text-xs font-medium text-[var(--ink-2)] uppercase">
                        {cert.category}
                      </div>

                      <h3 className="text-lg font-bold leading-snug text-[var(--ink)]">
                        {cert.title}
                      </h3>

                      <p className="text-sm font-medium text-[var(--blue-deep)]">
                        {cert.issuer}
                      </p>

                      <p className="text-sm leading-relaxed text-[var(--ink-2)]">
                        {cert.summary}
                      </p>
                    </div>

                    <div className="mt-6 pt-3">
                      <button
                        type="button"
                        onClick={(e) => onOpenItem(cert, e.currentTarget)}
                        className="inline-flex h-10 items-center gap-2 rounded-full bg-[var(--ink)] px-4 font-mono text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:bg-[var(--blue-deep)] active:scale-[0.98]"
                      >
                        <span>{t.awards.detailsBtn}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
