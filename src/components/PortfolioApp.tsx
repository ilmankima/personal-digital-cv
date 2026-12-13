'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Lenis from 'lenis';
import { allPortfolioItems } from '@/data/portfolioData';
import type { PortfolioItem } from '@/types/portfolio';
import { LanguageProvider } from '@/components/LanguageContext';
import { Preloader } from '@/components/layout/Preloader';
import { Navbar } from '@/components/layout/Navbar';
import { SectionRail } from '@/components/layout/SectionRail';
import { Hero } from '@/components/sections/Hero';
import { Marquee } from '@/components/sections/Marquee';
import { About } from '@/components/sections/About';
import { Projects } from '@/components/sections/Projects';
import { Experience } from '@/components/sections/Experience';
import { AwardsCredentials } from '@/components/sections/AwardsCredentials';
import { TechStack } from '@/components/sections/TechStack';
import { Expertise } from '@/components/sections/Expertise';
import { ContactFooter } from '@/components/sections/ContactFooter';
import { DocumentationModal } from '@/components/modal/DocumentationModal';
import { TerminalWidget } from '@/components/terminal/TerminalWidget';
import { CustomCursor } from '@/components/ui/CustomCursor';
import { NoiseOverlay } from '@/components/ui/NoiseOverlay';
import { Toast } from '@/components/ui/Toast';

export function PortfolioApp() {
  const [activeModalItem, setActiveModalItem] = useState<PortfolioItem | null>(
    null
  );
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const lenisRef = useRef<Lenis | null>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  // Initialize Lenis smooth scroll unless reduced-motion is active
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const lenis = new Lenis({
      duration: 0.75,
      lerp: 0.14,
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Pause/resume Lenis while Documentation Modal is open
  useEffect(() => {
    if (activeModalItem) {
      lenisRef.current?.stop();
    } else {
      lenisRef.current?.start();
    }
  }, [activeModalItem]);

  // Listen to browser Back button to close project modal cleanly
  useEffect(() => {
    const onPopState = () => {
      if (window.location.pathname === '/' || !window.location.pathname.startsWith('/projects/')) {
        setActiveModalItem(null);
        lastTriggerRef.current?.focus();
      } else {
        const slug = window.location.pathname.replace('/projects/', '').trim();
        const found = allPortfolioItems.find((i) => i.slug === slug);
        if (found) setActiveModalItem(found);
      }
    };

    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2600);
  }, []);

  const openModalForItem = useCallback(
    (item: PortfolioItem, triggerEl: HTMLElement | null) => {
      if (triggerEl) lastTriggerRef.current = triggerEl;
      setActiveModalItem(item);
      if (item.kind === 'project') {
        window.history.pushState(
          { modalSlug: item.slug },
          '',
          `/projects/${item.slug}`
        );
      }
    },
    []
  );

  const selectModalItem = useCallback((nextItem: PortfolioItem) => {
    setActiveModalItem(nextItem);
    if (nextItem.kind === 'project') {
      window.history.replaceState(
        { modalSlug: nextItem.slug },
        '',
        `/projects/${nextItem.slug}`
      );
    } else if (window.location.pathname.startsWith('/projects/')) {
      window.history.replaceState(null, '', '/');
    }
  }, []);

  const closeModal = useCallback(() => {
    setActiveModalItem(null);
    if (window.location.pathname.startsWith('/projects/')) {
      window.history.replaceState(null, '', '/');
    }
    const trigger = lastTriggerRef.current;
    if (trigger) {
      window.setTimeout(() => trigger.focus(), 20);
    }
  }, []);

  const handleGotoSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (!el) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
  }, []);

  const handleOpenBySlug = useCallback(
    (slug: string) => {
      const found = allPortfolioItems.find((i) => i.slug === slug);
      if (found) {
        openModalForItem(found, document.activeElement as HTMLElement | null);
      }
    },
    [openModalForItem]
  );

  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <div className="overflow-x-clip">
          <NoiseOverlay />
        <CustomCursor />
        <Preloader />
        <Navbar />
        <SectionRail />

        <main id="main-content">
          <Hero onOpenTerminal={() => setTerminalOpen(true)} />
          <Marquee />
          <About />
          <Projects onOpenProject={openModalForItem} />
          <Experience onOpenItem={openModalForItem} />
          <AwardsCredentials onOpenItem={openModalForItem} />
          <TechStack />
          <Expertise />
        </main>

        <ContactFooter
          onToast={showToast}
          onOpenTerminal={() => setTerminalOpen(true)}
        />

        <DocumentationModal
          item={activeModalItem}
          onClose={closeModal}
          onSelectItem={selectModalItem}
        />

        <TerminalWidget
          isOpen={terminalOpen}
          onOpenChange={setTerminalOpen}
          onActionGoto={handleGotoSection}
          onActionOpenSlug={handleOpenBySlug}
        />

        <Toast message={toastMessage} />
        </div>
      </LanguageProvider>
    </MotionConfig>
  );
}
