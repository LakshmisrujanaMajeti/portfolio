import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Briefcase, ChevronDown } from 'lucide-react';
import { EXPERIENCES } from '../data/data';
import { usePointerAndMotionCapabilities } from '../hooks/usePointerAndMotionCapabilities';
import { WordReveal } from './ui/KineticText';
import { SectionEyebrow } from './ui/SectionEyebrow';

export function ExperienceSection() {
  const { enableRichHover } = usePointerAndMotionCapabilities();
  const reduced = useReducedMotion();
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [pinnedId, setPinnedId] = useState<string | null>(EXPERIENCES[0].id);

  const [featuredRole, ...internships] = EXPERIENCES;
  const activeId = hoveredId ?? pinnedId;

  return (
    <section id="experience" className="py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <SectionEyebrow index="03" label="Experience" />
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <h2 className="text-[clamp(2rem,4.4vw,3.1rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-[#0E1320] dark:text-[#e9edf7]">
            <WordReveal text="Where I've built and shipped." />
          </h2>
          <p className="font-mono text-[11px] text-slate-500 dark:text-[#6d748a]">
            Hover or click any role to inspect deliverables
          </p>
        </div>

        {/* Vertical Timeline Rail */}
        <div
          className="relative mt-10 pl-6 sm:pl-10"
          onMouseLeave={() => setHoveredId(null)}
        >
          <div
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-[11px] w-[1px] bg-black/10 sm:left-[19px] dark:bg-[#1c2130]"
          />

          {/* Featured Current Role Card */}
          <motion.article
            initial={reduced ? undefined : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45 }}
            onMouseEnter={() => {
              if (enableRichHover) setHoveredId(featuredRole.id);
            }}
            animate={{
              opacity: hoveredId && hoveredId !== featuredRole.id ? 0.45 : 1,
            }}
            className="relative transition-opacity duration-300"
          >
            <span
              aria-hidden="true"
              className="absolute top-8 -left-6 flex h-6 w-6 items-center justify-center rounded-full border border-[#5b8cff] bg-[#06070b] shadow-[0_0_18px_rgba(91,140,255,0.55)] sm:-left-10"
            >
              <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-r from-[#5b8cff] to-[#22d3ee]" />
            </span>

            <div className="panel rounded-[20px] border-[#5b8cff]/30 p-6 sm:p-8">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-black/10 bg-black/[0.03] text-[#5b8cff] dark:border-[#1c2130] dark:bg-[#070a11]">
                    <Briefcase className="h-5 w-5" />
                  </span>
                  <div>
                    <span className="font-mono text-[10.5px] font-medium uppercase tracking-[0.22em] text-emerald-700 dark:text-[#5ee9b5]">
                      Full-Time · Current
                    </span>
                    <h3 className="mt-1 font-display text-xl font-semibold text-[#0E1320] sm:text-2xl dark:text-[#e9edf7]">
                      {featuredRole.role}
                    </h3>
                    <p className="text-sm font-medium text-[#5b8cff]">
                      {featuredRole.company}
                    </p>
                  </div>
                </div>

                <span className="w-fit rounded-full border border-black/10 bg-black/[0.03] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-slate-600 dark:border-[#1c2130] dark:bg-white/[0.03] dark:text-[#99a1b6]">
                  {featuredRole.period}
                </span>
              </div>

              <p className="mt-5 max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-[#99a1b6]">
                {featuredRole.summary}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {featuredRole.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-black/10 bg-black/[0.03] px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-slate-600 dark:border-[#1c2130] dark:bg-white/[0.03] dark:text-[#dfe7ff]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Numbered Client Projects Grid (01–08) */}
              <div className="mt-7 grid grid-cols-1 gap-3 md:grid-cols-2">
                {featuredRole.bullets.map((bullet, bIdx) => {
                  const [title, ...rest] = bullet.split(':');
                  const hasColon = rest.length > 0;
                  return (
                    <div
                      key={bullet}
                      className="rounded-2xl border border-black/[0.08] bg-black/[0.02] p-4 transition-colors hover:border-[#5b8cff]/40 dark:border-[#1c2130] dark:bg-[#070a11]/85"
                    >
                      <div className="flex items-start gap-3">
                        <span className="font-mono text-xs font-medium text-[#5b8cff]">
                          {String(bIdx + 1).padStart(2, '0')}
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-[#0E1320] dark:text-[#e9edf7]">
                            {title.trim()}
                          </p>
                          {hasColon ? (
                            <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-[#99a1b6]">
                              {rest.join(':').trim()}
                            </p>
                          ) : null}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.article>

          {/* 4 Internship Roles (interactive hover-dimming + smooth expansion) */}
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            {internships.map((exp, idx) => {
              const isActive = activeId === exp.id;
              const isDimmed = Boolean(hoveredId && hoveredId !== exp.id);

              return (
                <motion.article
                  key={exp.id}
                  initial={reduced ? undefined : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  onMouseEnter={() => {
                    if (enableRichHover) setHoveredId(exp.id);
                  }}
                  animate={{ opacity: isDimmed ? 0.45 : 1 }}
                  className="panel relative rounded-[20px] transition-all duration-300 hover:border-[#5b8cff]/45"
                >
                  <button
                    type="button"
                    aria-expanded={isActive}
                    onClick={() =>
                      setPinnedId((prev) => (prev === exp.id ? null : exp.id))
                    }
                    data-cursor="Inspect"
                    className="flex w-full items-start justify-between gap-3 p-6 text-left"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#5b8cff]">
                          Internship
                        </span>
                        {exp.mode ? (
                          <span className="rounded-full border border-black/10 px-2 py-0.5 font-mono text-[10px] text-slate-500 dark:border-[#1c2130] dark:text-[#6d748a]">
                            {exp.mode}
                          </span>
                        ) : null}
                      </div>
                      <h3 className="mt-2 font-display text-lg font-semibold text-[#0E1320] dark:text-[#e9edf7]">
                        {exp.role}
                      </h3>
                      <p className="mt-0.5 text-sm font-medium text-slate-600 dark:text-[#99a1b6]">
                        {exp.company}
                      </p>
                      <p className="mt-1 font-mono text-[11px] text-slate-400 dark:text-[#6d748a]">
                        {exp.period}
                      </p>
                    </div>
                    <ChevronDown
                      className={`mt-1 h-4 w-4 shrink-0 text-slate-400 transition-transform duration-300 ${
                        isActive ? 'rotate-180 text-[#5b8cff]' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isActive ? (
                      <motion.div
                        key="internship-details"
                        initial={reduced ? undefined : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={reduced ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-black/10 px-6 pt-4 pb-6 dark:border-[#1c2130]">
                          <p className="text-xs leading-relaxed text-slate-600 dark:text-[#99a1b6]">
                            {exp.summary}
                          </p>
                          <ul className="mt-3 space-y-1.5">
                            {exp.bullets.map((bullet) => (
                              <li
                                key={bullet}
                                className="flex items-start gap-2 text-xs text-slate-700 dark:text-[#dfe7ff]"
                              >
                                <span
                                  aria-hidden="true"
                                  className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#22d3ee]"
                                />
                                <span>{bullet}</span>
                              </li>
                            ))}
                          </ul>
                          <div className="mt-4 flex flex-wrap gap-1.5">
                            {exp.stack.map((tech) => (
                              <span
                                key={tech}
                                className="rounded-md border border-black/10 px-2 py-0.5 font-mono text-[10px] text-slate-600 dark:border-[#1c2130] dark:text-[#99a1b6]"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
