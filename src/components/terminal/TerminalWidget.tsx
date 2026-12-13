'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Maximize2, Minimize2, Terminal, X } from 'lucide-react';
import {
  getAutocompleteSuggestions,
  parseTerminalCommand,
  type TerminalAction,
  type TerminalOutputLine,
} from '@/lib/commands';
import { matchLocalIntent } from '@/lib/intent';
import { profileData } from '@/data/portfolioData';
import { useSiteLang } from '@/components/LanguageContext';

interface TerminalWidgetProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onActionGoto: (sectionId: string) => void;
  onActionOpenSlug: (slug: string) => void;
}

interface TerminalEntry {
  id: string;
  lines: TerminalOutputLine[];
}

interface ChatTurn {
  role: 'user' | 'assistant';
  content: string;
}

const HISTORY_STORAGE_KEY = 'mik_terminal_history_v1';
const SUGGESTION_CHIPS = [
  'whoami',
  'projects',
  'skills',
  'experience',
  'contact',
  'cv',
];
const SPINNER_FRAMES = ['|', '/', '-', '\\'];

const WELCOME_LINES: TerminalOutputLine[] = [
  { text: 'ILMAN RF-LAB TERMINAL v1.0', kind: 'accent' },
  { text: 'link: established | mode: AI + local', kind: 'sim' },
  { text: "Ketik 'help' atau tanya apa saja, misalnya:", kind: 'muted' },
  { text: '"Apa pengalaman Ilman di Rohde & Schwarz?"', kind: 'output' },
];

const SPECTRUM_FRAMES: string[][] = [
  [
    '[SIMULASI] 2.400 - 2.485 GHz RF Spectrum Sweep [Frame 1/3]',
    '  -30dBm |                   |',
    '  -50dBm |         #         |',
    '  -70dBm |   #    ###    #   |',
    '  -90dBm |._###._#####._###._|',
    '          2.40   2.44   2.48 GHz',
  ],
  [
    '[SIMULASI] 2.400 - 2.485 GHz RF Spectrum Sweep [Frame 2/3]',
    '  -30dBm |         #         |',
    '  -50dBm |        ###     #  |',
    '  -70dBm |  ##   #####   ##  |',
    '  -90dBm |._###._#####._###._|',
    '          2.40   2.44   2.48 GHz',
  ],
  [
    '[SIMULASI] 2.400 - 2.485 GHz RF Spectrum Sweep [COMPLETE]',
    '  -30dBm |         #         |  Peak: 2.442 GHz (-28.4 dBm)',
    '  -50dBm |        ###        |  RBW : 100 kHz | Noise: -92 dBm',
    '  -70dBm |  ##   #####   ##  |  SNR : 63.6 dB (CLEAN LINK)',
    '  -90dBm |._###._#####._###._|',
    '          2.40   2.44   2.48 GHz',
  ],
];

