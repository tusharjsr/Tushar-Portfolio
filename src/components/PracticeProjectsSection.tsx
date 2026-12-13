import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'framer-motion';
import {
  ArrowUpRight,
  Eye,
  ExternalLink,
  Globe,
  LayoutGrid,
  List,
  Monitor,
  Smartphone,
  Sparkles,
  X,
} from 'lucide-react';
import {
  PRACTICE_PROJECTS,
  PracticeFilterGroup,
  PracticeProjectItem,
} from '../data/resumeData';
import { PracticePreviewArt } from './PracticePreviewArt';

type FilterId = 'all' | PracticeFilterGroup;

const FILTER_TABS: { id: FilterId; label: string; count: number }[] = [
  { id: 'all', label: 'All Builds', count: PRACTICE_PROJECTS.length },
  {
    id: 'fullstack-apps',
    label: 'Full-Stack & Apps',
    count: PRACTICE_PROJECTS.filter((p) => p.group === 'fullstack-apps').length,
  },
  {
    id: 'frontend',
    label: 'Front-end',
    count: PRACTICE_PROJECTS.filter((p) => p.group === 'frontend').length,
  },
  {
    id: 'practice',
    label: 'Practice Lab',
    count: PRACTICE_PROJECTS.filter((p) => p.group === 'practice').length,
  },
];

