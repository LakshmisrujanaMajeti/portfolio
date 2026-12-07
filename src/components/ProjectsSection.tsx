import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import { ArrowUpRight, Eye, Github, LayoutGrid, List, X } from 'lucide-react';
import {
  PROJECT_FILTERS,
  PROJECTS,
  ProjectCategory,
  ProjectItem,
} from '../data/data';
import { usePointerAndMotionCapabilities } from '../hooks/usePointerAndMotionCapabilities';
import { ProjectPreviewScene } from './ProjectPreviewScene';
import { WordReveal } from './ui/KineticText';
import { SectionEyebrow } from './ui/SectionEyebrow';

interface ProjectsSectionProps {
  onPlaceholderNotice: (message: string) => void;
}

export function ProjectsSection({ onPlaceholderNotice }: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('All');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const { enableRichHover } = usePointerAndMotionCapabilities();
  const reduced = useReducedMotion();

  const filtered =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleProjectLink = (
    e: React.MouseEvent<HTMLAnchorElement>,
    project: ProjectItem,
    kind: 'GitHub' | 'Live'
  ) => {
    e.stopPropagation();
    const targetUrl = kind === 'GitHub' ? project.githubUrl : project.liveUrl;
    if (!targetUrl) {
      e.preventDefault();
      onPlaceholderNotice(
        kind === 'GitHub'
          ? `${project.title} repository is private or not yet linked in src/data/data.ts.`
          : `${project.title} live URL is not yet linked in src/data/data.ts.`
      );
    }
  };

  return (
    <section id="projects" className="py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <SectionEyebrow index="04" label="Featured Projects" />
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <h2 className="text-[clamp(2rem,4.4vw,3.1rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-[#0E1320] dark:text-[#e9edf7]">
              <WordReveal text="Things I've designed, built and shipped." />
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Filter Chips */}
            <div
              role="group"
              aria-label="Filter projects by domain"
              className="panel inline-flex rounded-full p-1"
            >
              {PROJECT_FILTERS.map((category) => {
                const active = activeFilter === category;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setActiveFilter(category)}
                    data-cursor="Filter"
                    className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors duration-200 ${
                      active
                        ? 'text-white'
                        : 'text-slate-600 hover:text-[#0E1320] dark:text-[#99a1b6] dark:hover:text-white'
                    }`}
                  >
                    {active ? (
                      <motion.span
                        layoutId="project-filter-pill"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        className="bg-accent-gradient absolute inset-0 -z-10 rounded-full"
                      />
                    ) : null}
                    {category}
                  </button>
                );
              })}
            </div>

            {/* Grid / List Toggle */}
            <div
              role="group"
              aria-label="Switch project layout"
              className="panel inline-flex rounded-full p-1"
            >
              <button
                type="button"
                aria-label="Grid view"
                aria-pressed={viewMode === 'grid'}
                onClick={() => setViewMode('grid')}
                className={`rounded-full p-2 transition-colors ${
                  viewMode === 'grid'
                    ? 'bg-[#5b8cff] text-white'
                    : 'text-slate-500 hover:text-slate-900 dark:text-[#99a1b6] dark:hover:text-white'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                aria-label="List view with hover preview"
                aria-pressed={viewMode === 'list'}
                onClick={() => setViewMode('list')}
                className={`rounded-full p-2 transition-colors ${
                  viewMode === 'list'
                    ? 'bg-[#5b8cff] text-white'
                    : 'text-slate-500 hover:text-slate-900 dark:text-[#99a1b6] dark:hover:text-white'
                }`}
              >
                <List className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>

        {viewMode === 'grid' ? (
          <motion.div
            layout
            className="grid grid-cols-1 gap-6 md:grid-cols-2"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((project, idx) => (
                <ProjectTiltCard
                  key={project.id}
                  project={project}
                  index={idx}
                  enableRichHover={enableRichHover}
                  reduced={Boolean(reduced)}
                  onInspect={() => setSelectedProject(project)}
                  onLinkClick={handleProjectLink}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <ProjectListView
            projects={filtered}
            enableRichHover={enableRichHover}
            onInspect={setSelectedProject}
            onLinkClick={handleProjectLink}
          />
        )}

        <p className="mt-8 text-center font-mono text-[11px] uppercase tracking-[0.18em] text-slate-400 dark:text-[#6d748a]">
          Repository and demo links can be added in src/data/data.ts when live URLs are ready.
        </p>
      </div>

      {/* Interactive Project Inspection Modal */}
      <AnimatePresence>
        {selectedProject ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedProject.title} project details`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[105] flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={reduced ? undefined : { opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduced ? undefined : { opacity: 0, y: 10, scale: 0.97 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card relative w-full max-w-2xl overflow-hidden rounded-2xl border border-black/15 bg-white/95 shadow-2xl dark:border-white/15 dark:bg-[#111119]/95"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="glass-card absolute top-4 right-4 z-20 flex h-9 w-9 items-center justify-center rounded-full text-white/90 hover:border-cyan-400/60"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="aspect-[16/9] w-full overflow-hidden border-b border-black/10 bg-[#070a11] dark:border-[#1c2130]">
                <ProjectPreviewScene projectId={selectedProject.id} />
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="rounded-full bg-accent-gradient px-3 py-1 font-mono text-[11px] font-medium text-white">
                    {selectedProject.category}
                  </span>
                  <span className="rounded-full border border-black/10 px-3 py-1 font-mono text-[11px] text-slate-600 dark:border-white/15 dark:text-slate-300">
                    {selectedProject.scope}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-2xl font-bold text-[#0E0E14] dark:text-white">
                  {selectedProject.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                  {selectedProject.description}
                </p>

                <div className="mt-6">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    Technologies
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {selectedProject.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-lg border border-black/10 bg-black/[0.03] px-3 py-1 font-mono text-xs text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-black/10 pt-5 dark:border-white/10">
                  <div className="flex items-center gap-3">
                    {selectedProject.githubUrl ? (
                      <a
                        href={selectedProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) =>
                          handleProjectLink(e, selectedProject, 'GitHub')
                        }
                        className="glass-card inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-slate-700 hover:border-cyan-400/50 dark:text-slate-200"
                      >
                        <Github className="h-3.5 w-3.5" />
                        View on GitHub
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-black/10 px-3.5 py-2 font-mono text-[11px] text-slate-400 dark:border-white/10">
                        <Github className="h-3.5 w-3.5" />
                        Private Repo
                      </span>
                    )}

                    {selectedProject.liveUrl ? (
                      <a
                        href={selectedProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) =>
                          handleProjectLink(e, selectedProject, 'Live')
                        }
                        className="inline-flex items-center gap-1.5 rounded-full bg-accent-gradient px-4 py-2 text-xs font-medium text-white shadow-md shadow-violet-500/20"
                      >
                        Live Demo
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ) : null}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}

interface ProjectTiltCardProps {
  project: ProjectItem;
  index: number;
  enableRichHover: boolean;
  reduced: boolean;
  onInspect: () => void;
  onLinkClick: (
    e: React.MouseEvent<HTMLAnchorElement>,
    project: ProjectItem,
    kind: 'GitHub' | 'Live'
  ) => void;
}

function ProjectTiltCard({
  project,
  index,
  enableRichHover,
  reduced,
  onInspect,
  onLinkClick,
}: ProjectTiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({
    rotateX: 0,
    rotateY: 0,
    mx: 50,
    my: 50,
    active: false,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!enableRichHover || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    const maxTilt = 7.5;
    const rotateY = (px - 0.5) * (maxTilt * 2);
    const rotateX = (0.5 - py) * (maxTilt * 2);

    setTilt({
      rotateX,
      rotateY,
      mx: e.clientX - rect.left,
      my: e.clientY - rect.top,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt((prev) => ({ ...prev, rotateX: 0, rotateY: 0, active: false }));
  };

  return (
    <motion.article
      layout
      initial={reduced ? undefined : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduced ? undefined : { opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.24) }}
      style={{ perspective: 1000 }}
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: enableRichHover
            ? `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`
            : undefined,
          transition: tilt.active
            ? 'transform 120ms ease-out'
            : 'transform 350ms cubic-bezier(0.22, 1, 0.36, 1)',
          background:
            enableRichHover && tilt.active
              ? `radial-gradient(320px circle at ${tilt.mx}px ${tilt.my}px, rgba(34, 211, 238, 0.6), rgba(139, 92, 246, 0.25) 45%, transparent 78%)`
              : undefined,
        }}
        className="group relative h-full rounded-2xl p-[1px] will-change-transform"
      >
        <div className="glass-card relative flex h-full flex-col overflow-hidden rounded-[15px]">
          {enableRichHover && tilt.active ? (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-20"
              style={{
                background: `radial-gradient(260px circle at ${tilt.mx}px ${tilt.my}px, rgba(255, 255, 255, 0.1), transparent 70%)`,
              }}
            />
          ) : null}

          <button
            type="button"
            onClick={onInspect}
            aria-label={`Inspect ${project.title} details`}
            data-cursor="View"
            className="relative block h-[220px] w-full cursor-pointer overflow-hidden border-b border-black/10 bg-[#070a11] text-left sm:h-[235px] dark:border-[#1c2130]"
          >
            <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.03]">
              <ProjectPreviewScene projectId={project.id} />
            </div>
            <span className="absolute top-3 left-3 z-20 rounded-lg border border-white/10 bg-[#06070b]/90 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#5b8cff] backdrop-blur-md">
              {String(index + 1).padStart(2, '0')}
            </span>
            <div className="absolute top-3 right-3 z-20 flex items-center gap-2">
              <span className="rounded-full border border-white/10 bg-[#06070b]/85 px-2.5 py-1 font-mono text-[10px] font-medium text-[#22d3ee] backdrop-blur-md">
                {project.category}
              </span>
              <span className="rounded-full border border-white/10 bg-[#06070b]/85 px-2.5 py-1 text-[10px] text-[#99a1b6] backdrop-blur-md">
                {project.scope}
              </span>
            </div>
            <span className="absolute right-3 bottom-3 z-20 inline-flex items-center gap-1 rounded-full border border-white/10 bg-[#06070b]/90 px-2.5 py-1 text-[10px] font-medium text-slate-200 opacity-0 backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100">
              <Eye className="h-3 w-3 text-[#22d3ee]" />
              Inspect
            </span>
          </button>

          <div className="relative z-10 flex flex-1 flex-col justify-between p-5 sm:p-6">
            <div>
              <button
                type="button"
                onClick={onInspect}
                data-cursor="View"
                className="text-left font-display text-lg font-semibold text-[#0E0E14] transition-colors hover:text-violet-600 dark:text-[#F4F4F8] dark:hover:text-cyan-300"
              >
                {project.title}
              </button>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {project.description}
              </p>
            </div>

            <div className="mt-5">
              <div className="flex flex-wrap gap-1.5 transition-transform duration-300 ease-out group-hover:-translate-y-1">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-md border border-black/10 bg-black/[0.03] px-2 py-0.5 font-mono text-[11px] text-slate-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-black/10 pt-4 dark:border-white/10">
                <div className="flex items-center gap-2.5">
                  <a
                    href={project.githubUrl || '#repo-pending'}
                    target={project.githubUrl ? '_blank' : undefined}
                    rel={project.githubUrl ? 'noopener noreferrer' : undefined}
                    onClick={(e) => onLinkClick(e, project, 'GitHub')}
                    aria-label={
                      project.githubUrl
                        ? `Open ${project.title} GitHub repository`
                        : `${project.title} GitHub repository pending`
                    }
                    data-cursor="Open"
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                      project.githubUrl
                        ? 'border-black/10 bg-black/[0.03] text-slate-700 hover:border-[#5b8cff]/50 hover:text-[#5b8cff] dark:border-[#1c2130] dark:bg-white/[0.04] dark:text-slate-200 dark:hover:text-[#22d3ee]'
                        : 'border-black/5 text-slate-400 dark:border-white/5 dark:text-slate-500'
                    }`}
                  >
                    <Github className="h-3.5 w-3.5" />
                    {project.githubUrl ? 'GitHub' : 'Private'}
                  </a>

                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => onLinkClick(e, project, 'Live')}
                      aria-label={`Open ${project.title} live site`}
                      data-cursor="Open"
                      className="inline-flex items-center gap-1 rounded-full border border-[#5b8cff]/35 bg-[#5b8cff]/10 px-3 py-1.5 text-xs font-medium text-[#5b8cff] transition-colors hover:border-[#22d3ee]/60 hover:text-[#22d3ee]"
                    >
                      Live
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : null}
                </div>

                <span className="font-mono text-[10px] text-slate-400 dark:text-[#6d748a]">
                  {project.liveUrl
                    ? 'Live + Verified'
                    : project.githubUrl
                      ? 'Repo Linked'
                      : 'Client Product'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

interface ProjectListViewProps {
  projects: ProjectItem[];
  enableRichHover: boolean;
  onInspect: (project: ProjectItem) => void;
  onLinkClick: (
    e: React.MouseEvent<HTMLAnchorElement>,
    project: ProjectItem,
    kind: 'GitHub' | 'Live'
  ) => void;
}

function ProjectListView({
  projects,
  enableRichHover,
  onInspect,
  onLinkClick,
}: ProjectListViewProps) {
  const [hoveredProject, setHoveredProject] = useState<ProjectItem | null>(null);
  const pointerX = useMotionValue(-300);
  const pointerY = useMotionValue(-300);

  const springX = useSpring(pointerX, { stiffness: 260, damping: 24 });
  const springY = useSpring(pointerY, { stiffness: 260, damping: 24 });

  const handleContainerMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!enableRichHover) return;
    pointerX.set(e.clientX + 24);
    pointerY.set(e.clientY - 110);
  };

  return (
    <div
      onMouseMove={handleContainerMove}
      onMouseLeave={() => setHoveredProject(null)}
      className="relative divide-y divide-black/10 rounded-2xl border border-black/10 dark:divide-white/10 dark:border-white/10"
    >
      {projects.map((project) => (
        <div
          key={project.id}
          onMouseEnter={() => setHoveredProject(project)}
          onClick={() => onInspect(project)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onInspect(project);
            }
          }}
          data-cursor="View"
          className="group flex cursor-pointer flex-col gap-4 px-5 py-5 transition-colors duration-200 hover:bg-black/[0.025] sm:flex-row sm:items-center sm:justify-between sm:px-6 dark:hover:bg-white/[0.03]"
        >
          <div className="max-w-xl">
            <div className="flex flex-wrap items-center gap-2.5">
              <h3 className="font-display text-lg font-semibold text-[#0E0E14] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-violet-600 dark:text-[#F4F4F8] dark:group-hover:text-cyan-300">
                {project.title}
              </h3>
              <span className="rounded-full border border-black/10 px-2.5 py-0.5 font-mono text-[10px] text-slate-600 dark:border-white/15 dark:text-slate-300">
                {project.category}
              </span>
              <span className="font-mono text-[11px] text-slate-400">
                {project.scope}
              </span>
            </div>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
              {project.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div className="flex flex-wrap gap-1.5">
              {project.tech.slice(0, 3).map((t) => (
                <span
                  key={t}
                  className="rounded-md border border-black/10 px-2 py-0.5 font-mono text-[11px] text-slate-500 dark:border-white/10 dark:text-slate-400"
                >
                  {t}
                </span>
              ))}
            </div>
            <div className="flex items-center gap-3">
              <a
                href={project.githubUrl || '#repo-pending'}
                target={project.githubUrl ? '_blank' : undefined}
                rel={project.githubUrl ? 'noopener noreferrer' : undefined}
                onClick={(e) => onLinkClick(e, project, 'GitHub')}
                data-cursor="Open"
                className={`inline-flex items-center gap-1.5 text-xs font-medium ${
                  project.githubUrl
                    ? 'text-slate-700 hover:text-[#5b8cff] dark:text-slate-200 dark:hover:text-[#22d3ee]'
                    : 'text-slate-400 dark:text-slate-500'
                }`}
              >
                <Github className="h-3.5 w-3.5" />
                {project.githubUrl ? 'GitHub' : 'Private'}
              </a>
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => onLinkClick(e, project, 'Live')}
                  data-cursor="Open"
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#5b8cff] hover:text-[#22d3ee]"
                >
                  Live
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ) : null}
            </div>
          </div>
        </div>
      ))}

      {enableRichHover ? (
        <AnimatePresence>
          {hoveredProject ? (
            <motion.div
              key={hoveredProject.id}
              aria-hidden="true"
              style={{ x: springX, y: springY }}
              initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="pointer-events-none fixed top-0 left-0 z-40 hidden w-72 overflow-hidden rounded-2xl border border-cyan-400/40 bg-[#0D0D15] shadow-2xl shadow-violet-500/20 lg:block"
            >
              <div className="h-[175px] w-full overflow-hidden bg-[#070a11]">
                <ProjectPreviewScene projectId={hoveredProject.id} />
              </div>
              <div className="flex items-center justify-between px-3.5 py-2.5 text-xs text-slate-200">
                <span className="font-display font-medium">
                  {hoveredProject.title}
                </span>
                <span className="font-mono text-[10px] text-cyan-300">
                  {hoveredProject.category}
                </span>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      ) : null}
    </div>
  );
}
