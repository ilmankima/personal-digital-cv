'use client';

import { useState } from 'react';
import { skillCategories } from '@/data/portfolioData';
import { Reveal } from '@/components/ui/Reveal';
import { SkillIcon } from '@/components/ui/SkillIcon';
import { useSiteLang } from '@/components/LanguageContext';
import { getUiStrings } from '@/data/translations';

const SKILL_TABS = [
  'All Skills',
  'RF & Instrumentation',
  'Computer Networking',
  'Embedded & AIoT',
  'Fabrication & CAD',
  'Soft Skills',
] as const;

export function TechStack() {
  const { lang } = useSiteLang();
  const t = getUiStrings(lang);
  const [activeTab, setActiveTab] = useState<string>('All Skills');
  const [activeSkill, setActiveSkill] = useState<string | null>(null);

  const visibleCategories =
    activeTab === 'All Skills'
      ? skillCategories
      : skillCategories.filter((c) => c.name === activeTab);

  return (
    <section
      id="skills"
      className="bg-[var(--night)] px-5 py-20 text-[var(--on-dark)] sm:px-8 lg:px-12 lg:py-[120px]"
    >
      <div className="mx-auto max-w-[1320px] space-y-10">
        <Reveal>
          <div className="type-label-mono text-[var(--sky)]">
            {t.skills.label}
          </div>
          <h2 className="type-section-title mt-3 text-[var(--on-dark)]">
            {t.skills.titlePart1}{' '}
            <span className="italic text-[var(--sky)]">
              {t.skills.titlePart2}
            </span>
          </h2>
          <p className="type-body mt-4 max-w-[580px] text-[var(--on-dark-2)]">
            {t.skills.desc}
          </p>
        </Reveal>

        {/* Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter kategori keahlian"
          className="flex flex-wrap gap-2"
        >
          {SKILL_TABS.map((tab) => {
            const isSelected = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveTab(tab)}
                className={`rounded-full border px-4 py-1.5 font-mono text-xs font-medium transition-colors duration-200 active:scale-[0.98] ${
                  isSelected
                    ? 'border-[var(--sky)] bg-[var(--sky)] text-[var(--night)]'
                    : 'border-white/10 bg-[var(--card-dark)] text-[var(--on-dark-2)] hover:border-[var(--sky)] hover:text-white'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        <div className="space-y-8">
          {visibleCategories.map((category, catIdx) => (
            <Reveal key={category.id} delay={catIdx * 0.04}>
              <div className="rounded-2xl border border-white/10 bg-[var(--card-dark)] p-5 sm:p-7">
                <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                  <h3 className="font-mono text-sm font-semibold tracking-[0.14em] text-[#BAE6FD] uppercase">
                    {category.name}
                  </h3>
                  <span className="font-mono text-xs text-[var(--on-dark-2)]">
                    {String(category.items.length).padStart(2, '0')}{' '}
                    {t.skills.capSuffix}
                  </span>
                </div>

                <div className="flex flex-wrap gap-3">
                  {category.items.map((skill) => {
                    const tooltipId = `skill-tip-${skill.name
                      .toLowerCase()
                      .replace(/[^a-z0-9]+/g, '-')}`;
                    const isActive = activeSkill === skill.name;

                    return (
                      <button
                        key={skill.name}
                        type="button"
                        aria-describedby={tooltipId}
                        onMouseEnter={() => setActiveSkill(skill.name)}
                        onMouseLeave={() => setActiveSkill(null)}
                        onFocus={() => setActiveSkill(skill.name)}
                        onBlur={() => setActiveSkill(null)}
                        onClick={() =>
                          setActiveSkill((prev) =>
                            prev === skill.name ? null : skill.name
                          )
                        }
                        className="group relative flex min-w-[108px] flex-col items-center justify-center gap-2 rounded-2xl border border-white/10 bg-[var(--night)]/90 px-4 py-3.5 text-[var(--on-dark)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--sky)] focus-visible:border-[var(--sky)] active:scale-[0.98]"
                      >
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[var(--card-dark)] text-[var(--sky)] transition-colors group-hover:border-[var(--sky)]/60 group-hover:text-[#BAE6FD]">
                          <SkillIcon name={skill.icon} className="h-5 w-5" />
                        </span>
                        <span className="font-mono text-xs font-medium text-[var(--on-dark-2)] group-hover:text-[var(--on-dark)]">
                          {skill.short}
                        </span>

                        <span
                          id={tooltipId}
                          role="tooltip"
                          className={`pointer-events-none absolute -top-11 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full border border-[var(--sky)]/60 bg-[var(--night)] px-3.5 py-1.5 font-mono text-xs font-semibold text-[#BAE6FD] shadow-[var(--glow)] transition-all duration-200 ${
                            isActive
                              ? 'translate-y-0 opacity-100'
                              : 'translate-y-1 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100'
                          }`}
                        >
                          {skill.name}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