export function TerminalWidget({
  isOpen,
  onOpenChange,
  onActionGoto,
  onActionOpenSlug,
}: TerminalWidgetProps) {
  const prefersReduced = useReducedMotion();
  const { lang, setLang } = useSiteLang();
  const [maximized, setMaximized] = useState(false);
  const [input, setInput] = useState('');
  const [entries, setEntries] = useState<TerminalEntry[]>([
    { id: 'welcome', lines: WELCOME_LINES },
  ]);
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [historyCursor, setHistoryCursor] = useState<number>(-1);
  const [chatHistory, setChatHistory] = useState<ChatTurn[]>([]);
  const [isStreaming, setIsStreaming] = useState(false);
  const [spinnerIdx, setSpinnerIdx] = useState(0);

  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const triggerBtnRef = useRef<HTMLButtonElement>(null);
  const abortControllerRef = useRef<AbortController | null>(null);
  const spectrumTimerRef = useRef<number[]>([]);

  // Load command history from sessionStorage
  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const saved = sessionStorage.getItem(HISTORY_STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed)) {
            setCmdHistory(
              parsed.filter((x): x is string => typeof x === 'string').slice(-50)
            );
          }
        }
      } catch {
        // Ignore sessionStorage read errors
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  // Save command history to sessionStorage
  const pushHistory = useCallback((cmd: string) => {
    setCmdHistory((prev) => {
      const next = [...prev.filter((c) => c !== cmd), cmd].slice(-50);
      try {
        sessionStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore sessionStorage write errors
      }
      return next;
    });
    setHistoryCursor(-1);
  }, []);

  // Spinner interval during AI processing
  useEffect(() => {
    if (!isStreaming) return;
    const id = window.setInterval(() => {
      setSpinnerIdx((i) => (i + 1) % SPINNER_FRAMES.length);
    }, 100);
    return () => window.clearInterval(id);
  }, [isStreaming]);

  // Global Ctrl+K / Cmd+K shortcut + Esc close
  useEffect(() => {
    const onGlobalKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        onOpenChange(!isOpen);
      } else if (e.key === 'Escape' && isOpen) {
        // Avoid closing terminal if a modal/lightbox dialog above terminal is open
        const modalDialog = document.querySelector(
          '[role="dialog"][aria-modal="true"]:not([aria-label*="Terminal"])'
        );
        if (modalDialog) return;
        e.preventDefault();
        onOpenChange(false);
        triggerBtnRef.current?.focus();
      }
    };

    window.addEventListener('keydown', onGlobalKeyDown);
    return () => window.removeEventListener('keydown', onGlobalKeyDown);
  }, [isOpen, onOpenChange]);

  // Auto-focus terminal input on open
  useEffect(() => {
    if (isOpen) {
      const timer = window.setTimeout(() => {
        inputRef.current?.focus();
      }, 60);
      return () => window.clearTimeout(timer);
    }
  }, [isOpen]);

  // Auto-scroll output to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [entries, isStreaming]);

  // Cleanup spectrum timers on unmount
  useEffect(() => {
    return () => {
      spectrumTimerRef.current.forEach((t) => window.clearTimeout(t));
      abortControllerRef.current?.abort();
    };
  }, []);

  const appendEntry = useCallback((lines: TerminalOutputLine[], customId?: string) => {
    const id = customId || `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setEntries((prev) => [...prev, { id, lines }]);
    return id;
  }, []);

  const updateEntry = useCallback((id: string, lines: TerminalOutputLine[]) => {
    setEntries((prev) =>
      prev.map((entry) => (entry.id === id ? { ...entry, lines } : entry))
    );
  }, []);

  const runSpectrumSweep = useCallback(() => {
    spectrumTimerRef.current.forEach((t) => window.clearTimeout(t));
    spectrumTimerRef.current = [];
    const entryId = appendEntry(
      SPECTRUM_FRAMES[0].map((text) => ({ text, kind: 'sim' }))
    );

    if (prefersReduced) {
      updateEntry(
        entryId,
        SPECTRUM_FRAMES[SPECTRUM_FRAMES.length - 1].map((text) => ({
          text,
          kind: 'sim',
        }))
      );
      return;
    }

    SPECTRUM_FRAMES.slice(1).forEach((frame, idx) => {
      const t = window.setTimeout(() => {
        updateEntry(
          entryId,
          frame.map((text) => ({ text, kind: 'sim' }))
        );
      }, (idx + 1) * 380);
      spectrumTimerRef.current.push(t);
    });
  }, [appendEntry, prefersReduced, updateEntry]);

  const executeAction = useCallback(
    (action: TerminalAction | undefined) => {
      if (!action) return;
      switch (action.type) {
        case 'clear':
          setEntries([{ id: 'welcome-clear', lines: WELCOME_LINES }]);
          break;
        case 'exit':
          onOpenChange(false);
          triggerBtnRef.current?.focus();
          break;
        case 'set-lang':
          setLang(action.lang);
          break;
        case 'goto':
          onActionGoto(action.sectionId);
          break;
        case 'open-item':
          onActionOpenSlug(action.slug);
          break;
        case 'download-cv': {
          const link = document.createElement('a');
          link.href = profileData.cvUrl;
          link.download = 'CV-Muhammad-Ilman-Khakima.pdf';
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          break;
        }
        case 'scan-spectrum':
          runSpectrumSweep();
          break;
      }
    },
    [onActionGoto, onActionOpenSlug, onOpenChange, runSpectrumSweep, setLang]
  );

  const submitCommand = useCallback(
    async (raw: string) => {
      const trimmed = raw.trim().slice(0, 500);
      if (!trimmed || isStreaming) return;

      setInput('');
      pushHistory(trimmed);

      // Echo user command
      appendEntry([{ text: `ilman@rf-lab:~$ ${trimmed}`, kind: 'command' }]);

      // 1. Check local command + aliases + typo detection
      const cmdResult = parseTerminalCommand(trimmed, cmdHistory, lang);
      if (cmdResult.handled) {
        if (cmdResult.lines.length > 0) {
          appendEntry(cmdResult.lines);
        }
        executeAction(cmdResult.action);
        return;
      }

      // 2. Natural-language query -> AI endpoint with SSE + automatic offline fallback
      const replyId = appendEntry([
        { text: 'processing...', kind: 'muted' },
      ]);
      setIsStreaming(true);

      const nextHistory: ChatTurn[] = [
        ...chatHistory.slice(-8),
        { role: 'user', content: trimmed },
      ];

      const controller = new AbortController();
      abortControllerRef.current = controller;
      const timeoutId = window.setTimeout(() => controller.abort(), 20000);

      try {
        const res = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            messages: nextHistory,
            lang,
          }),
          signal: controller.signal,
        });

        clearTimeout(timeoutId);

        if (res.status === 429) {
          const data = (await res.json()) as { error?: string };
          const rateMsg =
            data.error ||
            'Batas permintaan AI tercapai. Gunakan perintah lokal (help, projects, skills) atau tunggu sebentar.';
          updateEntry(replyId, [{ text: `[RATE LIMIT] ${rateMsg}`, kind: 'error' }]);
          setIsStreaming(false);
          return;
        }

        const contentType = res.headers.get('content-type') || '';
        if (!res.ok || !contentType.includes('text/event-stream') || !res.body) {
          const offlineReply = matchLocalIntent(trimmed, lang);
          updateEntry(replyId, [
            { text: '[OFFLINE MODE] Mode AI tidak tersedia; menjawab dari indeks lokal:', kind: 'sim' },
            { text: offlineReply, kind: 'output' },
          ]);
          const nextTurns: ChatTurn[] = [
            ...nextHistory,
            { role: 'assistant', content: offlineReply },
          ];
          setChatHistory(nextTurns.slice(-10));
          setIsStreaming(false);
          return;
        }

        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let buffer = '';
        let accumulated = '';

        while (true) {
          const { value, done } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split('\n');
          buffer = lines.pop() ?? '';

          for (const line of lines) {
            const clean = line.trim();
            if (!clean.startsWith('data:')) continue;
            const payload = clean.slice(5).trim();
            if (payload === '[DONE]') continue;
            try {
              const parsed = JSON.parse(payload) as { text?: string };
              if (typeof parsed.text === 'string') {
                accumulated += parsed.text.replace(/[<>]/g, '');
                updateEntry(
                  replyId,
                  accumulated
                    .split('\n')
                    .map((t) => ({ text: t, kind: 'output' as const }))
                );
              }
            } catch {
              // Skip invalid chunk
            }
          }
        }

        const finalReply =
          accumulated.trim() || matchLocalIntent(trimmed, lang);
        updateEntry(
          replyId,
          finalReply.split('\n').map((t) => ({ text: t, kind: 'output' as const }))
        );
        const finalTurns: ChatTurn[] = [
          ...nextHistory,
          { role: 'assistant', content: finalReply },
        ];
        setChatHistory(finalTurns.slice(-10));
      } catch (err) {
        clearTimeout(timeoutId);
        if ((err as Error)?.name === 'AbortError') {
          updateEntry(replyId, [
            { text: '^C [dibatalkan atau timeout 20s — beralih ke mode offline]', kind: 'sim' },
            { text: matchLocalIntent(trimmed, lang), kind: 'output' },
          ]);
        } else {
          updateEntry(replyId, [
            { text: '[OFFLINE MODE] Koneksi gagal; menjawab dari indeks lokal:', kind: 'sim' },
            { text: matchLocalIntent(trimmed, lang), kind: 'output' },
          ]);
        }
      } finally {
        abortControllerRef.current = null;
        setIsStreaming(false);
      }
    },
    [
      appendEntry,
      chatHistory,
      cmdHistory,
      executeAction,
      isStreaming,
      lang,
      pushHistory,
      updateEntry,
    ]
  );

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    // Ctrl+L: Clear screen
    if (e.ctrlKey && e.key.toLowerCase() === 'l') {
      e.preventDefault();
      setEntries([{ id: 'welcome-clear', lines: WELCOME_LINES }]);
      return;
    }

    // Ctrl+C: Abort active AI stream or clear prompt line
    if (e.ctrlKey && e.key.toLowerCase() === 'c') {
      e.preventDefault();
      if (isStreaming && abortControllerRef.current) {
        abortControllerRef.current.abort();
      } else {
        appendEntry([{ text: `ilman@rf-lab:~$ ${input}^C`, kind: 'muted' }]);
        setInput('');
      }
      return;
    }

    // Tab: Autocomplete command / slug
    if (e.key === 'Tab') {
      e.preventDefault();
      const matches = getAutocompleteSuggestions(input);
      if (matches.length === 1) {
        setInput(matches[0]);
      } else if (matches.length > 1) {
        appendEntry([
          { text: `suggestions: ${matches.join('  ')}`, kind: 'muted' },
        ]);
      }
      return;
    }

    // ArrowUp / ArrowDown: History navigation
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (cmdHistory.length === 0) return;
      const nextCursor =
        historyCursor === -1
          ? cmdHistory.length - 1
          : Math.max(0, historyCursor - 1);
      setHistoryCursor(nextCursor);
      setInput(cmdHistory[nextCursor] ?? '');
      return;
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyCursor === -1) return;
      const nextCursor = historyCursor + 1;
      if (nextCursor >= cmdHistory.length) {
        setHistoryCursor(-1);
        setInput('');
      } else {
        setHistoryCursor(nextCursor);
        setInput(cmdHistory[nextCursor] ?? '');
      }
    }
  };

  const renderLineClass = (kind?: TerminalOutputLine['kind']) => {
    switch (kind) {
      case 'command':
        return 'text-[var(--cyan)] font-semibold';
      case 'accent':
        return 'text-[var(--sky)] font-semibold';
      case 'sim':
        return 'text-[var(--indigo)]';
      case 'error':
        return 'text-rose-400';
      case 'muted':
        return 'text-[var(--on-dark-2)]';
      default:
        return 'text-[var(--on-dark)]';
    }
  };

  return (
    <>
      {/* Floating Round Frosted Trigger Button (z-50) */}
      <button
        ref={triggerBtnRef}
        type="button"
        onClick={() => onOpenChange(!isOpen)}
        aria-expanded={isOpen}
        aria-controls="rf-ai-terminal"
        aria-label={isOpen ? 'Tutup Terminal AI' : 'Buka Terminal AI (Ctrl+K)'}
        className="fixed bottom-5 right-5 z-[50] flex h-14 w-14 items-center justify-center rounded-full border border-white/15 bg-[#0B0F17]/95 font-mono text-sm font-bold text-[#BAE6FD] shadow-[0_12px_32px_rgba(5,8,17,0.45)] backdrop-blur-xl transition-all duration-200 hover:scale-105 hover:border-[var(--sky)] hover:text-white active:scale-[0.98]"
      >
        <Terminal className="h-5 w-5" aria-hidden="true" />
      </button>

      {/* Terminal Window (z-60) */}
      {isOpen && (
        <motion.div
          id="rf-ai-terminal"
          role="dialog"
          aria-modal="false"
          aria-label="Terminal AI Interaktif Ilman RF-Lab"
          initial={prefersReduced ? false : { opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
          className={`fixed z-[60] flex flex-col overflow-hidden border border-white/15 bg-[#0B0F17]/95 text-[var(--on-dark)] backdrop-blur-xl shadow-2xl ${
            maximized
              ? 'inset-0 h-[100dvh] w-full sm:inset-6 sm:h-auto sm:w-auto sm:rounded-2xl'
              : 'inset-0 h-[100dvh] w-full sm:inset-auto sm:bottom-22 sm:right-5 sm:h-[600px] sm:w-[440px] sm:rounded-2xl'
          }`}
          style={{ transformOrigin: 'bottom right' }}
        >
          {/* Window Header: 3 dots (gray, sky, indigo), title, maximize & close */}
          <div className="flex shrink-0 items-center justify-between border-b border-white/10 bg-[#111827] px-4 py-3">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-slate-500" />
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--sky)]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--indigo)]" />
              </div>
              <span className="font-mono text-xs font-semibold text-[var(--on-dark)]">
                ilman@rf-lab:~
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              <span className="mr-1 rounded-[4px] border border-[var(--line-dark)] bg-[var(--night)] px-2 py-0.5 font-mono text-[12px] text-[var(--sky)] uppercase">
                {lang}
              </span>
              <button
                type="button"
                onClick={() => setMaximized((m) => !m)}
                aria-label={maximized ? 'Perkecil jendela terminal' : 'Perbesar jendela terminal'}
                className="hidden h-7 w-7 items-center justify-center rounded-[4px] text-[var(--on-dark-2)] transition-colors hover:bg-[var(--card-dark)] hover:text-[var(--sky)] sm:inline-flex"
              >
                {maximized ? (
                  <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </button>
              <button
                type="button"
                onClick={() => {
                  onOpenChange(false);
                  triggerBtnRef.current?.focus();
                }}
                aria-label="Tutup terminal"
                className="inline-flex h-7 w-7 items-center justify-center rounded-[4px] text-[var(--on-dark-2)] transition-colors hover:bg-[var(--card-dark)] hover:text-[var(--sky)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Suggestion Chips */}
          <div className="flex shrink-0 flex-wrap gap-1.5 border-b border-[var(--line-dark)] bg-[var(--night)] px-3 py-2">
            {SUGGESTION_CHIPS.map((chip) => (
              <button
                key={chip}
                type="button"
                disabled={isStreaming}
                onClick={() => submitCommand(chip)}
                className="rounded-full border border-[var(--line-dark)] bg-[var(--card-dark)] px-3 py-1 font-mono text-xs text-[#BAE6FD] transition-colors hover:border-[var(--sky)] hover:bg-[var(--sky)] hover:text-[var(--night)] disabled:opacity-50"
              >
                {chip}
              </button>
            ))}
          </div>

          {/* Scrollable Output Area */}
          <div
            ref={scrollRef}
            data-lenis-prevent
            onClick={() => inputRef.current?.focus()}
            className="rf-scrollbar type-terminal flex-1 space-y-2.5 overflow-y-auto px-4 py-3.5"
          >
            {entries.map((entry) => (
              <div key={entry.id} className="space-y-0.5">
                {entry.lines.map((line, idx) => (
                  <p
                    key={idx}
                    className={`whitespace-pre-wrap break-words ${renderLineClass(
                      line.kind
                    )}`}
                  >
                    {line.text}
                  </p>
                ))}
              </div>
            ))}

            {isStreaming && (
              <div className="font-mono text-xs text-[var(--cyan)]">
                [{SPINNER_FRAMES[spinnerIdx]}] processing...
              </div>
            )}
          </div>

          {/* Bottom Sticky Prompt + AI Disclosure */}
          <div className="shrink-0 border-t border-[var(--line-dark)] bg-[var(--navy)] px-3.5 py-2.5">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                submitCommand(input);
              }}
              className="flex items-center gap-2"
            >
              <label
                htmlFor="rf-terminal-input"
                className="shrink-0 font-mono text-xs font-semibold text-[var(--cyan)] sm:text-[13px]"
              >
                ilman@rf-lab:~$
              </label>
              <input
                id="rf-terminal-input"
                ref={inputRef}
                type="text"
                maxLength={500}
                autoComplete="off"
                spellCheck={false}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="ketik perintah atau tanya AI..."
                aria-label="Input perintah atau pertanyaan Terminal AI"
                className="type-terminal min-w-0 flex-1 bg-transparent text-[var(--on-dark)] placeholder:text-[var(--on-dark-2)]/60 focus:outline-none"
              />
              {!input && !isStreaming && (
                <span
                  aria-hidden="true"
                  className="animate-terminal-cursor h-4 w-2 shrink-0 bg-[var(--sky)]"
                />
              )}
              <button
                type="submit"
                disabled={isStreaming || !input.trim()}
                className="rounded-full border border-[var(--line-dark)] bg-[var(--card-dark)] px-3.5 py-1 font-mono text-xs font-semibold text-[#BAE6FD] transition-colors hover:border-[var(--sky)] disabled:opacity-40"
              >
                RUN
              </button>
            </form>
            <div className="mt-1.5 flex items-center justify-between font-mono text-[12px] text-[var(--on-dark-2)]">
              <span>Pertanyaan bebas diproses asisten AI (fallback lokal aktif).</span>
              <span className="hidden sm:inline">Tab • Ctrl+L • Esc</span>
            </div>
          </div>
        </motion.div>
      )}
    </>
  );
}
