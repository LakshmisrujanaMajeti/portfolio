import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../../data/data';
import { Magnetic } from './Magnetic';

interface SocialItem {
  id: string;
  label: string;
  href: string;
  icon: typeof Github;
  external?: boolean;
  cursorLabel: string;
}

const SOCIALS: SocialItem[] = [
  {
    id: 'github',
    label: 'GitHub',
    href: PROFILE.github,
    icon: Github,
    external: true,
    cursorLabel: 'Open',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: PROFILE.linkedin,
    icon: Linkedin,
    external: true,
    cursorLabel: 'Open',
  },
  {
    id: 'email',
    label: 'Email',
    href: `mailto:${PROFILE.email}`,
    icon: Mail,
    external: false,
    cursorLabel: 'Mail',
  },
];

export function SocialLinks({ compact = false }: { compact?: boolean }) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <div className="flex items-center gap-3">
      {SOCIALS.map((item) => {
        const Icon = item.icon;
        const isHovered = hoveredId === item.id;

        return (
          <Magnetic key={item.id} strength={0.3}>
            <div className="relative flex flex-col items-center">
              <AnimatePresence>
                {isHovered ? (
                  <motion.span
                    initial={{ opacity: 0, y: 6, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 4, scale: 0.92 }}
                    transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                    className="pointer-events-none absolute -top-9 whitespace-nowrap rounded-md border border-black/10 bg-slate-900 px-2.5 py-1 text-[11px] font-medium text-white shadow-md dark:border-white/15 dark:bg-white dark:text-[#0A0A0F]"
                  >
                    {item.label}
                  </motion.span>
                ) : null}
              </AnimatePresence>

              <motion.a
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
                aria-label={item.label}
                data-cursor={item.cursorLabel}
                onMouseEnter={() => setHoveredId(item.id)}
                onMouseLeave={() => setHoveredId(null)}
                onFocus={() => setHoveredId(item.id)}
                onBlur={() => setHoveredId(null)}
                whileHover={{ scale: 1.12, y: -2 }}
                whileTap={{ scale: 0.94 }}
                transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                className={`glass-card flex items-center justify-center rounded-full text-slate-600 transition-colors duration-200 hover:border-cyan-400/50 hover:text-violet-600 dark:text-slate-300 dark:hover:text-cyan-300 ${
                  compact ? 'h-9 w-9' : 'h-11 w-11'
                }`}
              >
                <Icon className={compact ? 'h-4 w-4' : 'h-[18px] w-[18px]'} />
              </motion.a>
            </div>
          </Magnetic>
        );
      })}
    </div>
  );
}
