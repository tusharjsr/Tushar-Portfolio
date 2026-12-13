import React, { useRef } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  MotionValue,
  useReducedMotion,
} from 'framer-motion';
import {
  ArrowUpRight,
  Building2,
  Calendar,
  Play,
  Layers,
} from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/resumeData';
import { Magnetic } from './Magnetic';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem, initialTab?: 'study' | 'demo') => void;
}

interface StackedCardProps {
  project: ProjectItem;
  index: number;
  total: number;
  parentProgress: MotionValue<number>;
  onSelect: (project: ProjectItem, initialTab?: 'study' | 'demo') => void;
}

const StackedProjectCard: React.FC<StackedCardProps> = ({
  project,
  index,
  total,
  parentProgress,
  onSelect,
}) => {
  const cardWrapperRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const targetScale = 1 - (total - 1 - index) * 0.048;
  const startRange = index / total;
  const cardScale = useTransform(
    parentProgress,
    [startRange, 1],
    [1, prefersReduced ? 1 : targetScale]
  );

  const dimOpacity = useTransform(
    parentProgress,
    [startRange, Math.min(startRange + 0.45, 1)],
    [0, index === total - 1 || prefersReduced ? 0 : 0.28]
  );

  // Subtle internal photo parallax zoom as card enters viewport
  const { scrollYProgress: entryProgress } = useScroll({
    target: cardWrapperRef,
    offset: ['start end', 'start start'],
  });
  const imageScale = useTransform(
    entryProgress,
    [0, 1],
    [prefersReduced ? 1 : 1.16, 1]
  );

  const topOffset = 84 + index * 24;

  return (
    <div
      ref={cardWrapperRef}
      className="sticky mb-12 last:mb-0"
      style={{ top: `${topOffset}px`, zIndex: index + 10 }}
    >
      <motion.article
        style={{
          scale: cardScale,
          transformOrigin: 'top center',
          borderColor: 'var(--border-strong)',
          backgroundColor: 'var(--bg-elevated)',
          boxShadow: 'var(--card-shadow)',
        }}
        className="relative overflow-hidden rounded-3xl border transition-colors duration-300 hover:border-[var(--accent)]"
      >
        {/* Subtle warm espresso depth overlay when card is recessed under the next stacked card */}
        <motion.div
          aria-hidden="true"
          style={{ opacity: dimOpacity, backgroundColor: 'var(--dim-overlay)' }}
          className="pointer-events-none absolute inset-0 z-30"
        />

        {/* Top Architectural Index Ridge (always visible when stacked!) */}
        <div
          className="flex flex-wrap items-center justify-between gap-3 border-b px-5 py-3.5 sm:px-8"
          style={{
            borderColor: 'var(--border-hairline)',
            backgroundColor: 'var(--bg-surface)',
          }}
        >
          <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em]">
            <span style={{ color: 'var(--accent)' }} className="font-semibold">
              PROJECT {project.index} / 0{total}
            </span>
            <span style={{ color: 'var(--border-strong)' }}>·</span>
            <span
              className="hidden sm:inline"
              style={{ color: 'var(--ink-secondary)' }}
            >
              {project.category}
            </span>
            <span
              className="sm:hidden truncate max-w-[160px]"
              style={{ color: 'var(--ink-secondary)' }}
            >
              {project.shortTitle}
            </span>
          </div>

          <div className="flex items-center gap-3 font-mono text-[11px]">
            <span
              className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px] uppercase tracking-[0.14em]"
              style={{
                borderColor:
                  project.id === 'erp' ? 'var(--accent)' : 'var(--border-hairline)',
                backgroundColor:
                  project.id === 'erp' ? 'var(--accent-soft)' : 'var(--bg-canvas)',
                color:
                  project.id === 'erp' ? 'var(--accent)' : 'var(--ink-secondary)',
              }}
            >
              {project.id === 'erp' && (
                <span
                  className="h-1.5 w-1.5 rounded-full animate-pulse"
                  style={{ backgroundColor: 'var(--accent)' }}
                />
              )}
              {project.status}
            </span>
            <span
              className="hidden md:inline-flex items-center gap-1 tabular-nums"
              style={{ color: 'var(--ink-muted)' }}
            >
              <Calendar className="h-3 w-3" />
              {project.period}
            </span>
          </div>
        </div>

        {/* Main Split Showcase Grid */}
        <div className="grid grid-cols-1 gap-0 lg:grid-cols-12">
          {/* Left Narrative & Tech Stack */}
          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6 lg:p-10">
            <div>
              <div
                className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em]"
                style={{ color: 'var(--ink-muted)' }}
              >
                <Building2 className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                <span>{project.company}</span>
                <span className="md:hidden">· {project.period}</span>
              </div>

              <h3 className="mt-3 font-display text-2xl font-extrabold leading-[1.08] tracking-[-0.03em] sm:text-3xl lg:text-[2.2rem]">
                {project.title}
              </h3>

              <p
                className="mt-4 text-sm leading-relaxed sm:text-[0.98rem]"
                style={{ color: 'var(--ink-secondary)' }}
              >
                {project.tagline}
              </p>

              {/* Key Highlights Preview */}
              <ul className="mt-5 space-y-2.5">
                {project.bullets.map((bullet, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-xs leading-relaxed sm:text-[0.86rem]"
                    style={{ color: 'var(--ink-primary)' }}
                  >
                    <span
                      className="mt-2 h-1 w-1 shrink-0 rounded-full"
                      style={{ backgroundColor: 'var(--accent)' }}
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 space-y-5">
              {/* Stack Chips */}
              <div
                className="flex flex-wrap gap-1.5 border-t pt-5"
                style={{ borderColor: 'var(--border-hairline)' }}
              >
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.08em]"
                    style={{
                      borderColor: 'var(--border-hairline)',
                      backgroundColor: 'var(--bg-surface)',
                      color: 'var(--ink-primary)',
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3">
                <Magnetic strength={0.2}>
                  <button
                    type="button"
                    onClick={() => onSelect(project, 'study')}
                    data-cursor="INSPECT"
                    className="group inline-flex items-center gap-2 rounded-full px-5 py-3 font-mono text-[11px] font-medium uppercase tracking-[0.14em] transition-all duration-300 hover:bg-[var(--accent-hover)] hover:shadow-[0_10px_30px_var(--accent-glow)] cursor-pointer"
                    style={{
                      backgroundColor: 'var(--accent)',
                      color: 'var(--btn-ink)',
                    }}
                  >
                    <span>Case Study</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </Magnetic>

                <button
                  type="button"
                  onClick={() => onSelect(project, 'demo')}
                  data-cursor="LIVE"
                  className="inline-flex items-center gap-2 rounded-full border px-5 py-3 font-mono text-[11px] font-medium uppercase tracking-[0.14em] transition-all duration-300 hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer"
                  style={{
                    borderColor: 'var(--border-strong)',
                    backgroundColor: 'var(--bg-surface)',
                    color: 'var(--ink-primary)',
                  }}
                >
                  <Play className="h-3 w-3 fill-current" />
                  <span>Interactive UI Demo</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Bespoke Studio Render with Scroll-Linked Zoom */}
          <div
            onClick={() => onSelect(project, 'demo')}
            data-cursor="VIEW"
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelect(project, 'demo');
              }
            }}
            aria-label={`Open ${project.title} interactive demo`}
            className="group relative flex flex-col justify-between overflow-hidden border-t bg-[#1E1611] lg:col-span-6 lg:border-l lg:border-t-0 cursor-pointer"
            style={{ borderColor: 'var(--border-hairline)' }}
          >
            <div className="relative aspect-[16/11] w-full overflow-hidden lg:h-full lg:aspect-auto lg:min-h-[430px]">
              <motion.img
                src={project.image}
                alt={project.imageAlt}
                style={{ scale: imageScale }}
                className="img-warm-grade h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#1E1611]/82 via-[#1E1611]/12 to-transparent"
              />

              {/* Subtle bottom module strip inside photo edge */}
              <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap gap-1.5">
                  {project.modules.slice(0, 3).map((mod) => (
                    <span
                      key={mod}
                      className="inline-flex items-center gap-1 rounded-full border border-[#F2E9DD]/20 bg-[#1E1611]/72 px-2.5 py-1 font-mono text-[10px] text-[#F2E9DD] backdrop-blur-md"
                    >
                      <Layers className="h-2.5 w-2.5 text-[#C89666]" />
                      {mod}
                    </span>
                  ))}
                </div>
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#F2E9DD]/25 bg-[#1E1611]/72 text-[#F2E9DD] backdrop-blur-md transition-all duration-300 group-hover:border-[#C89666] group-hover:bg-[#C89666] group-hover:text-[#1A1410]">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </motion.article>
    </div>
  );
};

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  onSelectProject,
}) => {
  const deckRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: deckRef,
    offset: ['start start', 'end end'],
  });

  return (
    <section
      id="projects"
      className="relative border-y py-24 sm:py-32"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border-hairline)',
      }}
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {/* Section Intro Header */}
        <div className="mb-14 flex flex-col justify-between gap-8 lg:mb-20 lg:flex-row lg:items-end">
          <div>
            <div className="mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em]">
              <span style={{ color: 'var(--accent)' }}>05</span>
              <span style={{ color: 'var(--border-strong)' }}>—</span>
              <span style={{ color: 'var(--ink-secondary)' }}>Project Experience</span>
            </div>
            <h2 className="font-display text-4xl font-extrabold uppercase tracking-[-0.04em] leading-[0.95] sm:text-6xl lg:text-[4.3rem]">
              Flagship{' '}
              <span
                className="font-serif italic font-normal capitalize tracking-[-0.02em]"
                style={{ color: 'var(--accent)' }}
              >
                Systems
              </span>
            </h2>
          </div>

          <div className="max-w-md space-y-2">
            <p
              className="text-sm leading-relaxed sm:text-base"
              style={{ color: 'var(--ink-secondary)' }}
            >
              Scroll through the stacked showcase cards below — each production system
              includes a full architectural breakdown and an interactive mini UI sandbox.
            </p>
            <p
              className="font-mono text-[10px] uppercase tracking-[0.2em]"
              style={{ color: 'var(--accent)' }}
            >
              ↓ Scroll-Stacking Deck · Click any plate to launch live demo
            </p>
          </div>
        </div>

        {/* Sticky Stacking Perspective Deck */}
        <div ref={deckRef} className="relative pb-6">
          {PROJECTS.map((project, index) => (
            <StackedProjectCard
              key={project.id}
              project={project}
              index={index}
              total={PROJECTS.length}
              parentProgress={scrollYProgress}
              onSelect={onSelectProject}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
