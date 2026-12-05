import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Download,
  Layers,
  Sparkles,
} from 'lucide-react';
import { PROFILE } from '../data/data';
import { WordReveal } from './ui/KineticText';
import { Magnetic } from './ui/Magnetic';
import { SocialLinks } from './ui/SocialLinks';
import { SweepButton } from './ui/SweepButton';

const FOCUS_ROWS = [
  {
    title: 'Python services',
    tech: 'FASTAPI · FLASK',
    icon: Code2,
    href: '#skills',
  },
  {
    title: 'React interfaces',
    tech: 'REACT.JS · TAILWIND',
    icon: Layers,
    href: '#projects',
  },
  {
    title: 'GenAI pipelines',
    tech: 'LANGCHAIN · RAG',
    icon: Sparkles,
    href: '#projects',
  },
];

const ORBIT_PILLS = [
  { label: 'REACT', pos: 'top-7 left-5 sm:left-8' },
  { label: 'FASTAPI', pos: 'top-10 right-4 sm:right-6' },
  { label: 'NODE.JS', pos: 'bottom-10 left-4 sm:left-7' },
  { label: 'LANGCHAIN', pos: 'bottom-7 right-4 sm:right-8' },
];

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const contentY = useTransform(scrollYProgress, [0, 1], [0, 42]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.9], [1, 0.3]);

  useEffect(() => {
    if (reduced) return;
    const timer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.rotatingRoles.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [reduced]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-[100svh] items-center pt-24 pb-16 sm:pt-28 sm:pb-20"
    >
      <motion.div
        style={reduced ? undefined : { y: contentY, opacity: contentOpacity }}
        className="mx-auto w-full max-w-6xl px-6 sm:px-8"
      >
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.06fr_0.94fr] lg:gap-10">
          {/* Left Column */}
          <div>
            {/* Pulsing Emerald Availability Pill */}
            <motion.div
              initial={reduced ? undefined : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-emerald-500/25 bg-emerald-400/[0.08] px-3.5 py-1.5"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#00d294] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#00d294]" />
              </span>
              <span className="font-mono text-[10.5px] font-medium uppercase tracking-[0.22em] text-emerald-700 dark:text-[#5ee9b5]">
                Open to Exciting Opportunities
              </span>
            </motion.div>

            {/* Large Confident Hero Name */}
            <h1 className="text-[clamp(2.7rem,6.2vw,4.5rem)] font-semibold leading-[0.94] tracking-[-0.045em] text-[#0E1320] dark:text-[#e9edf7]">
              <span className="block">
                <WordReveal text="Majeti Lakshmi" />
              </span>
              <span className="gradient-text mt-1 block pb-1">Srujana</span>
            </h1>

            {/* Role Line with Dot Separators + Rotating Accent */}
            <div className="mt-5 flex flex-wrap items-center gap-2.5 text-[13px] font-medium text-slate-600 dark:text-[#99a1b6]">
              <span>Software Developer</span>
              <span className="h-1 w-1 rounded-full bg-[#5b8cff]/70" />
              <span>Full-Stack</span>
              <span className="h-1 w-1 rounded-full bg-[#5b8cff]/70" />
              <div className="inline-flex h-5 items-center overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={PROFILE.rotatingRoles[roleIndex]}
                    initial={reduced ? { opacity: 1 } : { y: 12, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={reduced ? { opacity: 1 } : { y: -12, opacity: 0 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="text-gradient font-semibold"
                  >
                    {PROFILE.rotatingRoles[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>

            {/* Tagline Display Subheading */}
            <motion.h2
              initial={reduced ? undefined : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.14 }}
              className="mt-5 font-display text-xl font-semibold tracking-tight text-[#0E1320] sm:text-2xl dark:text-[#e9edf7]"
            >
              <span className="gradient-text">Building Intelligent Applications.</span>{' '}
              <span className="text-slate-700 dark:text-[#c7cfe4]">
                Engineering Real-World Solutions.
              </span>
            </motion.h2>

            {/* Bio */}
            <motion.p
              initial={reduced ? undefined : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22 }}
              className="mt-4 max-w-xl text-[14.5px] leading-[1.75] text-slate-600 dark:text-[#99a1b6]"
            >
              {PROFILE.summary}
            </motion.p>

            {/* 3 CTAs matching reference */}
            <motion.div
              initial={reduced ? undefined : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <SweepButton
                href="#projects"
                variant="primary"
                cursorLabel="Explore"
                className="bg-gradient-to-r from-[#5b8cff] via-[#7c6bf5] to-[#8b5cf6] text-white shadow-[0_10px_36px_-12px_rgba(99,130,255,0.85)]"
              >
                Explore My Work
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </SweepButton>

              <SweepButton
                href="/resume.pdf"
                download="Majeti_Lakshmi_Srujana_Resume.pdf"
                variant="secondary"
                cursorLabel="Resume"
                className="border-black/10 bg-black/[0.03] hover:border-[#5b8cff]/50 dark:border-[#1c2130] dark:bg-white/[0.04]"
              >
                <Download className="h-4 w-4 text-[#5b8cff]" />
                Download Resume
              </SweepButton>

              <Magnetic strength={0.2}>
                <a
                  href="#contact"
                  data-cursor="Mail"
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:text-[#0E1320] dark:text-[#99a1b6] dark:hover:text-[#e9edf7]"
                >
                  Let&apos;s Connect
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </Magnetic>
            </motion.div>

            {/* Bottom Social Row + Location */}
            <motion.div
              initial={reduced ? undefined : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.38 }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <SocialLinks />
              <span
                aria-hidden="true"
                className="hidden h-[1px] w-10 bg-gradient-to-r from-[#5b8cff]/60 to-transparent sm:block"
              />
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-slate-500 dark:text-[#6d748a]">
                {PROFILE.location}
              </span>
            </motion.div>
          </div>

          {/* Right Column: Signature Orbital Engineer Stage */}
          <motion.div
            initial={reduced ? undefined : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.25 }}
            className="relative mx-auto flex aspect-square w-full max-w-[500px] items-center justify-center"
          >
            {/* Radial ambient glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-6 rounded-full bg-gradient-to-tr from-[#5b8cff]/18 via-[#8b5cf6]/14 to-[#22d3ee]/16 blur-3xl"
            />

            {/* Crosshair Hairline Axes */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-6 top-1/2 h-[1px] -translate-y-1/2 bg-gradient-to-r from-transparent via-black/10 to-transparent dark:via-white/[0.08]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-6 left-1/2 w-[1px] -translate-x-1/2 bg-gradient-to-b from-transparent via-black/10 to-transparent dark:via-white/[0.08]"
            />

            {/* Outer Static Concentric Ring */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-3 rounded-full border border-black/[0.06] dark:border-white/[0.05]"
            />

            {/* Rotating Dashed Orbital Ring 1 */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-7 animate-spin-slow rounded-full border border-dashed border-[#5b8cff]/30"
            >
              <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-[#22d3ee] shadow-[0_0_16px_#22d3ee]" />
            </div>

            {/* Counter-Rotating Dashed Orbital Ring 2 */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-14 animate-spin-slower rounded-full border border-dashed border-[#8b5cf6]/30"
            >
              <span className="absolute -bottom-1.5 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-[#8b5cf6] shadow-[0_0_16px_#8b5cf6]" />
            </div>

            {/* 4 Floating Orbit Tech Pills */}
            {ORBIT_PILLS.map((pill) => (
              <span
                key={pill.label}
                className={`panel pointer-events-none absolute z-20 rounded-full px-3 py-1 font-mono text-[10px] font-medium tracking-[0.18em] text-slate-700 shadow-lg dark:text-[#dfe7ff] ${pill.pos}`}
              >
                {pill.label}
              </span>
            ))}

            {/* Center Glass Engineer Card */}
            <div className="relative z-10 w-[68%] sm:w-[64%]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-[1px] rounded-[26px] bg-gradient-to-br from-[#5b8cff]/35 via-[#8b5cf6]/20 to-[#22d3ee]/30 opacity-75 blur-[2px]"
              />
              <div className="relative rounded-[26px] border border-black/10 bg-white/90 p-5 backdrop-blur-xl sm:p-6 dark:border-white/10 dark:bg-[#0a0d16]/90">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-slate-500 dark:text-[#6d748a]">
                    Engineer
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-400/[0.08] px-2 py-0.5 font-mono text-[9.5px] font-medium text-emerald-700 dark:text-[#5ee9b5]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#00d294]" />
                    ONLINE
                  </span>
                </div>

                <div className="mt-4">
                  <p className="gradient-text font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
                    MLS
                  </p>
                  <p className="mt-1 font-display text-base font-semibold text-[#0E1320] dark:text-[#e9edf7]">
                    Srujana
                  </p>
                  <p className="text-xs text-slate-500 dark:text-[#99a1b6]">
                    Software Developer · Full-Stack · GenAI
                  </p>
                </div>

                <div className="mt-4 space-y-2 border-t border-black/10 pt-3.5 dark:border-white/[0.07]">
                  {FOCUS_ROWS.map((row) => {
                    const Icon = row.icon;
                    return (
                      <a
                        key={row.title}
                        href={row.href}
                        data-cursor="Go"
                        className="group flex items-center justify-between rounded-xl border border-black/[0.06] bg-black/[0.02] px-3 py-2 transition-colors hover:border-[#5b8cff]/45 dark:border-white/[0.06] dark:bg-white/[0.025] dark:hover:bg-white/[0.05]"
                      >
                        <div className="flex items-center gap-2.5">
                          <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-black/10 bg-white text-[#5b8cff] dark:border-[#1c2130] dark:bg-[#0b0e17]">
                            <Icon className="h-3.5 w-3.5" />
                          </span>
                          <div>
                            <p className="text-xs font-medium text-[#0E1320] dark:text-[#e9edf7]">
                              {row.title}
                            </p>
                            <p className="font-mono text-[9.5px] tracking-wider text-slate-500 dark:text-[#6d748a]">
                              {row.tech}
                            </p>
                          </div>
                        </div>
                        <ArrowUpRight className="h-3.5 w-3.5 text-slate-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#5b8cff]" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
