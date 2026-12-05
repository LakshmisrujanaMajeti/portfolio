import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Command, Menu, Moon, Sun, X } from 'lucide-react';
import { NAV_LINKS } from '../data/data';
import { ThemeMode } from '../hooks/useTheme';
import { Magnetic } from './ui/Magnetic';
import { ScrambleSlideText } from './ui/KineticText';

interface NavbarProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenCommandPalette: () => void;
}

export function Navbar({
  theme,
  onToggleTheme,
  onOpenCommandPalette,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-black/10 bg-[#F7F8FC]/80 backdrop-blur-xl dark:border-[#1c2130]/75 dark:bg-[#06070b]/75'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-[72px] w-full max-w-6xl items-center justify-between px-6 sm:px-8"
      >
        <Magnetic strength={0.2}>
          <a
            href="#hero"
            data-cursor="Top"
            className="group flex items-center gap-2.5 text-sm font-semibold tracking-tight text-[#0E1320] dark:text-[#e9edf7]"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-black/10 bg-black/[0.04] font-display text-xs font-bold dark:border-[#1c2130] dark:bg-white/[0.04]">
              <span className="gradient-text">MLS</span>
            </span>
            <span className="font-display text-[15px] font-semibold">
              Srujana<span className="text-[#5b8cff]">.</span>
            </span>
          </a>
        </Magnetic>

        {/* Center Links */}
        <ul className="hidden items-center gap-1 lg:flex">
          <li>
            <Magnetic strength={0.16}>
              <a
                href="#hero"
                data-cursor="Go"
                className="group relative inline-flex px-3 py-2 text-[13.5px] font-medium text-slate-600 transition-colors hover:text-[#0E1320] dark:text-[#99a1b6] dark:hover:text-[#e9edf7]"
              >
                <ScrambleSlideText text="Home" scramble />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3 bottom-1 left-3 h-[1.5px] origin-left scale-x-0 bg-gradient-to-r from-[#5b8cff] via-[#8b5cf6] to-transparent transition-transform duration-300 ease-out group-hover:scale-x-100"
                />
              </a>
            </Magnetic>
          </li>
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Magnetic strength={0.16}>
                <a
                  href={link.href}
                  data-cursor="Go"
                  className="group relative inline-flex px-3 py-2 text-[13.5px] font-medium text-slate-600 transition-colors hover:text-[#0E1320] dark:text-[#99a1b6] dark:hover:text-[#e9edf7]"
                >
                  <ScrambleSlideText text={link.label} scramble />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-3 bottom-1 left-3 h-[1.5px] origin-left scale-x-0 bg-gradient-to-r from-[#5b8cff] via-[#8b5cf6] to-transparent transition-transform duration-300 ease-out group-hover:scale-x-100"
                  />
                </a>
              </Magnetic>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Magnetic strength={0.18}>
            <button
              type="button"
              onClick={onOpenCommandPalette}
              aria-label="Open quick command palette"
              data-cursor="Search"
              className="hidden h-9 items-center gap-1.5 rounded-full border border-black/10 bg-black/[0.03] px-3 text-xs font-medium text-slate-600 transition-colors hover:border-[#5b8cff]/50 hover:text-[#0E1320] sm:inline-flex dark:border-[#1c2130] dark:bg-white/[0.03] dark:text-[#99a1b6] dark:hover:text-[#e9edf7]"
            >
              <Command className="h-3.5 w-3.5 text-[#5b8cff]" />
              <span className="font-mono text-[11px]">K</span>
            </button>
          </Magnetic>

          <Magnetic strength={0.22}>
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              aria-pressed={theme === 'light'}
              data-cursor={theme === 'dark' ? 'Light' : 'Dark'}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-black/10 bg-black/[0.03] text-slate-700 transition-colors hover:border-[#5b8cff]/50 dark:border-[#1c2130] dark:bg-white/[0.03] dark:text-[#e9edf7]"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={theme}
                  initial={{ rotate: -45, opacity: 0, scale: 0.7 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 45, opacity: 0, scale: 0.7 }}
                  transition={{ duration: 0.2 }}
                >
                  {theme === 'dark' ? (
                    <Sun className="h-4 w-4 text-[#22d3ee]" />
                  ) : (
                    <Moon className="h-4 w-4 text-[#5b8cff]" />
                  )}
                </motion.span>
              </AnimatePresence>
            </button>
          </Magnetic>

          <Magnetic strength={0.18}>
            <a
              href="#contact"
              data-cursor="Mail"
              className="hidden items-center gap-1.5 rounded-full border border-black/10 bg-black/[0.04] px-4 py-2 text-[13px] font-medium text-[#0E1320] transition-all hover:border-[#5b8cff]/50 sm:inline-flex dark:border-[#1c2130] dark:bg-white/[0.04] dark:text-[#e9edf7] dark:hover:border-white/25 dark:hover:bg-white/[0.08]"
            >
              Let&apos;s talk
              <ArrowUpRight className="h-3.5 w-3.5 text-[#5b8cff]" />
            </a>
          </Magnetic>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-black/10 bg-black/[0.03] text-slate-700 lg:hidden dark:border-[#1c2130] dark:bg-white/[0.03] dark:text-[#e9edf7]"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="panel mx-4 mt-2 rounded-2xl p-4 shadow-2xl lg:hidden"
          >
            <ul className="flex flex-col gap-1">
              {[{ label: 'Home', href: '#hero' }, ...NAV_LINKS].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-xl px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-black/5 dark:text-[#e9edf7] dark:hover:bg-white/5"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
