import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  Award,
  BadgeCheck,
  Check,
  GraduationCap,
  Sparkles,
} from 'lucide-react';
import { CERTIFICATIONS_AND_HIGHLIGHTS, PROFILE } from '../data/data';
import { WordReveal } from './ui/KineticText';
import { SectionEyebrow } from './ui/SectionEyebrow';

const LEARNING_HIGHLIGHTS = [
  'Grounded RAG & agentic LLM workflows',
  'Type-safe full-stack API design',
  'Scalable multi-tenant SaaS RBAC',
  'IoT & real-time telemetry interfaces',
  'End-to-end production delivery',
];

export function CredentialsSection() {
  const reduced = useReducedMotion();

  const certifications = CERTIFICATIONS_AND_HIGHLIGHTS.filter(
    (c) => c.kind === 'Certification'
  );
  const achievements = CERTIFICATIONS_AND_HIGHLIGHTS.filter(
    (c) => c.kind === 'Achievement'
  );

  return (
    <>
      <section id="education" className="py-24 sm:py-28">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <SectionEyebrow index="05" label="Education & Recognition" />
          <h2 className="text-[clamp(2rem,4.4vw,3.1rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-[#0E1320] dark:text-[#e9edf7]">
            <WordReveal text="Foundations, certifications and milestones." />
          </h2>

          {/* Top 2-Column Row: Degree Card + Certifications List */}
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-[1.05fr_0.95fr]">
            {/* Degree Card */}
            <motion.div
              initial={reduced ? undefined : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.4 }}
              className="panel flex flex-col justify-between rounded-[20px] p-6 sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-black/10 bg-black/[0.03] text-[#5b8cff] dark:border-[#1c2130] dark:bg-[#070a11]">
                    <GraduationCap className="h-5 w-5" />
                  </span>
                  <span className="rounded-full border border-black/10 bg-black/[0.03] px-3 py-1 font-mono text-[11px] text-slate-600 dark:border-[#1c2130] dark:bg-white/[0.03] dark:text-[#99a1b6]">
                    {PROFILE.education.period}
                  </span>
                </div>

                <h3 className="mt-6 font-display text-2xl font-semibold text-[#0E1320] dark:text-[#e9edf7]">
                  Bachelor of Technology
                </h3>
                <p className="mt-1 text-base font-medium text-[#5b8cff]">
                  Computer Science and Engineering
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-[#99a1b6]">
                  {PROFILE.education.institution}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-end justify-between gap-4 border-t border-black/10 pt-6 dark:border-[#1c2130]">
                <div>
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-slate-400 dark:text-[#6d748a]">
                    CGPA
                  </p>
                  <p className="mt-1 font-display text-3xl font-bold tabular-nums text-[#0E1320] dark:text-[#e9edf7]">
                    <span className="gradient-text">{PROFILE.education.cgpa}</span>{' '}
                    <span className="text-base font-medium text-slate-400 dark:text-[#6d748a]">
                      / 10
                    </span>
                  </p>
                </div>

                <div className="text-right">
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-slate-400 dark:text-[#6d748a]">
                    Department
                  </p>
                  <p className="mt-1 text-sm font-medium text-slate-700 dark:text-[#dfe7ff]">
                    CSE · {PROFILE.education.period}
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Certifications Card (01–04) */}
            <motion.div
              initial={reduced ? undefined : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.4, delay: 0.08 }}
              className="panel rounded-[20px] p-6 sm:p-8"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-black/10 bg-black/[0.03] text-[#22d3ee] dark:border-[#1c2130] dark:bg-[#070a11]">
                  <BadgeCheck className="h-4 w-4" />
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-[#5b8cff]">
                  Certifications
                </span>
              </div>

              <div className="mt-6 divide-y divide-black/10 dark:divide-[#1c2130]">
                {certifications.map((cert, idx) => (
                  <div
                    key={cert.id}
                    className="flex items-start gap-4 py-3.5 first:pt-0 last:pb-0"
                  >
                    <span className="font-mono text-xs font-medium text-[#5b8cff]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="text-sm font-semibold text-[#0E1320] dark:text-[#e9edf7]">
                          {cert.title}
                        </h3>
                        <span className="font-mono text-[11px] text-slate-400 dark:text-[#6d748a]">
                          {cert.issuer}
                        </span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-[#99a1b6]">
                        {cert.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Bottom 2-Column Achievement Cards */}
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            {achievements.map((item, idx) => {
              const Icon = idx === 0 ? Award : Sparkles;
              return (
                <motion.article
                  key={item.id}
                  initial={reduced ? undefined : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.38, delay: idx * 0.06 }}
                  whileHover={reduced ? undefined : { y: -3 }}
                  className="panel rounded-[20px] p-6 transition-colors hover:border-[#5b8cff]/45"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-black/10 bg-black/[0.03] text-[#8b5cf6] dark:border-[#1c2130] dark:bg-[#070a11]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="font-mono text-[10.5px] uppercase tracking-[0.24em] text-[#8b5cf6]">
                      Achievement
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold text-[#0E1320] dark:text-[#e9edf7]">
                    {item.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-[#5b8cff]">
                    {item.issuer}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-[#99a1b6]">
                    {item.detail}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Continuous Learning Conic-Border Callout Banner */}
      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <div className="fx-border panel relative overflow-hidden rounded-[20px] p-7 sm:p-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -left-24 h-64 w-64 rounded-full bg-[#5b8cff]/15 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -bottom-24 h-64 w-64 rounded-full bg-[#8b5cf6]/15 blur-3xl"
            />

            <div className="relative z-10 grid grid-cols-1 gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
              <div>
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.28em] text-[#8b5cf6]">
                  Continuous Learning
                </span>
                <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#0E1320] sm:text-3xl dark:text-[#e9edf7]">
                  Always Learning. Always Evolving.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-[#99a1b6]">
                  Continuously pairing strong full-stack engineering fundamentals
                  with practical Generative AI workflows to ship reliable software
                  for real users.
                </p>

                <ul className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {LEARNING_HIGHLIGHTS.map((point) => (
                    <li
                      key={point}
                      className="flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-[#dfe7ff]"
                    >
                      <Check className="h-3.5 w-3.5 shrink-0 text-[#22d3ee]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:border-l lg:border-black/10 lg:pl-10 dark:lg:border-[#1c2130]">
                <span className="font-mono text-[10.5px] uppercase tracking-[0.25em] text-slate-400 dark:text-[#6d748a]">
                  The Mindset
                </span>
                <div className="mt-3 font-display text-3xl font-bold leading-[1.08] tracking-tight sm:text-4xl">
                  <p className="text-[#0E1320] dark:text-[#e9edf7]">Building.</p>
                  <p className="gradient-text">Learning.</p>
                  <p className="text-[#0E1320] dark:text-[#e9edf7]">Exploring.</p>
                  <p className="text-gradient">Growing.</p>
                </div>
                <a
                  href="#contact"
                  data-cursor="Mail"
                  className="mt-6 inline-flex items-center gap-1.5 text-xs font-medium text-[#5b8cff] transition-colors hover:text-[#22d3ee]"
                >
                  Explore opportunities with me
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
