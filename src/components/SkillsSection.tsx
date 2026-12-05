import { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  BrainCircuit,
  Code2,
  Database,
  Globe,
  Smartphone,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { SKILL_GROUPS, SkillGroup, TECH_MARQUEE_ITEMS } from '../data/data';
import { usePointerAndMotionCapabilities } from '../hooks/usePointerAndMotionCapabilities';
import { WordReveal } from './ui/KineticText';
import { SectionEyebrow } from './ui/SectionEyebrow';

const ICON_MAP: Record<SkillGroup['iconName'], typeof Code2> = {
  Code2,
  Globe,
  Smartphone,
  Sparkles,
  BrainCircuit,
  Database,
  Wrench,
};

export function SkillsSection() {
  const gridRef = useRef<HTMLDivElement>(null);
  const { enableRichHover } = usePointerAndMotionCapabilities();
  const reduced = useReducedMotion();
  const [activeTab, setActiveTab] = useState<string>('all');
  const [pointer, setPointer] = useState<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });

  const handleGridMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!enableRichHover || !gridRef.current) return;
    setPointer({ x: e.clientX, y: e.clientY, active: true });
  };

  const handleGridLeave = () => {
    setPointer((prev) => ({ ...prev, active: false }));
  };

  const selectedGroup =
    activeTab === 'all'
      ? null
      : SKILL_GROUPS.find((g) => g.id === activeTab) ?? null;

  return (
    <section id="skills" className="py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <SectionEyebrow index="02" label="Technical Skills" />
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h2 className="text-[clamp(2rem,4.4vw,3.1rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-[#0E1320] dark:text-[#e9edf7]">
            <WordReveal text="The stack I build with." />
          </h2>
          <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-slate-400 dark:text-[#6d748a]">
            No invented proficiency scores — just tools I&apos;ve built with
          </p>
        </div>

        {/* Interactive Tab Bar */}
        <div
          role="tablist"
          aria-label="Skill categories"
          className="mt-8 flex flex-wrap gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'all'}
            onClick={() => setActiveTab('all')}
            data-cursor="Filter"
            className={`rounded-full border px-4 py-2 text-xs font-medium transition-all ${
              activeTab === 'all'
                ? 'border-transparent bg-gradient-to-r from-[#5b8cff] via-[#7c6bf5] to-[#8b5cf6] text-white shadow-[0_8px_24px_-8px_rgba(91,140,255,0.75)]'
                : 'border-black/10 bg-black/[0.03] text-slate-600 hover:border-[#5b8cff]/40 dark:border-[#1c2130] dark:bg-[#0b0e17] dark:text-[#99a1b6] dark:hover:text-[#e9edf7]'
            }`}
          >
            All Categories
          </button>
          {SKILL_GROUPS.map((group) => {
            const active = activeTab === group.id;
            return (
              <button
                key={group.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(group.id)}
                data-cursor="Filter"
                className={`rounded-full border px-4 py-2 text-xs font-medium transition-all ${
                  active
                    ? 'border-transparent bg-gradient-to-r from-[#5b8cff] via-[#7c6bf5] to-[#8b5cf6] text-white shadow-[0_8px_24px_-8px_rgba(91,140,255,0.75)]'
                    : 'border-black/10 bg-black/[0.03] text-slate-600 hover:border-[#5b8cff]/40 dark:border-[#1c2130] dark:bg-[#0b0e17] dark:text-[#99a1b6] dark:hover:text-[#e9edf7]'
                }`}
              >
                {group.category}
              </button>
            );
          })}
        </div>

        {/* Either grouped spotlight grid OR focused tab view */}
        {selectedGroup ? (
          <div className="panel mt-6 rounded-[20px] p-6 sm:p-8">
            <p className="text-sm text-slate-600 dark:text-[#99a1b6]">
              {selectedGroup.subtitle}
            </p>
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
              {selectedGroup.items.map((tool) => {
                const Icon = ICON_MAP[selectedGroup.iconName];
                return (
                  <div
                    key={tool}
                    className="group flex items-center gap-3 rounded-xl border border-black/10 bg-black/[0.02] p-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#5b8cff]/50 dark:border-[#1c2130] dark:bg-[#070a11]"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-black/10 bg-white text-[#5b8cff] transition-shadow group-hover:shadow-[0_0_16px_rgba(91,140,255,0.35)] dark:border-[#1c2130] dark:bg-[#0b0e17]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="text-sm font-medium text-[#0E1320] dark:text-[#e9edf7]">
                      {tool}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div
            ref={gridRef}
            onMouseMove={handleGridMove}
            onMouseLeave={handleGridLeave}
            className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            {SKILL_GROUPS.map((group, index) => (
              <SkillCard
                key={group.id}
                group={group}
                index={index}
                pointer={pointer}
                enableRichHover={enableRichHover}
                reduced={Boolean(reduced)}
                spanWide={group.id === 'tools'}
              />
            ))}
          </div>
        )}

        {/* Tech Marquee Strip */}
        <div
          aria-label="Technology stack overview"
          className="group relative mt-8 overflow-hidden rounded-2xl border border-black/10 py-3.5 dark:border-[#1c2130]"
        >
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#F7F8FC] to-transparent dark:from-[#06070b]" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#F7F8FC] to-transparent dark:from-[#06070b]" />
          <div className="flex w-max animate-marquee gap-7 group-hover:[animation-play-state:paused]">
            {[...TECH_MARQUEE_ITEMS, ...TECH_MARQUEE_ITEMS].map((item, idx) => (
              <span
                key={`${item}-${idx}`}
                className="inline-flex items-center gap-2 font-mono text-xs text-slate-600 dark:text-[#99a1b6]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-[#5b8cff] to-[#22d3ee]" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

interface SkillCardProps {
  group: SkillGroup;
  index: number;
  pointer: { x: number; y: number; active: boolean };
  enableRichHover: boolean;
  reduced: boolean;
  spanWide?: boolean;
}

function SkillCard({
  group,
  index,
  pointer,
  enableRichHover,
  reduced,
  spanWide = false,
}: SkillCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const Icon = ICON_MAP[group.iconName];

  let localX = -500;
  let localY = -500;
  if (enableRichHover && pointer.active && cardRef.current) {
    const rect = cardRef.current.getBoundingClientRect();
    localX = pointer.x - rect.left;
    localY = pointer.y - rect.top;
  }

  return (
    <motion.div
      ref={cardRef}
      initial={reduced ? undefined : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className={`group relative overflow-hidden rounded-[20px] p-[1px] transition-transform duration-300 ${
        spanWide ? 'sm:col-span-2 lg:col-span-3' : ''
      }`}
      style={{
        background:
          enableRichHover && pointer.active
            ? `radial-gradient(290px circle at ${localX}px ${localY}px, rgba(91, 140, 255, 0.65), rgba(139, 92, 246, 0.25) 45%, transparent 80%)`
            : undefined,
      }}
    >
      <div className="panel relative h-full rounded-[19px] p-6">
        {enableRichHover && pointer.active ? (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[19px] opacity-65 transition-opacity duration-300"
            style={{
              background: `radial-gradient(240px circle at ${localX}px ${localY}px, rgba(91, 140, 255, 0.08), transparent 75%)`,
            }}
          />
        ) : null}

        <div className="relative z-10">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-black/10 bg-black/[0.03] text-[#5b8cff] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-[#5b8cff]/50 group-hover:shadow-[0_0_20px_rgba(91,140,255,0.3)] dark:border-[#1c2130] dark:bg-[#070a11] dark:text-[#5b8cff]">
              <Icon className="h-5 w-5" />
            </span>
            <div>
              <h3 className="font-display text-lg font-semibold text-[#0E1320] dark:text-[#e9edf7]">
                {group.category}
              </h3>
              <p className="text-xs text-slate-500 dark:text-[#6d748a]">
                {group.subtitle}
              </p>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {group.items.map((skill) => (
              <span
                key={skill}
                className="rounded-lg border border-black/10 bg-black/[0.025] px-2.5 py-1 text-xs font-medium text-slate-700 transition-colors duration-200 group-hover:border-[#5b8cff]/30 dark:border-[#1c2130] dark:bg-white/[0.03] dark:text-[#dfe7ff]"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
