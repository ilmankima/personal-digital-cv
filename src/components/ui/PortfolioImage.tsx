'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ImageOff } from 'lucide-react';

interface PortfolioImageProps {
  src: string;
  alt: string;
  sizes?: string;
  className?: string;
  fallbackLabel?: string;
  monogram?: string;
  priority?: boolean;
  darkSurface?: boolean;
}

export function PortfolioImage({
  src,
  alt,
  sizes = '(max-width: 768px) 100vw, 50vw',
  className = '',
  fallbackLabel,
  monogram,
  priority = false,
  darkSurface = true,
}: PortfolioImageProps) {
  const [status, setStatus] = useState<'loading' | 'loaded' | 'error'>('loading');

  return (
    <div className="relative h-full w-full overflow-hidden">
      {status === 'loading' && (
        <div
          aria-hidden="true"
          className={`absolute inset-0 animate-pulse ${
            darkSurface ? 'bg-[var(--card-dark)]' : 'bg-[var(--panel)]'
          }`}
        />
      )}

      {status === 'error' ? (
        <div
          className={`flex h-full w-full flex-col items-center justify-center border p-6 text-center ${
            darkSurface
              ? 'border-[var(--line-dark)] bg-[var(--card-dark)] text-[var(--on-dark)]'
              : 'border-[var(--line)] bg-[var(--panel)] text-[var(--ink)]'
          }`}
        >
          {monogram ? (
            <div className="flex flex-col items-center gap-3">
              <div
                className={`flex h-20 w-20 items-center justify-center rounded-full border-2 font-mono text-2xl font-bold tracking-wider ${
                  darkSurface
                    ? 'border-[var(--sky)] text-[var(--sky)]'
                    : 'border-[var(--blue-deep)] text-[var(--blue-deep)]'
                }`}
              >
                {monogram}
              </div>
              <span
                className={`font-mono text-xs tracking-widest uppercase ${
                  darkSurface ? 'text-[var(--on-dark-2)]' : 'text-[var(--ink-2)]'
                }`}
              >
                {fallbackLabel || src}
              </span>
            </div>
          ) : (
            <div className="flex max-w-xs flex-col items-center gap-2.5">
              <div
                className={`flex h-11 w-11 items-center justify-center rounded-[4px] border ${
                  darkSurface
                    ? 'border-[var(--line-dark)] bg-[var(--navy)] text-[var(--sky)]'
                    : 'border-[var(--line)] bg-[var(--surface)] text-[var(--blue-deep)]'
                }`}
              >
                <ImageOff className="h-5 w-5" aria-hidden="true" />
              </div>
              <p
                className={`font-mono text-xs break-all ${
                  darkSurface ? 'text-[#BAE6FD]' : 'text-[var(--blue-deep)]'
                }`}
              >
                {fallbackLabel || src}
              </p>
              <p
                className={`text-xs ${
                  darkSurface ? 'text-[var(--on-dark-2)]' : 'text-[var(--ink-2)]'
                }`}
              >
                Dokumentasi visual siap ditampilkan setelah berkas foto ditambahkan.
              </p>
            </div>
          )}
        </div>
      ) : (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          unoptimized
          onLoad={() => setStatus('loaded')}
          onError={() => setStatus('error')}
          className={`object-cover transition-opacity duration-300 ${
            status === 'loaded' ? 'opacity-100' : 'opacity-0'
          } ${className}`}
        />
      )}
    </div>
  );
}
