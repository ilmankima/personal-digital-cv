'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, Send, Terminal } from 'lucide-react';
import { profileData, projectItems } from '@/data/portfolioData';
import { Reveal } from '@/components/ui/Reveal';
import { useSiteLang } from '@/components/LanguageContext';
import { getUiStrings } from '@/data/translations';

interface ContactFooterProps {
  onToast: (message: string) => void;
  onOpenTerminal: () => void;
}

type FormStatus = 'idle' | 'sending' | 'success' | 'error';

function WhatsAppIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <path d="M21 11.5a8.5 8.5 0 0 1-12.56 7.47L3 20.5l1.58-5.16A8.5 8.5 0 1 1 21 11.5Z" />
      <path d="M9.5 9.2c.2-.5.6-.5.8-.5h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.4.5c.5.9 1.3 1.7 2.2 2.2l.5-.4c.2-.2.4-.2.6-.1l1.6.7c.3.1.4.3.4.5v.5c0 .2 0 .6-.5.8-.6.3-1.8.4-3.6-.5-1.8-.9-3.2-2.3-4.1-4.1-.9-1.8-.8-3-.5-3.6Z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M8 11v5" />
      <path d="M8 8v.01" />
      <path d="M12 16v-5" />
      <path d="M16 16v-3a2 2 0 0 0-4 0" />
    </svg>
  );
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function ContactFooter({ onToast, onOpenTerminal }: ContactFooterProps) {
  const { lang } = useSiteLang();
  const t = getUiStrings(lang);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState('');
  const [copied, setCopied] = useState(false);

  const [status, setStatus] = useState<FormStatus>('idle');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const formStartRef = useRef<number>(0);

  useEffect(() => {
    formStartRef.current = Date.now();
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopied(true);
      onToast(lang === 'en' ? 'Email copied!' : 'Email copied!');
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      onToast(`${profileData.email}`);
    }
  };

  const validateClient = (): Record<string, string> => {
    const errors: Record<string, string> = {};
    if (name.trim().length < 2) errors.name = t.contact.errName;
    if (!EMAIL_PATTERN.test(email.trim())) errors.email = t.contact.errEmail;
    if (subject.trim().length < 3) errors.subject = t.contact.errSubject;
    if (message.trim().length < 10) errors.message = t.contact.errMessage;
    return errors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const clientErrors = validateClient();
    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      setStatus('error');
      setStatusMessage(t.contact.errFix);
      return;
    }

    setFieldErrors({});
    setStatus('sending');
    setStatusMessage(null);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim(),
          message: message.trim(),
          website,
          startedAt: formStartRef.current,
        }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        message?: string;
        fieldErrors?: Record<string, string>;
      };

      if (!res.ok) {
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        setStatus('error');
        setStatusMessage(
          data.error ||
            (lang === 'en'
              ? 'Submission failed. Your inputs are preserved—please try again.'
              : 'Pengiriman gagal. Isian Anda tetap tersimpan—coba lagi.')
        );
        return;
      }

      setStatus('success');
      setStatusMessage(
        data.message ||
          (lang === 'en'
            ? 'Message sent! Thank you for reaching out.'
            : 'Pesan berhasil dikirim! Terima kasih telah menghubungi.')
      );
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
      formStartRef.current = Date.now();
    } catch {
      setStatus('error');
      setStatusMessage(
        lang === 'en'
          ? 'Network error. Your message was kept—please retry.'
          : 'Koneksi terganggu. Isian Anda tidak dihapus—silakan coba kirim kembali.'
      );
    }
  };

  return (
    <footer
      id="contact"
      className="border-t border-[var(--line)] bg-gradient-to-b from-[var(--paper)] via-[#EFF5FC] to-[#E6EFFA] px-5 pt-20 pb-10 text-[var(--ink)] sm:px-8 lg:px-12 lg:pt-[120px] lg:pb-12"
    >
      <div className="mx-auto max-w-[1320px] space-y-12">
        {/* Top Editorial Header */}
        <Reveal className="flex flex-col justify-between gap-6 border-b border-[var(--line)] pb-10 lg:flex-row lg:items-end">
          <div>
            <div className="type-label-mono text-[var(--blue-deep)]">
              {t.contact.label}
            </div>
            <h2 className="type-section-title mt-3 text-[var(--ink)]">
              {t.contact.titlePart1}{' '}
              <span className="italic text-[var(--blue-deep)]">
                {t.contact.titlePart2}
              </span>
            </h2>
            <p className="type-body mt-4 max-w-[560px] text-[var(--ink-2)]">
              {t.contact.desc}
            </p>
          </div>

          <div className="glass-pill inline-flex w-fit items-center gap-2.5 rounded-full px-4 py-2 font-mono text-xs font-semibold tracking-wider text-[var(--blue-deep)]">
            <span
              aria-hidden="true"
              className="animate-pulse-sky h-2.5 w-2.5 rounded-full bg-[var(--cyan)]"
            />
            <span>SYS.STATUS: ONLINE</span>
          </div>
        </Reveal>

        {/* Main 2-Column Modern Bento Layout */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-12">
          <div className="space-y-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <a
                href={`mailto:${profileData.email}`}
                className="glass-pill group flex flex-col justify-between rounded-2xl p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--sky)]"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E0F2FE] text-[var(--blue-deep)]">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-[var(--ink-2)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--blue-deep)]"
                    aria-hidden="true"
                  />
                </div>
                <div className="mt-4">
                  <div className="font-mono text-xs font-semibold text-[var(--ink-2)] uppercase">
                    Email
                  </div>
                  <div className="mt-0.5 truncate text-sm font-bold text-[var(--ink)]">
                    {profileData.email}
                  </div>
                </div>
              </a>

              <a
                href="https://github.com/ilmankima"
                target="_blank"
                rel="noopener noreferrer"
                className="glass-pill group flex flex-col justify-between rounded-2xl p-5 text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--sky)] active:scale-[0.98]"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E0F2FE] text-[var(--blue-deep)]">
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="h-4 w-4"
                      aria-hidden="true"
                    >
                      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                    </svg>
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-[var(--ink-2)] transition-transform duration-300 group-hover:rotate-45 group-hover:text-[var(--blue-deep)]"
                    aria-hidden="true"
                  />
                </div>
                <div className="mt-4">
                  <div className="font-mono text-xs font-semibold text-[var(--ink-2)] uppercase">
                    GitHub
                  </div>
                  <div className="mt-0.5 truncate text-sm font-bold text-[var(--ink)]">
                    github.com/ilmankima
                  </div>
                </div>
              </a>

              <a
                href={profileData.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-pill group flex flex-col justify-between rounded-2xl p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--sky)]"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E0F2FE] text-[var(--blue-deep)]">
                    <WhatsAppIcon />
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-[var(--ink-2)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--blue-deep)]"
                    aria-hidden="true"
                  />
                </div>
                <div className="mt-4">
                  <div className="font-mono text-xs font-semibold text-[var(--ink-2)] uppercase">
                    WhatsApp
                  </div>
                  <div className="mt-0.5 text-sm font-bold text-[var(--ink)]">
                    {profileData.whatsappDisplay}
                  </div>
                </div>
              </a>

              <a
                href={profileData.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-pill group flex flex-col justify-between rounded-2xl p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--sky)]"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E0F2FE] text-[var(--blue-deep)]">
                    <LinkedInIcon />
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-[var(--ink-2)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--blue-deep)]"
                    aria-hidden="true"
                  />
                </div>
                <div className="mt-4">
                  <div className="font-mono text-xs font-semibold text-[var(--ink-2)] uppercase">
                    LinkedIn
                  </div>
                  <div className="mt-0.5 truncate text-sm font-bold text-[var(--ink)]">
                    /in/muhammadilmankhakima
                  </div>
                </div>
              </a>
            </div>

            <div className="glass-pill grid grid-cols-1 gap-6 rounded-2xl p-6 sm:grid-cols-2">
              <div>
                <h3 className="font-mono text-xs font-semibold tracking-widest text-[var(--blue-deep)] uppercase">
                  {t.contact.sitemapSections}
                </h3>
                <ul className="mt-3.5 space-y-2 text-sm text-[var(--ink-2)]">
                  {[
                    { href: '#hero', label: `00. ${t.nav.railLabels.hero}` },
                    { href: '#about', label: `01. ${t.nav.about}` },
                    { href: '#projects', label: `02. ${t.nav.projects}` },
                    { href: '#experience', label: `03. ${t.nav.experience}` },
                    { href: '#awards', label: `04. ${t.nav.awards}` },
                    { href: '#skills', label: `05. ${t.nav.skills}` },
                    { href: '#expertise', label: `06. ${t.nav.railLabels.expertise}` },
                  ].map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        className="font-medium transition-colors hover:text-[var(--blue-deep)]"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-mono text-xs font-semibold tracking-widest text-[var(--blue-deep)] uppercase">
                  {t.contact.sitemapCases}
                </h3>
                <ul className="mt-3.5 space-y-2 text-sm text-[var(--ink-2)]">
                  {projectItems.map((proj) => (
                    <li key={proj.id}>
                      <a
                        href={`/projects/${proj.slug}`}
                        className="line-clamp-1 font-medium transition-colors hover:text-[var(--blue-deep)]"
                      >
                        /projects/{proj.slug}
                      </a>
                    </li>
                  ))}
                  <li>
                    <a
                      href={profileData.cvUrl}
                      download
                      className="font-medium transition-colors hover:text-[var(--blue-deep)]"
                    >
                      Download CV (PDF)
                    </a>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={onOpenTerminal}
                      className="inline-flex items-center gap-1.5 font-semibold text-[var(--blue-deep)] transition-colors hover:text-[var(--ink)]"
                    >
                      <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t.contact.openTerminal}</span>
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="space-y-5 rounded-3xl border border-[var(--line)] bg-white/95 p-6 shadow-[0_18px_50px_rgba(51,65,85,0.08)] backdrop-blur-md sm:p-8"
          >
            <div className="flex items-center justify-between border-b border-[var(--line)] pb-4">
              <div>
                <div className="font-mono text-xs font-semibold tracking-wider text-[var(--blue-deep)] uppercase">
                  {t.contact.formTag}
                </div>
                <h3 className="mt-1 text-lg font-bold text-[var(--ink)]">
                  {t.contact.formHeading}
                </h3>
              </div>
              <span className="rounded-full bg-[var(--panel)] px-3 py-1 font-mono text-xs font-medium text-[var(--ink-2)]">
                {t.contact.formResponse}
              </span>
            </div>

            <div className="hidden" aria-hidden="true">
              <label htmlFor="contact-website">Website</label>
              <input
                id="contact-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block font-mono text-xs font-semibold text-[var(--ink)]"
                >
                  {t.contact.nameLabel}
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t.contact.namePh}
                  aria-invalid={Boolean(fieldErrors.name)}
                  aria-describedby={fieldErrors.name ? 'err-name' : undefined}
                  className="h-11 w-full rounded-xl border border-[var(--line)] bg-[var(--paper)] px-4 text-sm text-[var(--ink)] placeholder:text-[var(--ink-2)]/60 focus:border-[var(--blue-deep)] focus:bg-white"
                />
                {fieldErrors.name && (
                  <p id="err-name" className="mt-1.5 text-xs text-rose-600">
                    {fieldErrors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block font-mono text-xs font-semibold text-[var(--ink)]"
                >
                  {t.contact.emailLabel}
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nama@domain.com"
                  aria-invalid={Boolean(fieldErrors.email)}
                  aria-describedby={fieldErrors.email ? 'err-email' : undefined}
                  className="h-11 w-full rounded-xl border border-[var(--line)] bg-[var(--paper)] px-4 text-sm text-[var(--ink)] placeholder:text-[var(--ink-2)]/60 focus:border-[var(--blue-deep)] focus:bg-white"
                />
                {fieldErrors.email && (
                  <p id="err-email" className="mt-1.5 text-xs text-rose-600">
                    {fieldErrors.email}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="mb-1.5 block font-mono text-xs font-semibold text-[var(--ink)]"
              >
                {t.contact.subjectLabel}
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder={t.contact.subjectPh}
                aria-invalid={Boolean(fieldErrors.subject)}
                aria-describedby={fieldErrors.subject ? 'err-subject' : undefined}
                className="h-11 w-full rounded-xl border border-[var(--line)] bg-[var(--paper)] px-4 text-sm text-[var(--ink)] placeholder:text-[var(--ink-2)]/60 focus:border-[var(--blue-deep)] focus:bg-white"
              />
              {fieldErrors.subject && (
                <p id="err-subject" className="mt-1.5 text-xs text-rose-600">
                  {fieldErrors.subject}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-1.5 block font-mono text-xs font-semibold text-[var(--ink)]"
              >
                {t.contact.messageLabel}
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={t.contact.messagePh}
                aria-invalid={Boolean(fieldErrors.message)}
                aria-describedby={fieldErrors.message ? 'err-message' : undefined}
                className="w-full rounded-xl border border-[var(--line)] bg-[var(--paper)] p-4 text-sm text-[var(--ink)] placeholder:text-[var(--ink-2)]/60 focus:border-[var(--blue-deep)] focus:bg-white"
              />
              {fieldErrors.message && (
                <p id="err-message" className="mt-1.5 text-xs text-rose-600">
                  {fieldErrors.message}
                </p>
              )}
            </div>

            {statusMessage && (
              <div
                role="status"
                aria-live="polite"
                className={`rounded-xl border p-3.5 text-xs leading-relaxed ${
                  status === 'success'
                    ? 'border-[#BAE6FD] bg-[#F0F9FF] text-[var(--blue-deep)]'
                    : 'border-rose-300 bg-rose-50 text-rose-700'
                }`}
              >
                {statusMessage}
              </div>
            )}

            <button
              type="submit"
              disabled={status === 'sending'}
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[var(--ink)] px-6 font-mono text-xs font-semibold tracking-wider text-white uppercase shadow-[var(--shadow)] transition-colors hover:bg-[var(--blue-deep)] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>
                {status === 'sending' ? t.contact.submitSending : t.contact.submitIdle}
              </span>
            </button>
          </form>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 rounded-2xl bg-[var(--night)] px-6 py-5 font-mono text-xs text-[var(--on-dark-2)] sm:flex-row sm:items-center">
          <span>{profileData.footerCopyright}</span>
          <span className="text-[#BAE6FD]">RF · NETWORK · AIoT</span>
        </div>
      </div>
    </footer>
  );
}
