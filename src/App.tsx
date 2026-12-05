import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import { Info, X } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { Footer } from './components/Footer';
import { CommandPalette } from './components/ui/CommandPalette';
import { CustomCursor } from './components/ui/CustomCursor';
import { ScrollProgress } from './components/ui/ScrollProgress';
import { usePointerAndMotionCapabilities } from './hooks/usePointerAndMotionCapabilities';
import { useTheme } from './hooks/useTheme';

// Code-split below-the-fold sections for faster initial load
const SkillsSection = lazy(() =>
  import('./components/SkillsSection').then((m) => ({ default: m.SkillsSection }))
);
const ExperienceSection = lazy(() =>
  import('./components/ExperienceSection').then((m) => ({
    default: m.ExperienceSection,
  }))
);
const ProjectsSection = lazy(() =>
  import('./components/ProjectsSection').then((m) => ({
    default: m.ProjectsSection,
  }))
);
const CredentialsSection = lazy(() =>
  import('./components/CredentialsSection').then((m) => ({
    default: m.CredentialsSection,
  }))
);
const ContactSection = lazy(() =>
  import('./components/ContactSection').then((m) => ({
    default: m.ContactSection,
  }))
);

function SectionFallback() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8" aria-hidden="true">
      <div className="h-48 animate-pulse rounded-[20px] bg-black/5 dark:bg-white/5" />
    </div>
  );
}

export function App() {
  const { theme, toggleTheme } = useTheme();
  const { enableRichHover, prefersReducedMotion } =
    usePointerAndMotionCapabilities();
  const [notice, setNotice] = useState<string | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [mouseSpotlight, setMouseSpotlight] = useState({ x: 0, y: 0, active: false });

  const showNotice = useCallback((message: string) => {
    setNotice(message);
  }, []);

  useEffect(() => {
    if (!notice) return;
    const id = window.setTimeout(() => setNotice(null), 4200);
    return () => window.clearTimeout(id);
  }, [notice]);

  // Global Cmd/Ctrl + K shortcut for Command Palette
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Global mouse-following subtle radial glow matching reference background
  useEffect(() => {
    if (!enableRichHover) return;
    const onMove = (e: MouseEvent) => {
      setMouseSpotlight({ x: e.clientX, y: e.clientY, active: true });
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [enableRichHover]);

  // Initialize Lenis smooth scroll unless reduced motion is preferred
  useEffect(() => {
    if (prefersReducedMotion) return;

    let rafId = 0;
    let destroyed = false;
    let lenisInstance: { raf: (t: number) => void; destroy: () => void } | null =
      null;

    import('lenis').then(({ default: Lenis }) => {
      if (destroyed) return;
      const lenis = new Lenis({
        duration: 1.05,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });
      lenisInstance = lenis;

      const raf = (time: number) => {
        lenis.raf(time);
        rafId = requestAnimationFrame(raf);
      };
      rafId = requestAnimationFrame(raf);
    });

    return () => {
      destroyed = true;
      cancelAnimationFrame(rafId);
      lenisInstance?.destroy();
    };
  }, [prefersReducedMotion]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#F7F8FC] text-[#0E1320] transition-colors duration-300 dark:bg-[#06070b] dark:text-[#e9edf7]">
        {/* Skip to content link for keyboard users */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:rounded-lg focus:bg-[#0b0e17] focus:px-4 focus:py-2 focus:text-xs focus:font-medium focus:text-white"
        >
          Skip to main content
        </a>

        {/* Layered Reference Background System */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
        >
          <div className="hidden dark:block dark:absolute dark:inset-0 dark:bg-[radial-gradient(120%_80%_at_50%_-20%,#101528_0%,#080a11_45%,#06070b_100%)]" />
          <div className="grid-overlay absolute inset-0 opacity-80" />

          {/* Ambient Floating Orbs */}
          <div className="animate-float-slow absolute -top-40 left-[8%] h-[34rem] w-[34rem] rounded-full bg-[#5b8cff]/12 blur-[130px]" />
          <div
            className="animate-float-slow absolute top-[18%] -right-[8%] h-[30rem] w-[30rem] rounded-full bg-[#8b5cf6]/12 blur-[140px]"
            style={{ animationDelay: '-2.5s' }}
          />
          <div
            className="animate-float-slow absolute -bottom-[12%] left-[32%] h-[26rem] w-[26rem] rounded-full bg-[#22d3ee]/10 blur-[150px]"
            style={{ animationDelay: '-4s' }}
          />

          {/* Interactive Global Mouse Spotlight */}
          {enableRichHover && mouseSpotlight.active ? (
            <div
              className="absolute inset-0"
              style={{
                background: `radial-gradient(520px at ${mouseSpotlight.x}px ${mouseSpotlight.y}px, rgba(91,140,255,0.09), rgba(139,92,246,0.05) 42%, transparent 72%)`,
              }}
            />
          ) : null}

          <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-[#F7F8FC] to-transparent dark:from-[#06070b]" />
        </div>

        <ScrollProgress />
        <CustomCursor />
        <Navbar
          theme={theme}
          onToggleTheme={toggleTheme}
          onOpenCommandPalette={() => setPaletteOpen(true)}
        />

        <CommandPalette
          open={paletteOpen}
          onClose={() => setPaletteOpen(false)}
          theme={theme}
          onToggleTheme={toggleTheme}
          onNotice={showNotice}
        />

        <main id="main-content">
          <HeroSection />
          <AboutSection />

          <Suspense fallback={<SectionFallback />}>
            <SkillsSection />
            <ExperienceSection />
            <ProjectsSection onPlaceholderNotice={showNotice} />
            <CredentialsSection />
            <ContactSection />
          </Suspense>
        </main>

        <Footer />

        {/* Placeholder / Action feedback toast */}
        <AnimatePresence>
          {notice ? (
            <motion.div
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              className="panel fixed right-4 bottom-5 left-4 z-[95] mx-auto flex max-w-md items-center justify-between gap-3 rounded-xl border-[#5b8cff]/40 px-4 py-3 text-xs shadow-xl sm:left-auto"
            >
              <div className="flex items-center gap-2.5 text-slate-700 dark:text-[#e9edf7]">
                <Info className="h-4 w-4 shrink-0 text-[#5b8cff]" />
                <span>{notice}</span>
              </div>
              <button
                type="button"
                onClick={() => setNotice(null)}
                aria-label="Dismiss notification"
                className="rounded-md p-1 text-slate-400 hover:text-slate-700 dark:hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}

export default App;