export const PracticeProjectsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const [activeFilter, setActiveFilter] = useState<FilterId>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [previewProject, setPreviewProject] =
    useState<PracticeProjectItem | null>(null);
  const [previewViewport, setPreviewViewport] = useState<'desktop' | 'mobile'>(
    'desktop'
  );
  const [iframeLoaded, setIframeLoaded] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'start 22%'],
  });

  const stageScale = useTransform(
    scrollYProgress,
    [0, 1],
    [prefersReduced ? 1 : 0.965, 1]
  );
  const stageY = useTransform(
    scrollYProgress,
    [0, 1],
    [prefersReduced ? 0 : 28, 0]
  );

  const { scrollYProgress: driftProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const titleDrift = useTransform(
    driftProgress,
    [0, 1],
    [prefersReduced ? 0 : -20, prefersReduced ? 0 : 20]
  );

  useEffect(() => {
    if (!previewProject) return;
    setIframeLoaded(false);
    setPreviewViewport('desktop');
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewProject(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [previewProject]);

  const filteredProjects =
    activeFilter === 'all'
      ? PRACTICE_PROJECTS
      : PRACTICE_PROJECTS.filter((p) => p.group === activeFilter);

  return (
    <section
      id="practice"
      ref={sectionRef}
      className="relative overflow-x-clip py-24 sm:py-32"
      style={{ backgroundColor: 'var(--bg-canvas)' }}
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-8 lg:px-12">
        {/* Highlighted, Separate Architectural Frame */}
        <motion.div
          style={{
            scale: stageScale,
            y: stageY,
            borderColor: 'var(--border-strong)',
            backgroundColor: 'var(--bg-elevated)',
            boxShadow: 'var(--card-shadow)',
          }}
          className="relative overflow-hidden rounded-3xl border"
        >
          {/* Subtle Top Signature Tan Accent Hairline */}
          <div
            aria-hidden="true"
            className="h-[3px] w-full"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, var(--accent-gold) 22%, var(--accent) 50%, var(--accent-gold) 78%, transparent 100%)',
            }}
          />

          {/* Separate Highlighted Top Espresso-Beige Header Band */}
          <div
            className="relative border-b px-6 py-10 sm:px-10 sm:py-12 lg:px-12"
            style={{
              borderColor: 'var(--border-hairline)',
              backgroundColor: 'var(--bg-surface)',
            }}
          >
            {/* Soft warm radial glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full blur-[95px] opacity-30"
              style={{ backgroundColor: 'var(--accent-gold)' }}
            />

            <div className="relative z-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
              <div>
                <div className="mb-4 flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-[0.22em]">
                  <span style={{ color: 'var(--accent)' }}>06</span>
                  <span style={{ color: 'var(--border-strong)' }}>—</span>
                  <span style={{ color: 'var(--ink-secondary)' }}>
                    Personal Lab &amp; Archive
                  </span>
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px] tracking-[0.14em]"
                    style={{
                      borderColor: 'var(--accent)',
                      backgroundColor: 'var(--accent-soft)',
                      color: 'var(--accent)',
                    }}
                  >
                    <Sparkles className="h-2.5 w-2.5" />
                    12 Live Builds
                  </span>
                </div>

                <motion.h2
                  style={{ x: titleDrift }}
                  className="font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-[-0.04em] sm:text-5xl lg:text-[3.8rem]"
                >
                  Practice{' '}
                  <span
                    className="font-serif italic font-normal capitalize tracking-[-0.02em]"
                    style={{ color: 'var(--accent)' }}
                  >
                    Projects
                  </span>
                </motion.h2>
              </div>

              <div className="max-w-md space-y-2.5">
                <p
                  className="text-sm leading-relaxed sm:text-[0.96rem]"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  A separate showcase of self-initiated full-stack apps, storefronts,
                  dashboards, and React UI builds — every project is deployed live on
                  Netlify and ready to explore.
                </p>
                <div
                  className="flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.16em]"
                  style={{ color: 'var(--ink-muted)' }}
                >
                  <span className="inline-flex items-center gap-1.5">
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: 'var(--status-live)' }}
                    />
                    All 12 Links Live
                  </span>
                  <span>·</span>
                  <span>Balanced 3-Col Showcase</span>
                </div>
              </div>
            </div>

            {/* Filter Pills + Grid / List Toggle */}
            <div
              className="relative z-10 mt-9 flex flex-col justify-between gap-4 border-t pt-6 md:flex-row md:items-center"
              style={{ borderColor: 'var(--border-hairline)' }}
            >
              <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
                {FILTER_TABS.map((tab) => {
                  const isActive = activeFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveFilter(tab.id)}
                      className="relative shrink-0 rounded-full border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors cursor-pointer"
                      style={{
                        borderColor: isActive
                          ? 'var(--accent)'
                          : 'var(--border-hairline)',
                        color: isActive
                          ? 'var(--btn-ink)'
                          : 'var(--ink-secondary)',
                      }}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="practice-filter-pill"
                          transition={{
                            type: 'spring',
                            stiffness: 380,
                            damping: 32,
                          }}
                          className="absolute inset-0 rounded-full"
                          style={{ backgroundColor: 'var(--accent)' }}
                        />
                      )}
                      <span className="relative z-10 tabular-nums">
                        {tab.label} ({String(tab.count).padStart(2, '0')})
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* View Mode Toggle */}
              <div
                className="inline-flex w-fit items-center gap-1 self-start rounded-full border p-1 md:self-auto"
                style={{
                  borderColor: 'var(--border-hairline)',
                  backgroundColor: 'var(--bg-elevated)',
                }}
                role="group"
                aria-label="Project view mode"
              >
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors cursor-pointer"
                  style={{
                    backgroundColor:
                      viewMode === 'grid' ? 'var(--accent)' : 'transparent',
                    color:
                      viewMode === 'grid'
                        ? 'var(--btn-ink)'
                        : 'var(--ink-secondary)',
                  }}
                >
                  <LayoutGrid className="h-3 w-3" />
                  <span>Grid</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('list')}
                  className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors cursor-pointer"
                  style={{
                    backgroundColor:
                      viewMode === 'list' ? 'var(--accent)' : 'transparent',
                    color:
                      viewMode === 'list'
                        ? 'var(--btn-ink)'
                        : 'var(--ink-secondary)',
                  }}
                >
                  <List className="h-3 w-3" />
                  <span>Index</span>
                </button>
              </div>
            </div>
          </div>

          {/* Perfectly Balanced Content Stage */}
          <div className="p-6 sm:p-10 lg:p-12">
            {viewMode === 'grid' ? (
              <motion.div
                layout
                className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
              >
                <AnimatePresence mode="popLayout">
                  {filteredProjects.map((project, idx) => (
                    <motion.article
                      key={project.id}
                      layout
                      initial={{ opacity: 0, y: 24 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{
                        duration: 0.48,
                        delay: (idx % 3) * 0.06,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)]"
                      style={{
                        borderColor: 'var(--border-hairline)',
                        backgroundColor: 'var(--bg-canvas)',
                      }}
                    >
                      {/* Uniform 16:10 Visual Preview with Hover Eye Quick-View */}
                      <div
                        className="relative overflow-hidden border-b"
                        style={{ borderColor: 'var(--border-hairline)' }}
                      >
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-cursor="LIVE"
                          aria-label={`Open ${project.title} live website`}
                          className="block"
                        >
                          <PracticePreviewArt project={project} />
                        </a>

                        {/* Hover Backdrop + Signature Eye Preview Button */}
                        <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center gap-2.5 bg-[#241A14]/0 opacity-0 transition-all duration-300 group-hover:bg-[#241A14]/38 group-hover:opacity-100">
                          <button
                            type="button"
                            onClick={() => setPreviewProject(project)}
                            aria-label={`Quick preview ${project.title}`}
                            className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full border border-[#F2E9DD]/35 bg-[#241A14]/88 px-3.5 py-2 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[#F2E9DD] backdrop-blur-md transition-all duration-200 hover:border-[#C89666] hover:bg-[#C89666] hover:text-[#1A1410] cursor-pointer"
                          >
                            <Eye className="h-3.5 w-3.5" />
                            <span>Preview</span>
                          </button>
                          <a
                            href={project.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Visit ${project.title} on Netlify`}
                            className="pointer-events-auto inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#FAF6F0] text-[#2B1E16] transition-transform duration-200 hover:scale-105"
                          >
                            <ArrowUpRight className="h-4 w-4" />
                          </a>
                        </div>

                        {/* Top-left Highlight Tag on Top 3 Featured Builds */}
                        {project.featured && (
                          <span className="pointer-events-none absolute left-3 top-3 z-10 rounded-full border border-[#C89666]/60 bg-[#241A14]/82 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-[#DFBC94] backdrop-blur-sm">
                            Highlight
                          </span>
                        )}
                      </div>

                      {/* Uniform Card Metadata Footer */}
                      <div className="flex flex-1 flex-col justify-between p-5">
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className="font-mono text-[10px] font-medium uppercase tracking-[0.16em]"
                              style={{ color: 'var(--accent)' }}
                            >
                              {project.categoryLabel}
                            </span>
                            <span
                              className="font-mono text-[10px] tabular-nums"
                              style={{ color: 'var(--ink-muted)' }}
                            >
                              #{project.index}
                            </span>
                          </div>

                          <h3 className="mt-2 font-display text-lg font-bold leading-snug tracking-tight transition-colors duration-200 group-hover:text-[var(--accent)]">
                            <a
                              href={project.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="outline-none"
                            >
                              {project.title}
                            </a>
                          </h3>

                          <p
                            className="mt-1.5 line-clamp-2 text-xs leading-relaxed"
                            style={{ color: 'var(--ink-secondary)' }}
                          >
                            {project.summary}
                          </p>
                        </div>

                        <div
                          className="mt-5 flex items-center justify-between border-t pt-3.5"
                          style={{ borderColor: 'var(--border-hairline)' }}
                        >
                          <button
                            type="button"
                            onClick={() => setPreviewProject(project)}
                            className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors hover:text-[var(--accent)] cursor-pointer"
                            style={{ color: 'var(--ink-muted)' }}
                          >
                            <Eye className="h-3 w-3" />
                            <span>Quick View</span>
                          </button>

                          <a
                            href={project.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-mono text-[10px] font-medium uppercase tracking-[0.14em] transition-colors hover:text-[var(--accent)]"
                            style={{ color: 'var(--ink-primary)' }}
                          >
                            <span>Live Demo</span>
                            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </a>
                        </div>
                      </div>
                    </motion.article>
                  ))}
                </AnimatePresence>
              </motion.div>
            ) : (
              /* Sleek Editorial Index Table View */
              <div
                className="overflow-hidden rounded-2xl border divide-y"
                style={{
                  borderColor: 'var(--border-hairline)',
                  backgroundColor: 'var(--bg-canvas)',
                }}
              >
                {filteredProjects.map((project, idx) => (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: idx * 0.025 }}
                    className="group grid grid-cols-1 items-center gap-3 px-5 py-4 transition-colors duration-200 hover:bg-[var(--bg-surface)] md:grid-cols-12"
                    style={{ borderColor: 'var(--border-hairline)' }}
                  >
                    <div className="flex items-baseline gap-4 md:col-span-4">
                      <span
                        className="font-mono text-xs tabular-nums"
                        style={{ color: 'var(--accent)' }}
                      >
                        {project.index}
                      </span>
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-display text-base font-bold tracking-tight transition-colors group-hover:text-[var(--accent)]"
                      >
                        {project.title}
                      </a>
                    </div>

                    <div className="md:col-span-3">
                      <span
                        className="inline-flex rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em]"
                        style={{
                          borderColor: 'var(--border-hairline)',
                          backgroundColor: 'var(--bg-elevated)',
                          color: 'var(--ink-secondary)',
                        }}
                      >
                        {project.categoryLabel}
                      </span>
                    </div>

                    <div
                      className="hidden items-center gap-1.5 font-mono text-[11px] truncate md:col-span-3 md:flex"
                      style={{ color: 'var(--ink-muted)' }}
                    >
                      <Globe className="h-3 w-3 shrink-0" />
                      <span className="truncate">{project.domainSlug}</span>
                    </div>

                    <div className="flex items-center gap-2 md:col-span-2 md:justify-end">
                      <button
                        type="button"
                        onClick={() => setPreviewProject(project)}
                        aria-label={`Preview ${project.title}`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full border transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer"
                        style={{ borderColor: 'var(--border-hairline)' }}
                      >
                        <Eye className="h-3.5 w-3.5" />
                      </button>
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-full border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--btn-ink)]"
                        style={{ borderColor: 'var(--border-strong)' }}
                      >
                        <span>Visit</span>
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>

          {/* Balanced Bottom Summary Ribbon */}
          <div
            className="flex flex-wrap items-center justify-between gap-3 border-t px-6 py-4 font-mono text-[10px] uppercase tracking-[0.16em] sm:px-10 lg:px-12"
            style={{
              borderColor: 'var(--border-hairline)',
              backgroundColor: 'var(--bg-surface)',
              color: 'var(--ink-muted)',
            }}
          >
            <span>
              Showing{' '}
              <strong style={{ color: 'var(--ink-primary)' }} className="tabular-nums">
                {String(filteredProjects.length).padStart(2, '0')}
              </strong>{' '}
              of {PRACTICE_PROJECTS.length} live Netlify deployments
            </span>
            <span>Hover any card &amp; tap Preview or open live directly ↗</span>
          </div>
        </motion.div>
      </div>

      {/* Responsive Live Netlify Preview Modal */}
      <AnimatePresence>
        {previewProject && (
          <div
            className="fixed inset-0 z-[95] flex items-center justify-center p-3 sm:p-6 no-print"
            role="dialog"
            aria-modal="true"
            aria-label={`Live preview of ${previewProject.title}`}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setPreviewProject(null)}
              className="fixed inset-0 bg-[#1A1410]/75 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.96 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 flex h-[86vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border shadow-2xl"
              style={{
                borderColor: 'var(--border-strong)',
                backgroundColor: 'var(--bg-canvas)',
              }}
            >
              {/* Modal Top Toolbar */}
              <div
                className="flex flex-wrap items-center justify-between gap-3 border-b px-4 py-3 sm:px-6"
                style={{
                  borderColor: 'var(--border-hairline)',
                  backgroundColor: 'var(--bg-surface)',
                }}
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em]">
                    <span style={{ color: 'var(--accent)' }}>
                      #{previewProject.index} · {previewProject.categoryLabel}
                    </span>
                  </div>
                  <h3 className="truncate font-display text-base font-bold sm:text-lg">
                    {previewProject.title}
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  {/* Desktop / Mobile preview switch */}
                  <div
                    className="hidden items-center gap-1 rounded-full border p-1 sm:flex"
                    style={{
                      borderColor: 'var(--border-hairline)',
                      backgroundColor: 'var(--bg-elevated)',
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setPreviewViewport('desktop')}
                      aria-label="Desktop viewport preview"
                      className="rounded-full p-1.5 transition-colors cursor-pointer"
                      style={{
                        backgroundColor:
                          previewViewport === 'desktop'
                            ? 'var(--accent)'
                            : 'transparent',
                        color:
                          previewViewport === 'desktop'
                            ? 'var(--btn-ink)'
                            : 'var(--ink-secondary)',
                      }}
                    >
                      <Monitor className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setPreviewViewport('mobile')}
                      aria-label="Mobile viewport preview"
                      className="rounded-full p-1.5 transition-colors cursor-pointer"
                      style={{
                        backgroundColor:
                          previewViewport === 'mobile'
                            ? 'var(--accent)'
                            : 'transparent',
                        color:
                          previewViewport === 'mobile'
                            ? 'var(--btn-ink)'
                            : 'var(--ink-secondary)',
                      }}
                    >
                      <Smartphone className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <a
                    href={previewProject.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-mono text-[10px] font-medium uppercase tracking-[0.14em] transition-colors hover:bg-[var(--accent-hover)]"
                    style={{
                      backgroundColor: 'var(--accent)',
                      color: 'var(--btn-ink)',
                    }}
                  >
                    <span>Open Live</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>

                  <button
                    type="button"
                    onClick={() => setPreviewProject(null)}
                    aria-label="Close live preview"
                    className="flex h-8 w-8 items-center justify-center rounded-full border transition-colors hover:border-[var(--accent)] cursor-pointer"
                    style={{ borderColor: 'var(--border-strong)' }}
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Embedded Live Site Stage */}
              <div className="relative flex flex-1 items-center justify-center overflow-auto bg-[#241A14] p-3 sm:p-5">
                {!iframeLoaded && (
                  <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-2 text-center font-mono text-xs text-[#CABAA7]">
                    <span className="h-5 w-5 animate-spin rounded-full border-2 border-[#C89666] border-t-transparent" />
                    <span>Loading {previewProject.domainSlug}…</span>
                  </div>
                )}

                <div
                  className={`h-full overflow-hidden rounded-xl border border-[#F2E9DD]/18 bg-white shadow-2xl transition-all duration-300 ${
                    previewViewport === 'mobile' ? 'w-[390px] max-w-full' : 'w-full'
                  }`}
                >
                  <iframe
                    src={previewProject.url}
                    title={previewProject.title}
                    onLoad={() => setIframeLoaded(true)}
                    className="h-full w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>

              {/* Fallback info strip */}
              <div
                className="flex flex-wrap items-center justify-between gap-2 border-t px-4 py-2.5 font-mono text-[10px] sm:px-6"
                style={{
                  borderColor: 'var(--border-hairline)',
                  backgroundColor: 'var(--bg-surface)',
                  color: 'var(--ink-muted)',
                }}
              >
                <span className="truncate">{previewProject.url}</span>
                <span>
                  If embedded preview is restricted by browser, use &ldquo;Open Live&rdquo; above.
                </span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
