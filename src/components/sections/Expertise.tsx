'use client';

import { useState } from 'react';
import { Reveal } from '@/components/ui/Reveal';
import { SkillIcon } from '@/components/ui/SkillIcon';
import { useSiteLang } from '@/components/LanguageContext';
import { getLocalizedCollections, getUiStrings } from '@/data/translations';

export function Expertise() {
  const { lang } = useSiteLang();
  const t = getUiStrings(lang);
  const { expertiseCells } = getLocalizedCollections(lang);
  const [selectedNum, setSelectedNum] = useState<string | null>(null);

  return (
    <section
      id="expertise"
      className="bg-[var(--paper)] px-5 py-20 text-[var(--ink)] sm:px-8 lg:px-12 lg:py-[120px]"
    >
      <div className="mx-auto max-w-[1320px] space-y-12">
        <Reveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <div className="type-label-mono text-[var(--blue-deep)]">
              {t.expertise.label}
            </div>
            <h2 className="type-section-title mt-3 text-[var(--ink)]">
              {t.expertise.titlePart1}{' '}
              <span className="italic text-[var(--blue-deep)]">
                {t.expertise.titlePart2}
              </span>
            </h2>
          </div>
          <p className="type-body max-w-md text-[var(--ink-2)]">
            {t.expertise.desc}
          </p>
        </Reveal>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {expertiseCells.map((cell) => {
            const isSelected = selectedNum === cell.num;
            return (
              <button
                key={cell.num}
                type="button"
                aria-pressed={isSelected}
                onClick={() =>
                  setSelectedNum((prev) => (prev === cell.num ? null : cell.num))
                }
                className={`group flex min-h-[250px] flex-col justify-between rounded-2xl border p-6 text-left transition-all duration-300 hover:-translate-y-0.5 sm:p-7 ${
                  isSelected
                    ? 'border-[var(--sky)] bg-[var(--night)] shadow-[var(--glow)]'
                    : 'border-[var(--line)] bg-white/90 shadow-[var(--shadow)] hover:border-[var(--sky)] hover:bg-[var(--night)] focus-visible:border-[var(--sky)] focus-visible:bg-[var(--night)]'
                }`}
              >
                <div className="flex w-full items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`rounded-full px-2.5 py-0.5 font-mono text-xs font-bold transition-colors ${
                        isSelected
                          ? 'bg-[var(--sky)]/20 text-[#BAE6FD]'
                          : 'bg-[#E0F2FE] text-[var(--blue-deep)] group-hover:bg-[var(--sky)]/20 group-hover:text-[#BAE6FD] group-focus-visible:bg-[var(--sky)]/20 group-focus-visible:text-[#BAE6FD]'
                      }`}
                    >
                      {cell.num}
                    </span>
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-xl border transition-colors ${
                        isSelected
                          ? 'border-[var(--line-dark)] bg-[var(--card-dark)] text-[var(--sky)]'
                          : 'border-[var(--line)] bg-[var(--panel)] text-[var(--blue-deep)] group-hover:border-[var(--line-dark)] group-hover:bg-[var(--card-dark)] group-hover:text-[var(--sky)] group-focus-visible:border-[var(--line-dark)] group-focus-visible:bg-[var(--card-dark)] group-focus-visible:text-[var(--sky)]'
                      }`}
                    >
                      <SkillIcon name={cell.icon} className="h-4 w-4" />
                    </span>
                  </div>

                  <span
                    aria-hidden="true"
                    className={`font-mono text-3xl font-bold leading-none transition-colors select-none sm:text-4xl ${
                      isSelected
                        ? 'text-[#7DD3FC]'
                        : 'text-[#94A3B8] group-hover:text-[#7DD3FC] group-focus-visible:text-[#7DD3FC]'
                    }`}
                  >
                    {cell.num}
                  </span>
                </div>

                <div className="mt-6 space-y-2.5">
                  <h3
                    className={`text-lg font-bold leading-snug transition-colors duration-200 ${
                      isSelected
                        ? 'text-[#BAE6FD]'
                        : 'text-[var(--ink)] group-hover:text-[#BAE6FD] group-focus-visible:text-[#BAE6FD]'
                    }`}
                  >
                    {cell.title}
                  </h3>

                  <p
                    className={`text-sm leading-relaxed transition-colors duration-200 ${
                      isSelected
                        ? 'text-[#F1F5F9]'
                        : 'text-[var(--ink-2)] group-hover:text-[#F1F5F9] group-focus-visible:text-[#F1F5F9]'
                    }`}
                  >
                    {cell.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
