'use client';

import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { PortfolioPhoto } from '@/types/portfolio';
import { PortfolioImage } from '@/components/ui/PortfolioImage';

interface LightboxProps {
  photos: PortfolioPhoto[];
  currentIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export function Lightbox({
  photos,
  currentIndex,
  onClose,
  onNavigate,
}: LightboxProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const touchStartX = useRef<number | null>(null);

  const isOpen = currentIndex !== null && photos[currentIndex] !== undefined;
  const activePhoto = currentIndex !== null ? photos[currentIndex] : null;

  useEffect(() => {
    if (!isOpen || currentIndex === null) return;
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        onClose();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        onNavigate((currentIndex - 1 + photos.length) % photos.length);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        onNavigate((currentIndex + 1) % photos.length);
      }
    };

    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [isOpen, currentIndex, photos.length, onClose, onNavigate]);

  if (!isOpen || currentIndex === null || !activePhoto) return null;

  const prev = () => onNavigate((currentIndex - 1 + photos.length) % photos.length);
  const next = () => onNavigate((currentIndex + 1) % photos.length);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Penampil foto dokumentasi"
      onClick={onClose}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const delta = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
        touchStartX.current = null;
        if (Math.abs(delta) > 40) {
          if (delta > 0) prev();
          else next();
        }
      }}
      className="fixed inset-0 z-[80] flex flex-col justify-between bg-[#1E293B]/92 p-4 text-[var(--on-dark)] backdrop-blur-md sm:p-8"
    >
      {/* Top Bar */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="mx-auto flex w-full max-w-5xl items-center justify-between"
      >
        <span className="rounded-[4px] border border-[var(--line-dark)] bg-[var(--card-dark)] px-3 py-1 font-mono text-xs font-semibold text-[var(--sky)]">
          {currentIndex + 1} / {photos.length}
        </span>

        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label="Tutup lightbox"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--line-dark)] bg-[var(--card-dark)] text-[var(--on-dark)] transition-colors hover:border-[var(--sky)] hover:text-[var(--sky)] active:scale-[0.98]"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      {/* Image Frame */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative mx-auto flex w-full max-w-5xl flex-1 items-center justify-center py-4"
      >
        {photos.length > 1 && (
          <button
            type="button"
            onClick={prev}
            aria-label="Foto sebelumnya"
            className="mr-2 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--line-dark)] bg-[var(--card-dark)] text-[var(--on-dark)] transition-colors hover:border-[var(--sky)] hover:text-[var(--sky)] sm:mr-4"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
        )}

        <div className="relative h-[78vh] w-full max-w-5xl overflow-hidden rounded-[6px] border border-[var(--line-dark)] bg-[var(--navy)]/60">
          <PortfolioImage
            src={activePhoto.src}
            alt={activePhoto.caption}
            sizes="90vw"
            fallbackLabel={activePhoto.src}
            className="!object-contain"
          />
        </div>

        {photos.length > 1 && (
          <button
            type="button"
            onClick={next}
            aria-label="Foto berikutnya"
            className="ml-2 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--line-dark)] bg-[var(--card-dark)] text-[var(--on-dark)] transition-colors hover:border-[var(--sky)] hover:text-[var(--sky)] sm:ml-4"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Caption */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="mx-auto w-full max-w-3xl text-center"
      >
        <p className="text-sm text-[var(--on-dark)]">{activePhoto.caption}</p>
        <p className="mt-1 font-mono text-xs text-[var(--on-dark-2)]">
          Gunakan panah kiri/kanan atau Esc untuk menutup
        </p>
      </div>
    </div>
  );
}
