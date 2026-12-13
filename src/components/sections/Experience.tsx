'use client';

import { useState } from 'react';
import { ArrowUpRight, Briefcase, GraduationCap, Layers, Minus, Plus, Users } from 'lucide-react';
import type { PortfolioItem } from '@/types/portfolio';
import { Reveal } from '@/components/ui/Reveal';
import { useSiteLang } from '@/components/LanguageContext';
import { getLocalizedCollections, getUiStrings } from '@/data/translations';

interface ExperienceProps {
  onOpenItem: (item: PortfolioItem, triggerEl: HTMLElement | null) => void;
}

type ExperienceTab = 'all' | 'work' | 'organization' | 'education';

export function Experience({ onOpenItem }: ExperienceProps) {
  const { lang } = useSiteLang();
  const t = getUiStrings(lang);
  const { workItems, organizationItems, educationItems } =
    getLocalizedCollections(lang);

  const [activeTab, setActiveTab] = useState<ExperienceTab>('all');
  const [openId, setOpenId] = useState<string | null>(workItems[0]?.id ?? null);

  const handleTabChange = (tab: ExperienceTab) => {
    setActiveTab(tab);
    if (tab === 'all' || tab === 'work') setOpenId(workItems[0]?.id ?? null);
    else if (tab === 'organization') setOpenId(organizationItems[0]?.id ?? null);
    else setOpenId(educationItems[0]?.id ?? null);
  };

  const toggleAccordion = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  const currentPortfolioItems =
    activeTab === 'all'
      ? [...workItems, ...organizationItems]
      : activeTab === 'work'
        ? workItems
        : activeTab === 'organization'
          ? organizationItems
          : [];

  return (
    <section
      id="experience"
      className="bg-[var(--paper)] px-5 py-20 text-[var(--ink)] sm:px-8 lg:px-12 lg:py-[120px]"
    >
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 gap-12 lg:grid-cols-[400px_1fr] lg:gap-14">
        {/* Left Sticky Summary Column (Enlarged Experience. Title, Zero Overlap) */}
        <aside className="lg:sticky lg:top-[112px] lg:self-start">
          <Reveal>
            <div className="type-label-mono text-[var(--blue-deep)]">
              {t.experience.label}
            </div>
            <h2 className="type-side-title mt-3 break-words text-[var(--ink)]">
              {t.experience.title}
              <span className="italic text-[var(--blue-deep)]">.</span>
            </h2>
            <p className="type-body mt-4 text-[var(--ink-2)]">
              {t.experience.desc}
            </p>

            <div className="mt-8 grid grid-cols-2 gap-3">
              {[
                { num: '4', label: t.experience.statExp },
                { num: '2', label: t.experience.statOrg },
                { num: '2022', label: t.experience.statSince },
                { num: '1', label: t.experience.statVenture },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="glass-pill rounded-2xl p-4"
                >
                  <div className="font-mono text-xl font-bold text-[var(--blue-deep)]">
                    {stat.num}
                  </div>
                  <div className="mt-1 text-xs font-semibold text-[var(--ink)]">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </aside>

        {/* Right Tabbed Timeline & Accordions */}
        <div className="space-y-8">
          <div
            role="tablist"
            aria-label="Kategori pengalaman dan pendidikan"
            className="flex flex-wrap gap-2"
          >
            {[
              { id: 'all' as const, label: 'All', icon: Layers },
              { id: 'work' as const, label: t.experience.tabWork, icon: Briefcase },
              {
                id: 'organization' as const,
                label: t.experience.tabOrg,
                icon: Users,
              },
              { id: 'education' as const, label: t.experience.tabEdu, icon: GraduationCap },
            ].map((tab) => {
              const Icon = tab.icon;
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleTabChange(tab.id)}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-xs font-semibold transition-colors duration-200 active:scale-[0.98] ${
                    isSelected
                      ? 'border-[var(--ink)] bg-[var(--ink)] text-white shadow-sm'
                      : 'glass-pill text-[var(--ink-2)] hover:border-[var(--sky)] hover:text-[var(--ink)]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="relative space-y-5 pl-5 sm:pl-8">
            {/* Animated Vertical Timeline Line */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 left-0 top-0 w-[2px] overflow-hidden bg-[var(--sky)]/25"
            >
              <div className="h-28 w-full animate-[pulse_3s_ease-in-out_infinite] bg-gradient-to-b from-transparent via-[var(--sky)] to-transparent" />
            </div>

            {activeTab !== 'education' &&
              currentPortfolioItems.map((item, idx) => {
                const isOpen = openId === item.id;
                const showOrgDivider =
                  activeTab === 'all' &&
                  idx === workItems.length &&
                  organizationItems.length > 0;
                const showWorkHeader = activeTab === 'all' && idx === 0;
                return (
                  <div key={item.id} className="relative">
                    {showWorkHeader && (
                      <div className="mb-3 flex items-center gap-3">
                        <span className="font-mono text-[12px] font-semibold tracking-[0.16em] text-[var(--blue-deep)] uppercase">
                          {t.experience.tabWork}
                        </span>
                        <span className="h-px flex-1 bg-[var(--line)]" />
                      </div>
                    )}
                    {showOrgDivider && (
                      <div className="mb-3 mt-6 flex items-center gap-3">
                        <span className="font-mono text-[12px] font-semibold tracking-[0.16em] text-[var(--blue-deep)] uppercase">
                          {t.experience.tabOrg}
                        </span>
                        <span className="h-px flex-1 bg-[var(--line)]" />
                      </div>
                    )}
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[25px] top-7 flex h-3.5 w-3.5 items-center justify-center sm:-left-[37px] ${
                        showWorkHeader || showOrgDivider ? 'top-14' : 'top-7'
                      }`}
                    >
                      <span
                        className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-55 ${
                          item.active ? 'bg-[var(--sky)]' : 'bg-[var(--blue-deep)]/60'
                        }`}
                      />
                      <span
                        className={`relative inline-flex h-3 w-3 rounded-full border-2 border-[var(--paper)] ${
                          item.active ? 'bg-[var(--sky)]' : 'bg-[var(--blue-deep)]'
                        }`}
                      />
                    </span>

                    <article className="overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)]/95 shadow-[var(--shadow)] backdrop-blur-md transition-all duration-300 hover:border-[var(--sky)]">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => toggleAccordion(item.id)}
                        className="flex w-full items-start justify-between gap-4 p-5 text-left sm:p-6"
                      >
                        <div className="flex min-w-0 items-start gap-4">
                          {/* 56px Real Logo Image */}
                          <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--panel)]">
                            {item.logoSrc ? (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img
                                src={item.logoSrc}
                                alt={item.issuer}
                                className="h-full w-full object-cover"
                              />
                            ) : (
                              <span className="font-mono text-xs font-bold tracking-wider text-[var(--blue-deep)]">
                                {item.logoText || 'MIK'}
                              </span>
                            )}
                          </div>

                          <div className="min-w-0 space-y-1.5">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-mono text-xs font-medium text-[var(--ink-2)]">
                                {item.period}
                              </span>
                              {item.active && (
                                <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--sky)]/20 px-2.5 py-0.5 font-mono text-[12px] font-semibold text-[var(--blue-deep)]">
                                  <span
                                    aria-hidden="true"
                                    className="h-1.5 w-1.5 rounded-full bg-[var(--blue-deep)]"
                                  />
                                  {t.experience.activeBadge}
                                </span>
                              )}
                            </div>

                            <h3 className="text-lg font-bold leading-snug text-[var(--ink)] sm:text-xl">
                              {item.title}
                            </h3>
                            <p className="text-sm font-medium text-[var(--blue-deep)]">
                              {item.issuer}
                              {item.location ? ` · ${item.location}` : ''}
                            </p>
                            <p className="line-clamp-2 text-sm leading-relaxed text-[var(--ink-2)]">
                              {item.summary}
                            </p>
                          </div>
                        </div>

                        <span
                          aria-hidden="true"
                          className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--paper)] text-[var(--ink)]"
                        >
                          {isOpen ? (
                            <Minus className="h-4 w-4" />
                          ) : (
                            <Plus className="h-4 w-4" />
                          )}
                        </span>
                      </button>

                      {isOpen && (
                        <div className="border-t border-[var(--line)] bg-[var(--panel)] p-5 sm:p-6">
                          <ul className="space-y-2 text-sm leading-relaxed text-[var(--ink)]">
                            {item.execution.map((point, idx) => (
                              <li key={idx} className="flex items-start gap-2.5">
                                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--blue-deep)]" />
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>

                          <div className="mt-4 flex flex-wrap gap-2">
                            {item.tools.map((tool) => (
                              <span
                                key={tool}
                                className="rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 py-1 font-mono text-xs text-[var(--ink)]"
                              >
                                {tool}
                              </span>
                            ))}
                          </div>

                          <div className="mt-5">
                            <button
                              type="button"
                              onClick={(e) => onOpenItem(item, e.currentTarget)}
                              className="inline-flex h-10 items-center gap-2 rounded-full bg-[var(--ink)] px-5 font-mono text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:bg-[var(--blue-deep)] active:scale-[0.98]"
                            >
                              <span>{t.experience.detailsBtn}</span>
                              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        </div>
                      )}
                    </article>
                  </div>
                );
              })}

            {(activeTab === 'education' || activeTab === 'all') &&
              educationItems.map((edu, idx) => {
                const isOpen = openId === edu.id;
                const showEduDivider = activeTab === 'all' && idx === 0;
                return (
                  <div key={edu.id} className="relative">
                    {showEduDivider && (
                      <div className="mb-3 mt-6 flex items-center gap-3">
                        <span className="font-mono text-[12px] font-semibold tracking-[0.16em] text-[var(--blue-deep)] uppercase">
                          {t.experience.tabEdu}
                        </span>
                        <span className="h-px flex-1 bg-[var(--line)]" />
                      </div>
                    )}
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[25px] flex h-3.5 w-3.5 items-center justify-center sm:-left-[37px] ${
                        showEduDivider ? 'top-14' : 'top-7'
                      }`}
                    >
                      <span
                        className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-55 ${
                          edu.active ? 'bg-[var(--sky)]' : 'bg-[var(--blue-deep)]/60'
                        }`}
                      />
                      <span
                        className={`relative inline-flex h-3 w-3 rounded-full border-2 border-[var(--paper)] ${
                          edu.active ? 'bg-[var(--sky)]' : 'bg-[var(--blue-deep)]'
                        }`}
                      />
                    </span>

                    <article className="overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)]/95 shadow-[var(--shadow)] backdrop-blur-md transition-all duration-300 hover:border-[var(--sky)]">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => toggleAccordion(edu.id)}
                        className="flex w-full items-start justify-between gap-4 p-5 text-left sm:p-6"
                      >
                        <div className="flex min-w-0 items-start gap-4">
                          <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--panel)]">
                            {edu.logoSrc ? (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img
                                src={edu.logoSrc}
                                alt={edu.institution}
                                className="h-full w-full object-cover"
                              />
                            ) : (
                              <span className="font-mono text-xs font-bold text-[var(--blue-deep)]">
                                {edu.logoText}
                              </span>
                            )}
                          </div>

                          <div className="min-w-0 space-y-1.5">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-mono text-xs font-medium text-[var(--ink-2)]">
                                {edu.period}
                              </span>
                              <span className="rounded-full bg-[var(--night)] px-3 py-0.5 font-mono text-xs font-semibold text-[#BAE6FD]">
                                {edu.scoreLabel}: {edu.scoreValue}
                              </span>
                              {edu.active && (
                                <span className="rounded-full bg-[var(--sky)]/20 px-2.5 py-0.5 font-mono text-xs font-semibold text-[var(--blue-deep)]">
                                  {t.experience.activeBadge}
                                </span>
                              )}
                            </div>

                            <h3 className="text-lg font-bold text-[var(--ink)] sm:text-xl">
                              {edu.program}
                            </h3>
                            <p className="text-sm font-medium text-[var(--blue-deep)]">
                              {edu.institution} · {edu.location}
                            </p>
                            <p className="line-clamp-2 text-sm text-[var(--ink-2)]">
                              {edu.summary}
                            </p>
                          </div>
                        </div>

                        <span
                          aria-hidden="true"
                          className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--paper)] text-[var(--ink)]"
                        >
                          {isOpen ? (
                            <Minus className="h-4 w-4" />
                          ) : (
                            <Plus className="h-4 w-4" />
                          )}
                        </span>
                      </button>

                      {isOpen && (
                        <div className="border-t border-[var(--line)] bg-[var(--panel)] p-5 sm:p-6">
                          <div className="mb-2.5 font-mono text-xs font-semibold tracking-wider text-[var(--ink-2)] uppercase">
                            {t.experience.coursesTitle}
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {edu.subjects.map((subject) => (
                              <span
                                key={subject}
                                className="rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 py-1 font-mono text-xs text-[var(--ink)]"
                              >
                                {subject}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </article>
                  </div>
                );
              })}
          </div>
        </div>
      </div>
    </section>
  );
}
