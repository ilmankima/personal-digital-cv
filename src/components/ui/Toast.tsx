'use client';

import { CheckCircle2, Info } from 'lucide-react';

interface ToastProps {
  message: string | null;
  variant?: 'info' | 'success';
}

export function Toast({ message, variant = 'success' }: ToastProps) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="glass-pill-dark fixed bottom-24 left-1/2 z-[90] flex -translate-x-1/2 items-center gap-2.5 rounded-full px-5 py-3 font-mono text-xs font-medium text-[var(--on-dark)]"
    >
      {variant === 'success' ? (
        <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--sky)]" aria-hidden="true" />
      ) : (
        <Info className="h-4 w-4 shrink-0 text-[var(--cyan)]" aria-hidden="true" />
      )}
      <span>{message}</span>
    </div>
  );
}
