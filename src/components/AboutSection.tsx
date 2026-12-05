import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Code2, Layers, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/data';
import { WordReveal } from './ui/KineticText';
import { SectionEyebrow } from './ui/SectionEyebrow';

const CURRENT_FOCUS = [
  { label: 'Full-stack product engineering', icon: Layers },
  { label: 'Generative AI & RAG systems', icon: Sparkles },
  { label: 'Enterprise application delivery', icon: Code2 },
];

export function AboutSection() {
  const reduced = useReducedMotion();

  return (
    <section id="about" className="py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <SectionEyebrow index="01" label="About" />
        <h2 className="text-[clamp(2rem,4.4vw,3.1rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-[#0E1320] dark:text-[#e9edf7]">
          <WordReveal text="A Little About Me" />
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
          {/* Left Narrative */}
          <motion.div
            initial={reduced ? undefined : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45 }}
            className="space-y-5"
          >
            <p className="text-[17px] font-medium leading-relaxed text-[#0E1320] dark:text-[#e9edf7]">
              Software engineer delivering full-stack enterprise platforms and
              grounded Generative AI pipelines end to end.
            </p>
            <p className="text-[15px] leading-[1.8] text-slate-600 dark:text-[#99a1b6]">
              {PROFILE.summary}
            </p>
            <p className="text-[15px] leading-[1.8] text-slate-600 dark:text-[#99a1b6]">
              Graduating in {PROFILE.education.degree} ({PROFILE.education.period})
              at {PROFILE.education.institution} with a CGPA of{' '}
              <span className="font-mono font-medium text-[#0E1320] dark:text-[#e9edf7]">
                {PROFILE.education.cgpa}
              </span>
              , combining practical production engineering across React.js, FastAPI,
              Node.js, and LangChain/RAG workflows.
            </p>
          </motion.div>

          {/* Right "CURRENTLY" Dark Panel */}
          <motion.div
            initial={reduced ? undefined : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="panel rounded-[20px] p-6 sm:p-7"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.25em] text-emerald-700 dark:text-[#5ee9b5]">
                <span className="h-2 w-2 rounded-full bg-[#00d294]" />
                Currently
              </span>
              <span className="font-mono text-[11px] text-slate-500 dark:text-[#6d748a]">
                JUNE 2026 – PRESENT
              </span>
            </div>

            <h3 className="mt-4 font-display text-xl font-semibold text-[#0E1320] dark:text-[#e9edf7]">
              Software Developer
            </h3>
            <p className="mt-1 text-sm font-medium text-[#5b8cff]">
              Quantex Intelligence Systems Pvt Ltd
            </p>

            <div className="mt-5 space-y-2.5">
              {CURRENT_FOCUS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex items-center gap-3 rounded-xl border border-black/[0.06] bg-black/[0.02] px-3.5 py-2.5 dark:border-[#1c2130] dark:bg-white/[0.02]"
                  >
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-black/10 bg-white text-[#5b8cff] dark:border-[#1c2130] dark:bg-[#0b0e17]">
                      <Icon className="h-3.5 w-3.5" />
                    </span>
                    <span className="text-xs font-medium text-slate-700 dark:text-[#dfe7ff]">
                      {item.label}
                    </span>
                  </div>
                );
              })}
            </div>

            <a
              href={`mailto:${PROFILE.email}`}
              data-cursor="Mail"
              className="group mt-5 flex items-center justify-between rounded-xl border border-black/10 bg-black/[0.03] px-4 py-3 transition-colors hover:border-[#5b8cff]/50 dark:border-[#1c2130] dark:bg-white/[0.03]"
            >
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400 dark:text-[#6d748a]">
                  Email
                </p>
                <p className="mt-0.5 text-xs font-medium text-[#0E1320] dark:text-[#e9edf7]">
                  {PROFILE.email}
                </p>
              </div>
              <ArrowUpRight className="h-4 w-4 text-slate-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#5b8cff]" />
            </a>
          </motion.div>
        </div>

        {/* Bottom 3-Column Stats Strip */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {PROFILE.stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={reduced ? undefined : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="panel rounded-[20px] p-6"
            >
              <p className="gradient-text font-display text-3xl font-bold tabular-nums sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1.5 text-sm font-medium text-slate-700 dark:text-[#e9edf7]">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
