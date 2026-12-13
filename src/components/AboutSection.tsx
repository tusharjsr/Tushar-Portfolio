import React, { useRef } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  MotionValue,
  useReducedMotion,
} from 'framer-motion';
import { PROFILE } from '../data/resumeData';

interface ScrubWordProps {
  word: string;
  range: [number, number];
  progress: MotionValue<number>;
  highlighted: boolean;
}

const ScrubWord: React.FC<ScrubWordProps> = ({
  word,
  range,
  progress,
  highlighted,
}) => {
  const prefersReduced = useReducedMotion();
  const opacity = useTransform(progress, range, [prefersReduced ? 1 : 0.16, 1]);
  const y = useTransform(progress, range, [prefersReduced ? 0 : 4, 0]);

  return (
    <span className="relative mr-[0.28em] inline-block">
      <motion.span
        style={{
          opacity,
          y,
          color: highlighted ? 'var(--accent)' : 'var(--ink-primary)',
        }}
        className={
          highlighted
            ? 'inline-block font-serif italic font-normal text-[1.09em] tracking-[-0.01em]'
            : 'inline-block font-medium'
        }
      >
        {word}
      </motion.span>
    </span>
  );
};

export const AboutSection: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);
  const words = PROFILE.objective.split(' ');

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 82%'],
  });

  const barScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="about"
      ref={containerRef}
      className="relative lg:min-h-[165vh] py-20 lg:py-0"
      style={{ backgroundColor: 'var(--bg-canvas)' }}
    >
      <div className="lg:sticky lg:top-0 lg:flex lg:min-h-screen lg:flex-col lg:justify-center">
        <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12 py-12 lg:py-20">
          {/* Editorial Section Eyebrow */}
          <div
            className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b pb-5"
            style={{ borderColor: 'var(--border-hairline)' }}
          >
            <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em]">
              <span style={{ color: 'var(--accent)' }}>02</span>
              <span style={{ color: 'var(--border-strong)' }}>—</span>
              <span style={{ color: 'var(--ink-secondary)' }}>Objective &amp; Engineering Philosophy</span>
            </div>

            <div className="flex items-center gap-3">
              <span
                className="font-mono text-[10px] uppercase tracking-[0.18em]"
                style={{ color: 'var(--ink-muted)' }}
              >
                Scroll Reveal
              </span>
              <div
                className="h-[3px] w-24 overflow-hidden rounded-full"
                style={{ backgroundColor: 'var(--border-hairline)' }}
              >
                <motion.div
                  style={{ scaleX: barScale, backgroundColor: 'var(--accent)' }}
                  className="h-full origin-left rounded-full"
                />
              </div>
            </div>
          </div>

          {/* Scroll-Scrubbed Objective Paragraph */}
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-3">
              <p
                className="font-mono text-[11px] uppercase tracking-[0.18em] leading-relaxed"
                style={{ color: 'var(--ink-muted)' }}
              >
                Building dependable full-stack interfaces &amp; workflows from pixel to database.
              </p>
              <div
                className="mt-6 inline-flex flex-col gap-1 rounded-xl border p-4 font-mono text-[11px]"
                style={{
                  borderColor: 'var(--border-hairline)',
                  backgroundColor: 'var(--bg-surface)',
                }}
              >
                <span style={{ color: 'var(--ink-muted)' }}>PRIMARY FOCUS</span>
                <span style={{ color: 'var(--ink-primary)' }} className="font-medium">
                  React.js + Redux Toolkit
                </span>
                <span style={{ color: 'var(--accent)' }}>
                  .NET Core + ASP.NET + SQL
                </span>
              </div>
            </div>

            <div className="lg:col-span-9">
              <p className="text-[clamp(1.25rem,2.35vw,2.15rem)] leading-[1.42] tracking-[-0.02em]">
                {words.map((word, index) => {
                  const start = (index / words.length) * 0.88;
                  const end = start + (1 / words.length) * 3.5;
                  return (
                    <ScrubWord
                      key={`${word}-${index}`}
                      word={word}
                      range={[start, Math.min(end, 1)]}
                      progress={scrollYProgress}
                      highlighted={PROFILE.objectiveHighlightedWords.has(word)}
                    />
                  );
                })}
              </p>
            </div>
          </div>

          {/* Architectural 4-Column KPI Plates */}
          <div
            className="mt-14 grid grid-cols-2 overflow-hidden rounded-2xl border lg:grid-cols-4"
            style={{
              borderColor: 'var(--border-hairline)',
              backgroundColor: 'var(--bg-surface)',
            }}
          >
            {PROFILE.stats.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative border-b border-r p-6 sm:p-8 last:border-r-0 [&:nth-child(2)]:border-r-0 lg:[&:nth-child(2)]:border-r [&:nth-child(n+3)]:border-b-0 lg:border-b-0 transition-colors duration-300 hover:bg-[var(--bg-elevated)]"
                style={{ borderColor: 'var(--border-hairline)' }}
              >
                <div className="flex items-start justify-between">
                  <span
                    className="font-display text-3xl font-extrabold tracking-tight tabular-nums sm:text-5xl transition-colors duration-300 group-hover:text-[var(--accent)]"
                  >
                    {stat.value}
                  </span>
                  <span
                    className="font-mono text-[10px] tracking-[0.16em]"
                    style={{ color: 'var(--ink-muted)' }}
                  >
                    0{idx + 1}
                  </span>
                </div>
                <p className="mt-4 text-sm font-semibold tracking-tight">
                  {stat.label}
                </p>
                <p
                  className="mt-1 font-mono text-[11px]"
                  style={{ color: 'var(--ink-muted)' }}
                >
                  {stat.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
