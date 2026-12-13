'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Expand,
  MapPin,
  X,
} from 'lucide-react';
import type { PortfolioItem, ProjectFlow } from '@/types/portfolio';
import { allPortfolioItems } from '@/data/portfolioData';
import { PortfolioImage } from '@/components/ui/PortfolioImage';
import { Lightbox } from '@/components/modal/Lightbox';
import { useSiteLang } from '@/components/LanguageContext';
import { getLocalizedItem, getUiStrings } from '@/data/translations';

interface DocumentationModalProps {
  item: PortfolioItem | null;
  onClose: () => void;
  onSelectItem: (item: PortfolioItem) => void;
}

export function ArchitectureFlowDiagram({ flow }: { flow: ProjectFlow }) {
  const prefersReduced = useReducedMotion();
  const nodes = [
    { label: 'Input', value: flow.input },
    { label: 'Proses', value: flow.process },
    { label: 'Output', value: flow.output },
  ];

  return (
    <div className="rounded-[6px] border border-[var(--line-dark)] bg-[var(--night)] p-5">
      <div className="mb-4 font-mono text-xs font-semibold tracking-widest text-[var(--sky)] uppercase">
        Signal &amp; System Architecture (Input → Proses → Output)
      </div>

      <div className="flex flex-col items-stretch gap-3 md:flex-row md:items-center md:gap-2">
        {nodes.map((node, idx) => (
          <div key={node.label} className="contents">
            <div className="flex-1 rounded-[6px] border border-[var(--line-dark)] bg-[var(--card-dark)] p-4">
              <div className="font-mono text-xs font-semibold tracking-wider text-[var(--cyan)] uppercase">
                {node.label}
              </div>
              <div className="mt-1.5 text-sm font-semibold text-[var(--on-dark)]">
                {node.value}
              </div>
            </div>

            {idx < nodes.length - 1 && (
              <div
                aria-hidden="true"
                className="flex items-center justify-center md:w-12 md:shrink-0"
              >
                {/* Mobile Vertical Connector */}
                <svg
                  viewBox="0 0 24 36"
                  className="h-9 w-6 md:hidden"
                >
                  <line
                    x1="12"
                    y1="2"
                    x2="12"
                    y2="34"
                    stroke="rgba(56,189,248,0.45)"
                    strokeWidth="2"
                    strokeDasharray="3 3"
                  />
                  {!prefersReduced && (
                    <circle r="3.5" cx="12" fill="#38BDF8">
                      <animate
                        attributeName="cy"
                        values="4;32"
                        dur="1.4s"
                        repeatCount="indefinite"
                      />
                    </circle>
                  )}
                </svg>

                {/* Desktop Horizontal Connector */}
                <svg
                  viewBox="0 0 48 24"
                  className="hidden h-6 w-12 md:block"
                >
                  <line
                    x1="2"
                    y1="12"
                    x2="44"
                    y2="12"
                    stroke="rgba(56,189,248,0.45)"
                    strokeWidth="2"
                    strokeDasharray="3 3"
                  />
                  <polyline
                    points="38,7 45,12 38,17"
                    fill="none"
                    stroke="#38BDF8"
                    strokeWidth="2"
                  />
                  {!prefersReduced && (
                    <circle r="3.5" cy="12" fill="#22D3EE">
                      <animate
                        attributeName="cx"
                        values="4;40"
                        dur="1.4s"
                        repeatCount="indefinite"
                      />
                    </circle>
                  )}
                </svg>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export function DocumentationModal({
  item,
  onClose,
  onSelectItem,
}: DocumentationModalProps) {
  if (!item) return null;
  return (
    <DocumentationModalInner
      key={item.id}
      item={item}
      onClose={onClose}
      onSelectItem={onSelectItem}
    />
  );
}

function DocumentationModalInner({
  item,
  onClose,
  onSelectItem,
}: {
  item: PortfolioItem;
  onClose: () => void;
  onSelectItem: (item: PortfolioItem) => void;
}) {
  const prefersReduced = useReducedMotion();
  const { lang } = useSiteLang();
  const t = getUiStrings(lang);
  const localizedItem = getLocalizedItem(item, lang);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  // Lock page scroll & handle Esc + Focus Trap
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (lightboxIdx !== null) return; // Lightbox handles Esc first

      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIdx, onClose]);

  const currentIdx = allPortfolioItems.findIndex((i) => i.id === item.id);
  const prevItem = getLocalizedItem(
    allPortfolioItems[
      (currentIdx - 1 + allPortfolioItems.length) % allPortfolioItems.length
    ],
    lang
  );
  const nextItem = getLocalizedItem(
    allPortfolioItems[(currentIdx + 1) % allPortfolioItems.length],
    lang
  );

  return (
    <>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="doc-modal-title"
        onClick={onClose}
        className="fixed inset-0 z-[70] flex items-center justify-center bg-[#1E293B]/65 p-0 backdrop-blur-md md:p-6"
      >
        <motion.div
          ref={dialogRef}
          onClick={(e) => e.stopPropagation()}
          initial={prefersReduced ? false : { opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="flex h-[100dvh] w-full flex-col overflow-hidden border border-[var(--line-dark)] bg-[var(--navy)] text-[var(--on-dark)] shadow-2xl md:h-[88dvh] md:max-w-[960px] md:rounded-2xl"
        >
          {/* Fixed Modal Header */}
          <div className="flex shrink-0 items-start justify-between gap-4 border-b border-[var(--line-dark)] bg-[var(--night)] px-5 py-4 sm:px-8 sm:py-5">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-[4px] border border-[var(--indigo)]/40 bg-[var(--indigo)]/15 px-2.5 py-0.5 font-mono text-xs font-semibold text-[var(--indigo)] uppercase">
                  {localizedItem.category}
                </span>
                <span className="font-mono text-xs text-[var(--on-dark-2)] uppercase">
                  {localizedItem.kind}
                </span>
              </div>
              <h2
                id="doc-modal-title"
                className="text-lg font-bold leading-snug text-[var(--on-dark)] sm:text-2xl"
              >
                {localizedItem.title}
              </h2>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-[var(--on-dark-2)]">
                <span className="text-[var(--sky)]">{localizedItem.issuer}</span>
                {localizedItem.location && (
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    {localizedItem.location}
                  </span>
                )}
                {localizedItem.period && (
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    {localizedItem.period}
                  </span>
                )}
              </div>
            </div>

            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Tutup modal dokumentasi"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--line-dark)] bg-[var(--card-dark)] text-[var(--on-dark)] transition-colors hover:border-[var(--sky)] hover:text-[var(--sky)] active:scale-[0.98]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {/* Scrollable Body (data-lenis-prevent) */}
          <div
            ref={bodyRef}
            data-lenis-prevent
            className="rf-scrollbar flex-1 space-y-8 overflow-y-auto px-5 py-6 sm:px-8 sm:py-8"
          >
            {/* Photo Gallery (16:9 with Lightbox Trigger) */}
            {localizedItem.photos.length > 0 && (
              <div>
                <div className="mb-3 font-mono text-xs font-semibold tracking-wider text-[var(--sky)] uppercase">
                  {t.modal.galleryTitle} ({localizedItem.photos.length})
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {localizedItem.photos.map((photo, idx) => (
                    <button
                      key={`${photo.src}-${idx}`}
                      type="button"
                      onClick={() => setLightboxIdx(idx)}
                      className="group overflow-hidden rounded-[6px] border border-[var(--line-dark)] bg-[var(--card-dark)] text-left transition-colors hover:border-[var(--sky)]"
                    >
                      <div
                        className={`relative overflow-hidden ${
                          item.id === 'cert-bnsp' || item.id === 'cert-haki'
                            ? 'mx-auto aspect-[3/4] w-full max-w-[340px]'
                            : 'aspect-video w-full'
                        }`}
                      >
                        <PortfolioImage
                          src={photo.src}
                          alt={photo.caption}
                          sizes="(max-width: 640px) 100vw, 440px"
                          fallbackLabel={photo.src}
                          className="transition-transform duration-500 group-hover:scale-105"
                        />
                        <span className="absolute right-2.5 top-2.5 inline-flex h-8 w-8 items-center justify-center rounded-[4px] border border-[var(--line-dark)] bg-[var(--night)]/80 text-[var(--sky)] opacity-90 transition-opacity group-hover:opacity-100">
                          <Expand className="h-4 w-4" aria-hidden="true" />
                        </span>
                      </div>
                      <div className="p-3 text-xs leading-relaxed text-[var(--on-dark-2)]">
                        {photo.caption}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Overview */}
            <div className="space-y-2.5">
              <h3 className="font-mono text-xs font-semibold tracking-wider text-[var(--sky)] uppercase">
                {t.modal.overviewTitle}
              </h3>
              <p className="type-body text-[var(--on-dark)]/90">
                {localizedItem.overview}
              </p>
            </div>

            {/* Project Input -> Process -> Output Diagram */}
            {localizedItem.flow && <ArchitectureFlowDiagram flow={localizedItem.flow} />}

            {/* Role & Technical Execution */}
            <div className="space-y-3">
              <h3 className="font-mono text-xs font-semibold tracking-wider text-[var(--sky)] uppercase">
                {t.modal.execTitle}
              </h3>
              <ul className="space-y-2.5">
                {localizedItem.execution.map((step, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 text-sm leading-relaxed text-[var(--on-dark)]/90"
                  >
                    <span className="mt-1 font-mono text-xs font-semibold text-[var(--cyan)]">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tools */}
            <div className="space-y-3">
              <h3 className="font-mono text-xs font-semibold tracking-wider text-[var(--sky)] uppercase">
                {t.modal.toolsTitle}
              </h3>
              <div className="flex flex-wrap gap-2">
                {localizedItem.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-[4px] border border-[var(--line-dark)] bg-[var(--card-dark)] px-3 py-1.5 font-mono text-xs text-[var(--on-dark)]"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            {/* Outcomes */}
            <div className="space-y-3">
              <h3 className="font-mono text-xs font-semibold tracking-wider text-[var(--sky)] uppercase">
                {t.modal.outcomesTitle}
              </h3>
              <ul className="space-y-2">
                {localizedItem.outcomes.map((outcome, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 rounded-[6px] border border-[var(--line-dark)] bg-[var(--card-dark)] p-3.5 text-sm leading-relaxed text-[var(--on-dark)]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--sky)]"
                      aria-hidden="true"
                    />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Fixed Modal Footer: Previous / Next */}
          <div className="grid shrink-0 grid-cols-2 gap-3 border-t border-[var(--line-dark)] bg-[var(--night)] px-5 py-3.5 sm:px-8">
            <button
              type="button"
              onClick={() => onSelectItem(prevItem)}
              className="group flex items-center gap-3 rounded-xl border border-[var(--line-dark)] bg-[var(--card-dark)] px-3.5 py-2.5 text-left transition-colors hover:border-[var(--sky)] active:scale-[0.98]"
            >
              <ArrowLeft
                className="h-4 w-4 shrink-0 text-[var(--sky)] transition-transform group-hover:-translate-x-0.5"
                aria-hidden="true"
              />
              <div className="min-w-0">
                <div className="font-mono text-[12px] text-[var(--on-dark-2)] uppercase">
                  {t.modal.prevLabel}
                </div>
                <div className="truncate text-xs font-semibold text-[var(--on-dark)]">
                  {prevItem.title}
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onSelectItem(nextItem)}
              className="group flex items-center justify-end gap-3 rounded-xl border border-[var(--line-dark)] bg-[var(--card-dark)] px-3.5 py-2.5 text-right transition-colors hover:border-[var(--sky)] active:scale-[0.98]"
            >
              <div className="min-w-0">
                <div className="font-mono text-[12px] text-[var(--on-dark-2)] uppercase">
                  {t.modal.nextLabel}
                </div>
                <div className="truncate text-xs font-semibold text-[var(--on-dark)]">
                  {nextItem.title}
                </div>
              </div>
              <ArrowRight
                className="h-4 w-4 shrink-0 text-[var(--sky)] transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>
          </div>
        </motion.div>
      </div>

      {/* Lightbox Layer (z-80) */}
      <Lightbox
        photos={item.photos}
        currentIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onNavigate={(idx) => setLightboxIdx(idx)}
      />
    </>
  );
}
