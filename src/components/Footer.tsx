import { ArrowUp } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/data';
import { Magnetic } from './ui/Magnetic';
import { SocialLinks } from './ui/SocialLinks';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-black/10 py-12 dark:border-[#1c2130]/75">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="font-display text-lg font-semibold text-[#0E1320] dark:text-[#e9edf7]">
              Srujana<span className="text-[#5b8cff]">.</span>
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-[#99a1b6]">
              {PROFILE.roleTitle}
            </p>
            <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-xs font-medium text-slate-500 transition-colors hover:text-[#0E1320] dark:text-[#99a1b6] dark:hover:text-[#e9edf7]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <SocialLinks compact />
            <Magnetic strength={0.22}>
              <button
                type="button"
                onClick={scrollToTop}
                aria-label="Back to top"
                data-cursor="Top"
                className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-black/[0.03] px-4 py-2 text-xs font-medium text-slate-700 transition-colors hover:border-[#5b8cff]/50 hover:text-[#0E1320] dark:border-[#1c2130] dark:bg-white/[0.03] dark:text-[#e9edf7]"
              >
                Back to top
                <ArrowUp className="h-3.5 w-3.5 text-[#5b8cff]" />
              </button>
            </Magnetic>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-black/10 pt-6 text-[11px] text-slate-500 sm:flex-row sm:items-center dark:border-[#1c2130]/75 dark:text-[#6d748a]">
          <p>Designed &amp; Built by Majeti Lakshmi Srujana.</p>
          <p className="font-mono uppercase tracking-[0.18em]">
            © {new Date().getFullYear()} {PROFILE.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
