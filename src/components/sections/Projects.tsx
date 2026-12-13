'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import type { PortfolioItem } from '@/types/portfolio';
import { PortfolioImage } from '@/components/ui/PortfolioImage';
import { useSiteLang } from '@/components/LanguageContext';
import { getLocalizedCollections, getUiStrings } from '@/data/translations';

interface ProjectsProps {
  onOpenProject: (item: PortfolioItem, triggerEl: HTMLElement | null) => void;
}

const CATEGORIES = [
  'All',
  'RF & Telecom',
  'IoT & AIoT',
  'Robotics & PCB',
] as const;

export function Projects({ onOpenProject }: ProjectsProps) {
  const prefersReduced = useReducedMotion();
  const { lang } = useSiteLang();
  const t = getUiStrings(lang);
  const { projectItems } = getLocalizedCollections(lang);

  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [isDesktop, setIsDesktop] = useState(false);
  const [scrollDistance, setScrollDistance] = useState(0);
  const [progress, setProgress] = useState(0);
  const [mobileActiveIdx, setMobileActiveIdx] = useState(0);

  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const mobileCarouselRef = useRef<HTMLDivElement>(null);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return projectItems;
    return projectItems.filter((p) => p.category === selectedCategory);
  }, [projectItems, selectedCategory]);

  useEffect(() => {
    const check = () => setIsDesktop(window.innerWidth >= 1024);
    check();
    window.addEventListener('resize', check, { passive: true });
    return () => window.removeEventListener('resize', check);
  }, []);

  const shouldPin = isDesktop && !prefersReduced && scrollDistance > 40;

  const measureTrack = useCallback(() => {
    if (!isDesktop || !viewportRef.current || !trackRef.current) {
      setScrollDistance(0);
      return;
    }
    const maxShift = Math.max(
      0,
      trackRef.current.scrollWidth - viewportRef.current.clientWidth
    );
    setScrollDistance((prev) => (prev === maxShift ? prev : maxShift));
  }, [isDesktop]);

  useEffect(() => {
    measureTrack();
    const ro = new ResizeObserver(() => measureTrack());
    if (viewportRef.current) ro.observe(viewportRef.current);
    if (trackRef.current) ro.observe(trackRef.current);
    return () => ro.disconnect();
  }, [measureTrack, filteredProjects.length, selectedCategory]);

  useEffect(() => {
    if (!shouldPin) {
      return;
    }

    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        const section = sectionRef.current;
        if (!section || scrollDistance <= 0) return;
        const rect = section.getBoundingClientRect();
        const raw = -rect.top / scrollDistance;
        setProgress(Math.max(0, Math.min(1, raw)));
      });
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [shouldPin, scrollDistance]);

  const handleSelectCategory = (category: string) => {
    setSelectedCategory(category);
    setProgress(0);
    setMobileActiveIdx(0);
    if (mobileCarouselRef.current) {
      mobileCarouselRef.current.scrollTo({ left: 0, behavior: 'auto' });
    }
  };

  const effectiveProgress = shouldPin ? progress : 0;

  const activeDesktopDot = useMemo(() => {
    if (filteredProjects.length <= 1) return 0;
    return Math.min(
      filteredProjects.length - 1,
      Math.round(effectiveProgress * (filteredProjects.length - 1))
    );
  }, [filteredProjects.length, effectiveProgress]);

  const scrollToDot = (idx: number) => {
    if (shouldPin && sectionRef.current && filteredProjects.length > 1) {
      const targetRatio = idx / (filteredProjects.length - 1);
      const sectionTop =
        window.scrollY + sectionRef.current.getBoundingClientRect().top;
      window.scrollTo({
        top: sectionTop + targetRatio * scrollDistance,
        behavior: 'smooth',
      });
      return;
    }

    const container = mobileCarouselRef.current;
    if (container) {
      const cards = container.querySelectorAll<HTMLElement>('[data-project-card]');
      const card = cards[idx];
      if (card) {
        container.scrollTo({
          left: card.offsetLeft - 20,
          behavior: prefersReduced ? 'auto' : 'smooth',
        });
      }
      setMobileActiveIdx(idx);
    }
  };

  const handleMobileScroll = () => {
    const container = mobileCarouselRef.current;
    if (!container) return;
    const cards = Array.from(
      container.querySelectorAll<HTMLElement>('[data-project-card]')
    );
    if (cards.length === 0) return;
    const center = container.scrollLeft + container.clientWidth / 2;
    let closest = 0;
    let minDiff = Infinity;
    cards.forEach((c, idx) => {
      const cardCenter = c.offsetLeft + c.offsetWidth / 2;
      const diff = Math.abs(center - cardCenter);
      if (diff < minDiff) {
        minDiff = diff;
        closest = idx;
      }
    });
    setMobileActiveIdx(closest);
  };

  const activeDot = shouldPin ? activeDesktopDot : mobileActiveIdx;

  return (
    <section
      id="projects"
      ref={sectionRef}
      style={
        shouldPin
          ? { height: `calc(100vh + ${scrollDistance}px)` }
          : undefined
      }
      className="relative bg-[var(--navy)] text-[var(--on-dark)]"
    >
      {isDesktop ? (
        <div
          className={
            shouldPin
              ? 'sticky top-0 flex h-screen flex-col justify-center gap-6 overflow-hidden py-6'
              : 'flex flex-col justify-center gap-6 overflow-hidden py-20'
          }
        >
          <div className="mx-auto flex w-full max-w-[1320px] flex-wrap items-center justify-between gap-4 px-12 pt-4">
            <div>
              <div className="type-label-mono text-[var(--sky)]">
                {t.projects.label}
              </div>
            </div>

            <div
              role="group"
              aria-label="Filter kategori proyek"
              className="flex flex-wrap items-center gap-2"
            >
              {CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                const displayCat =
                  category === 'All' ? t.projects.allFilter : category;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={active}
                    onClick={() => handleSelectCategory(category)}
                    className={`rounded-full border px-4 py-1.5 font-mono text-xs font-medium transition-colors duration-200 active:scale-[0.98] ${
                      active
                        ? 'border-[var(--sky)] bg-[var(--sky)] text-[var(--night)]'
                        : 'border-[var(--line-dark)] bg-[var(--card-dark)]/80 text-[var(--on-dark-2)] backdrop-blur-md hover:border-[var(--sky)] hover:text-[var(--on-dark)]'
                    }`}
                  >
                    {displayCat}
                  </button>
                );
              })}
            </div>
          </div>

          <div ref={viewportRef} className="w-full overflow-hidden py-2">
            <div
              ref={trackRef}
              style={{
                transform: shouldPin
                  ? `translate3d(${-effectiveProgress * scrollDistance}px, 0, 0)`
                  : 'translate3d(0, 0, 0)',
              }}
              className="flex w-max items-stretch gap-6 px-12 will-change-transform"
            >
              {/* Intro Title Card */}
              <div className="flex h-[68vh] min-h-[420px] max-h-[660px] w-[34vw] min-w-[340px] max-w-[520px] shrink-0 flex-col justify-between rounded-2xl border border-[var(--line-dark)] bg-[var(--card-dark)]/80 p-8 backdrop-blur-md xl:p-10">
                <div className="flex items-center justify-between font-mono text-xs text-[var(--on-dark-2)]">
                  <span>{t.projects.caseStudies}</span>
                  <span className="text-[var(--sky)]">
                    {String(filteredProjects.length).padStart(2, '0')}{' '}
                    {t.projects.itemsSuffix}
                  </span>
                </div>

                <div>
                  <h2
                    className="font-display font-semibold tracking-[-0.02em] text-[var(--on-dark)]"
                    style={{
                      fontSize: 'clamp(36px, 4vw, 72px)',
                      lineHeight: 0.98,
                    }}
                  >
                    {t.projects.titlePart1}
                    <br />
                    <span className="italic text-[var(--sky)]">
                      {t.projects.titlePart2}
                    </span>
                  </h2>
                  <p className="mt-5 max-w-md text-sm leading-relaxed text-[var(--on-dark-2)] xl:text-base">
                    {t.projects.introDesc}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-[var(--line-dark)] pt-4 font-mono text-xs text-[var(--on-dark-2)]">
                  <span>
                    {shouldPin ? t.projects.scrollHint : t.projects.clickHint}
                  </span>
                  <span className="text-[var(--cyan)]">RF · PCB · AIoT</span>
                </div>
              </div>

              {filteredProjects.map((project, index) => (
                <a
                  key={project.id}
                  href={`/projects/${project.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenProject(project, e.currentTarget);
                  }}
                  className="group relative flex h-[68vh] min-h-[420px] max-h-[660px] w-[32vw] min-w-[340px] max-w-[460px] shrink-0 flex-col justify-end overflow-hidden rounded-2xl border border-[var(--line-dark)] bg-[var(--card-dark)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--sky)] hover:shadow-[var(--glow)]"
                >
                  <div className="absolute inset-0">
                    <PortfolioImage
                      src={project.photos[0]?.src || '/docs/project-rf-1.jpg'}
                      alt={project.title}
                      sizes="45vw"
                      fallbackLabel={project.photos[0]?.src}
                      className="grayscale-[50%] transition-[transform,filter] duration-1000 ease-out group-hover:scale-105 group-hover:grayscale-0"
                    />
                  </div>

                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#1E293B] via-[#1E293B]/75 to-[#1E293B]/15"
                  />

                  <div className="absolute right-6 top-6 rounded-full border border-[var(--line-dark)] bg-[var(--night)]/80 px-3.5 py-1 font-mono text-xs font-semibold text-[#BAE6FD] backdrop-blur-md">
                    {String(index + 1).padStart(2, '0')}
                  </div>

                  <div className="relative z-10 flex items-end justify-between gap-4 p-7 xl:p-9">
                    <div className="max-w-lg space-y-2.5">
                      <span className="inline-block rounded-full border border-[#BAE6FD]/35 bg-[#38BDF8]/15 px-3 py-1 font-mono text-xs font-semibold text-[#BAE6FD] uppercase">
                        {project.category}
                      </span>
                      <h3 className="type-card-title text-[var(--on-dark)]">
                        {project.title}
                      </h3>
                      <p className="line-clamp-2 text-sm text-[var(--on-dark-2)]">
                        {project.summary}
                      </p>
                    </div>

                    <span
                      aria-hidden="true"
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[var(--sky)]/50 bg-[var(--night)]/75 text-[var(--sky)] backdrop-blur-md transition-all duration-300 group-hover:bg-[var(--sky)] group-hover:text-[var(--night)]"
                    >
                      <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:rotate-45" />
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>

          <div className="mx-auto flex w-full max-w-[1320px] items-center justify-between px-12 pb-2">
            <div
              role="tablist"
              aria-label="Indikator proyek"
              className="flex items-center gap-2"
            >
              {filteredProjects.map((project, idx) => {
                const isActive = activeDot === idx;
                return (
                  <button
                    key={project.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`${project.title}`}
                    onClick={() => scrollToDot(idx)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      isActive
                        ? 'w-8 bg-[var(--sky)]'
                        : 'w-2 bg-[var(--on-dark-2)]/40 hover:bg-[var(--on-dark-2)]'
                    }`}
                  />
                );
              })}
            </div>

            <span className="font-mono text-xs text-[var(--on-dark-2)]">
              {String(activeDot + 1).padStart(2, '0')} /{' '}
              {String(filteredProjects.length).padStart(2, '0')}
            </span>
          </div>
        </div>
      ) : (
        <div className="px-5 py-20 sm:px-8">
          <div className="mx-auto max-w-[1320px] space-y-6">
            <div className="space-y-4">
              <div className="type-label-mono text-[var(--sky)]">
                {t.projects.label}
              </div>
              <h2 className="type-section-title text-[var(--on-dark)]">
                {t.projects.titlePart1}{' '}
                <span className="italic text-[var(--sky)]">
                  {t.projects.titlePart2}
                </span>
              </h2>
              <p className="type-body max-w-[580px] text-[var(--on-dark-2)]">
                {t.projects.introDesc}
              </p>
            </div>

            <div
              role="group"
              aria-label="Filter kategori proyek"
              className="flex flex-wrap gap-2"
            >
              {CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                const displayCat =
                  category === 'All' ? t.projects.allFilter : category;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={active}
                    onClick={() => handleSelectCategory(category)}
                    className={`rounded-full border px-3.5 py-1.5 font-mono text-xs font-medium transition-colors duration-200 active:scale-[0.98] ${
                      active
                        ? 'border-[var(--sky)] bg-[var(--sky)] text-[var(--night)]'
                        : 'border-[var(--line-dark)] bg-[var(--card-dark)] text-[var(--on-dark-2)] hover:border-[var(--sky)]'
                    }`}
                  >
                    {displayCat}
                  </button>
                );
              })}
            </div>

            <div
              ref={mobileCarouselRef}
              onScroll={handleMobileScroll}
              className="rf-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4"
            >
              {filteredProjects.map((project, index) => (
                <a
                  key={project.id}
                  data-project-card
                  href={`/projects/${project.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenProject(project, e.currentTarget);
                  }}
                  className="group relative flex h-[430px] w-[85vw] max-w-[480px] shrink-0 snap-center flex-col justify-end overflow-hidden rounded-2xl border border-[var(--line-dark)] bg-[var(--card-dark)] sm:w-[70vw]"
                >
                  <div className="absolute inset-0">
                    <PortfolioImage
                      src={project.photos[0]?.src || '/docs/project-rf-1.jpg'}
                      alt={project.title}
                      sizes="(max-width: 640px) 85vw, 70vw"
                      fallbackLabel={project.photos[0]?.src}
                      className="grayscale-[45%] transition-[transform,filter] duration-500 group-hover:scale-105 group-hover:grayscale-0"
                    />
                  </div>
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#1E293B] via-[#1E293B]/75 to-[#1E293B]/15"
                  />
                  <div className="absolute right-4 top-4 rounded-full border border-[var(--line-dark)] bg-[var(--night)]/80 px-2.5 py-1 font-mono text-xs font-semibold text-[#BAE6FD]">
                    {String(index + 1).padStart(2, '0')}
                  </div>

                  <div className="relative z-10 flex items-end justify-between gap-3 p-5">
                    <div className="space-y-2">
                      <span className="inline-block rounded-full border border-[#BAE6FD]/35 bg-[#38BDF8]/15 px-2.5 py-0.5 font-mono text-xs font-semibold text-[#BAE6FD] uppercase">
                        {project.category}
                      </span>
                      <h3 className="text-xl font-bold leading-snug text-[var(--on-dark)]">
                        {project.title}
                      </h3>
                      <p className="line-clamp-2 text-xs leading-relaxed text-[var(--on-dark-2)]">
                        {project.summary}
                      </p>
                    </div>
                    <span
                      aria-hidden="true"
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--sky)]/40 bg-[var(--night)]/85 text-[var(--sky)]"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </a>
              ))}
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                {filteredProjects.map((project, idx) => (
                  <button
                    key={project.id}
                    type="button"
                    aria-label={project.title}
                    onClick={() => scrollToDot(idx)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      activeDot === idx
                        ? 'w-7 bg-[var(--sky)]'
                        : 'w-2 bg-[var(--on-dark-2)]/40'
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous"
                  onClick={() => scrollToDot(Math.max(0, activeDot - 1))}
                  disabled={activeDot === 0}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--line-dark)] bg-[var(--card-dark)] text-[var(--on-dark)] disabled:opacity-40"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label="Next"
                  onClick={() =>
                    scrollToDot(
                      Math.min(filteredProjects.length - 1, activeDot + 1)
                    )
                  }
                  disabled={activeDot >= filteredProjects.length - 1}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--line-dark)] bg-[var(--card-dark)] text-[var(--on-dark)] disabled:opacity-40"
                >
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
