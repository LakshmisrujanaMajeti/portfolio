import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Command,
  Copy,
  ExternalLink,
  Moon,
  Search,
  Sun,
  X,
} from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../../data/data';
import { ThemeMode } from '../../hooks/useTheme';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onNotice: (msg: string) => void;
}

interface PaletteAction {
  id: string;
  label: string;
  group: 'Navigate' | 'Quick Actions';
  hint?: string;
  run: () => void;
  icon: typeof ArrowRight;
}

export function CommandPalette({
  open,
  onClose,
  theme,
  onToggleTheme,
  onNotice,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!open) setQuery('');
  }, [open]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const actions = useMemo<PaletteAction[]>(() => {
    const navItems: PaletteAction[] = NAV_LINKS.map((link) => ({
      id: `nav-${link.href}`,
      label: `Jump to ${link.label}`,
      group: 'Navigate',
      hint: link.href,
      icon: ArrowRight,
      run: () => {
        const el = document.querySelector(link.href);
        el?.scrollIntoView({ behavior: 'smooth' });
        onClose();
      },
    }));

    const quickItems: PaletteAction[] = [
      {
        id: 'copy-email',
        label: `Copy email (${PROFILE.email})`,
        group: 'Quick Actions',
        hint: 'Clipboard',
        icon: Copy,
        run: async () => {
          try {
            await navigator.clipboard.writeText(PROFILE.email);
            onNotice(`Copied ${PROFILE.email} to clipboard.`);
          } catch {
            onNotice(`Email: ${PROFILE.email}`);
          }
          onClose();
        },
      },
      {
        id: 'toggle-theme',
        label: `Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Theme`,
        group: 'Quick Actions',
        hint: 'Theme',
        icon: theme === 'dark' ? Sun : Moon,
        run: () => {
          onToggleTheme();
          onClose();
        },
      },
      {
        id: 'open-github',
        label: 'Open GitHub Profile',
        group: 'Quick Actions',
        hint: 'External',
        icon: ExternalLink,
        run: () => {
          window.open(PROFILE.github, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'open-linkedin',
        label: 'Open LinkedIn Profile',
        group: 'Quick Actions',
        hint: 'External',
        icon: ExternalLink,
        run: () => {
          window.open(PROFILE.linkedin, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
    ];

    return [...navItems, ...quickItems];
  }, [onClose, onNotice, onToggleTheme, theme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q) ||
        (a.hint && a.hint.toLowerCase().includes(q))
    );
  }, [actions, query]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Quick command palette"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-[110] flex items-start justify-center bg-black/55 px-4 pt-[14vh] backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-card w-full max-w-lg overflow-hidden rounded-2xl border border-black/15 bg-white/95 shadow-2xl dark:border-white/15 dark:bg-[#111119]/95"
          >
            <div className="flex items-center gap-3 border-b border-black/10 px-4 py-3.5 dark:border-white/10">
              <Search className="h-4 w-4 text-slate-400" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command or jump to a section..."
                className="w-full bg-transparent text-sm text-[#0E0E14] placeholder:text-slate-400 focus:outline-none dark:text-white"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                className="rounded-md p-1 text-slate-400 hover:text-slate-700 dark:hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="px-4 py-8 text-center text-xs text-slate-500">
                  No matching commands.
                </p>
              ) : (
                filtered.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={item.run}
                      className="flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm text-slate-700 transition-colors hover:bg-violet-500/10 hover:text-[#0E0E14] dark:text-slate-200 dark:hover:bg-white/5 dark:hover:text-white"
                    >
                      <span className="flex items-center gap-3">
                        <Icon className="h-4 w-4 text-violet-500 dark:text-cyan-400" />
                        <span>{item.label}</span>
                      </span>
                      {item.hint ? (
                        <span className="font-mono text-[11px] text-slate-400">
                          {item.hint}
                        </span>
                      ) : null}
                    </button>
                  );
                })
              )}
            </div>

            <div className="flex items-center justify-between border-t border-black/10 px-4 py-2 text-[11px] text-slate-400 dark:border-white/10">
              <span className="inline-flex items-center gap-1">
                <Command className="h-3 w-3" />K to toggle
              </span>
              <span>ESC to close</span>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
