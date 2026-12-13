import React, { useRef, useState } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'framer-motion';
import {
  Code2,
  Cpu,
  Database,
  GitBranch,
  Layers,
  Server,
  ChevronRight,
} from 'lucide-react';
import {
  ARCHITECTURE_TIERS,
  SKILL_CATEGORIES,
  SkillCategory,
} from '../data/resumeData';

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  frontend: <Layers className="h-4 w-4" />,
  backend: <Server className="h-4 w-4" />,
  databases: <Database className="h-4 w-4" />,
  languages: <Code2 className="h-4 w-4" />,
  application: <Cpu className="h-4 w-4" />,
  tools: <GitBranch className="h-4 w-4" />,
};

interface SpotlightCardProps {
  category: SkillCategory;
  index: number;
}

const SpotlightSkillCard: React.FC<SpotlightCardProps> = ({ category, index }) => {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <motion.div
      ref={cardRef}
      layout
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{
        duration: 0.48,
        delay: index * 0.05,
        ease: [0.22, 1, 0.36, 1],
      }}
      onMouseMove={handleMouseMove}
      className="group relative overflow-hidden rounded-2xl border p-6 sm:p-7 transition-colors duration-300 hover:border-[var(--accent)]"
      style={{
        borderColor: 'var(--border-hairline)',
        backgroundColor: 'var(--bg-elevated)',
      }}
    >
      {/* Subtle mouse-tracking radial copper highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(380px circle at var(--mx, 50%) var(--my, 50%), var(--accent-soft), transparent 65%)',
        }}
      />

      <div className="relative z-10 flex h-full flex-col justify-between gap-6">
        <div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span
                className="flex h-9 w-9 items-center justify-center rounded-xl border transition-colors duration-300 group-hover:border-[var(--accent)] group-hover:text-[var(--accent)]"
                style={{
                  borderColor: 'var(--border-hairline)',
                  backgroundColor: 'var(--bg-surface)',
                  color: 'var(--ink-secondary)',
                }}
              >
                {CATEGORY_ICONS[category.id]}
              </span>
              <span
                className="font-mono text-[11px] uppercase tracking-[0.18em]"
                style={{ color: 'var(--accent)' }}
              >
                {category.index}
              </span>
            </div>
            <span
              className="rounded-full border px-2.5 py-0.5 font-mono text-[10px] tabular-nums"
              style={{
                borderColor: 'var(--border-hairline)',
                color: 'var(--ink-muted)',
              }}
            >
              {category.items.length} skills
            </span>
          </div>

          <h3 className="mt-5 font-display text-xl font-bold tracking-tight sm:text-[1.35rem]">
            {category.title}
          </h3>
          <p
            className="mt-2 text-sm leading-relaxed"
            style={{ color: 'var(--ink-secondary)' }}
          >
            {category.description}
          </p>
        </div>

        {/* Crisp Technical Badges */}
        <div className="flex flex-wrap gap-2 pt-2 border-t" style={{ borderColor: 'var(--border-hairline)' }}>
          {category.items.map((skill) => (
            <span
              key={skill}
              className="inline-flex items-center rounded-lg border px-3 py-1.5 font-mono text-[11px] font-medium transition-all duration-200 group-hover:border-[var(--border-strong)] hover:!border-[var(--accent)] hover:!text-[var(--accent)]"
              style={{
                borderColor: 'var(--border-hairline)',
                backgroundColor: 'var(--bg-surface)',
                color: 'var(--ink-primary)',
              }}
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export const SkillsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const [activeTierId, setActiveTierId] = useState<string>(ARCHITECTURE_TIERS[0].id);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const headingX = useTransform(
    scrollYProgress,
    [0, 1],
    [prefersReduced ? 0 : 28, prefersReduced ? 0 : -28]
  );

  const visibleCategories =
    selectedFilter === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.id === selectedFilter);

  const activeTier =
    ARCHITECTURE_TIERS.find((t) => t.id === activeTierId) ?? ARCHITECTURE_TIERS[0];

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative overflow-x-clip border-y py-24 sm:py-32"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border-hairline)',
      }}
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {/* Section Header with subtle scroll drift */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <div className="mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em]">
              <span style={{ color: 'var(--accent)' }}>03</span>
              <span style={{ color: 'var(--border-strong)' }}>—</span>
              <span style={{ color: 'var(--ink-secondary)' }}>Technical Arsenal</span>
            </div>
            <motion.h2
              style={{ x: headingX }}
              className="font-display text-4xl font-extrabold uppercase tracking-[-0.04em] sm:text-6xl lg:text-[4.2rem] leading-[0.95]"
            >
              Skills &amp;{' '}
              <span
                className="font-serif italic font-normal capitalize tracking-[-0.02em]"
                style={{ color: 'var(--accent)' }}
              >
                Stack
              </span>
            </motion.h2>
          </div>

          <p
            className="max-w-md text-sm leading-relaxed sm:text-base"
            style={{ color: 'var(--ink-secondary)' }}
          >
            A balanced full-stack toolkit bridging responsive React interfaces, enterprise
            .NET services, relational databases, and reliable production tooling.
          </p>
        </div>

        {/* Interactive Filter Tabs */}
        <div className="mt-10 flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
          {[
            {
              id: 'all',
              label: `All Disciplines (${SKILL_CATEGORIES.reduce(
                (acc, c) => acc + c.items.length,
                0
              )})`,
            },
            ...SKILL_CATEGORIES.map((c) => ({
              id: c.id,
              label: `${c.shortLabel} (${c.items.length})`,
            })),
          ].map((tab) => {
            const active = selectedFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSelectedFilter(tab.id)}
                className="relative shrink-0 rounded-full border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors cursor-pointer"
                style={{
                  borderColor: active ? 'var(--accent)' : 'var(--border-hairline)',
                  color: active ? 'var(--btn-ink)' : 'var(--ink-secondary)',
                }}
              >
                {active && (
                  <motion.span
                    layoutId="skill-filter-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-0 rounded-full"
                    style={{ backgroundColor: 'var(--accent)' }}
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* 6-Card Architectural Skills Grid */}
        <motion.div
          layout
          className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category, idx) => (
              <SpotlightSkillCard key={category.id} category={category} index={idx} />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Interactive Full-Stack Architecture Pipeline */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 overflow-hidden rounded-2xl border p-6 sm:p-8 lg:p-10"
          style={{
            borderColor: 'var(--border-hairline)',
            backgroundColor: 'var(--bg-canvas)',
          }}
        >
          <div className="flex flex-wrap items-center justify-between gap-4 border-b pb-5" style={{ borderColor: 'var(--border-hairline)' }}>
            <div>
              <span
                className="font-mono text-[10px] uppercase tracking-[0.22em]"
                style={{ color: 'var(--accent)' }}
              >
                Interactive Blueprint
              </span>
              <h3 className="mt-1 font-display text-xl font-bold tracking-tight sm:text-2xl">
                End-to-End Request &amp; Delivery Flow
              </h3>
            </div>
            <span
              className="font-mono text-[11px]"
              style={{ color: 'var(--ink-muted)' }}
            >
              Click a tier to inspect tools →
            </span>
          </div>

          {/* 5 Interactive Pipeline Nodes */}
          <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {ARCHITECTURE_TIERS.map((tier, idx) => {
              const isActive = tier.id === activeTierId;
              return (
                <div key={tier.id} className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveTierId(tier.id)}
                    className="relative flex w-full flex-col items-start rounded-xl border p-4 text-left transition-all duration-300 cursor-pointer"
                    style={{
                      borderColor: isActive ? 'var(--accent)' : 'var(--border-hairline)',
                      backgroundColor: isActive
                        ? 'var(--accent-soft)'
                        : 'var(--bg-surface)',
                    }}
                  >
                    <span
                      className="font-mono text-[10px] tracking-[0.18em]"
                      style={{
                        color: isActive ? 'var(--accent)' : 'var(--ink-muted)',
                      }}
                    >
                      TIER {tier.step}
                    </span>
                    <span className="mt-1.5 font-display text-sm font-bold tracking-tight">
                      {tier.label}
                    </span>
                    <span
                      className="mt-2 font-mono text-[10px] truncate w-full"
                      style={{ color: 'var(--ink-secondary)' }}
                    >
                      {tier.tools[0]} + {tier.tools.length - 1}
                    </span>
                  </button>
                  {idx < ARCHITECTURE_TIERS.length - 1 && (
                    <ChevronRight
                      className="hidden h-4 w-4 shrink-0 lg:block"
                      style={{
                        color: isActive ? 'var(--accent)' : 'var(--border-strong)',
                      }}
                    />
                  )}
                </div>
              );
            })}
          </div>

          {/* Active Tier Detail Plate */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTier.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28 }}
              className="mt-6 grid grid-cols-1 items-center gap-6 rounded-xl border p-5 sm:p-6 lg:grid-cols-12"
              style={{
                borderColor: 'var(--border-hairline)',
                backgroundColor: 'var(--bg-surface)',
              }}
            >
              <div className="lg:col-span-7">
                <p
                  className="font-mono text-[10px] uppercase tracking-[0.2em]"
                  style={{ color: 'var(--accent)' }}
                >
                  {activeTier.step} · {activeTier.label}
                </p>
                <h4 className="mt-1 font-display text-lg font-bold tracking-tight sm:text-xl">
                  {activeTier.headline}
                </h4>
                <p
                  className="mt-2 text-sm leading-relaxed"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  {activeTier.responsibility}
                </p>
              </div>
              <div className="flex flex-wrap gap-2 lg:col-span-5 lg:justify-end">
                {activeTier.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-full border px-3.5 py-1.5 font-mono text-[11px] font-medium"
                    style={{
                      borderColor: 'var(--accent)',
                      backgroundColor: 'var(--bg-canvas)',
                      color: 'var(--ink-primary)',
                    }}
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
