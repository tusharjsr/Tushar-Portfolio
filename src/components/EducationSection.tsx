import React, { useRef } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'framer-motion';
import {
  Award,
  GraduationCap,
  MapPin,
  ShieldCheck,
  Bug,
  Rocket,
  Gauge,
} from 'lucide-react';
import { EDUCATION } from '../data/resumeData';

const DELIVERY_PILLARS = [
  {
    icon: <ShieldCheck className="h-4 w-4" />,
    title: 'API & Auth Systems',
    desc: 'Structured REST API consumption, CRUD flows & session authentication.',
  },
  {
    icon: <Bug className="h-4 w-4" />,
    title: 'Root-Cause Debugging',
    desc: 'Systematic troubleshooting across React UI state and .NET backends.',
  },
  {
    icon: <Rocket className="h-4 w-4" />,
    title: 'Testing & Deployment',
    desc: 'Close QA collaboration, Postman validation & smooth production rollouts.',
  },
  {
    icon: <Gauge className="h-4 w-4" />,
    title: 'Performance Craft',
    desc: 'Reusable component architecture, efficient Redux state & responsive layouts.',
  },
];

export const EducationSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const leftCardY = useTransform(
    scrollYProgress,
    [0, 1],
    [prefersReduced ? 0 : 24, prefersReduced ? 0 : -24]
  );
  const rightCardY = useTransform(
    scrollYProgress,
    [0, 1],
    [prefersReduced ? 0 : -18, prefersReduced ? 0 : 28]
  );

  return (
    <section
      id="education"
      ref={sectionRef}
      className="relative overflow-x-clip border-y py-24 sm:py-32 bg-blueprint-grid"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border-hairline)',
      }}
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {/* Editorial Heading */}
        <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em]">
              <span style={{ color: 'var(--accent)' }}>07</span>
              <span style={{ color: 'var(--border-strong)' }}>—</span>
              <span style={{ color: 'var(--ink-secondary)' }}>Academic Foundation</span>
            </div>
            <h2 className="font-display text-4xl font-extrabold uppercase tracking-[-0.04em] leading-[0.95] sm:text-6xl">
              Education &amp;{' '}
              <span
                className="font-serif italic font-normal capitalize tracking-[-0.02em]"
                style={{ color: 'var(--accent)' }}
              >
                Credentials
              </span>
            </h2>
          </div>

          <p
            className="max-w-md text-sm leading-relaxed sm:text-base"
            style={{ color: 'var(--ink-secondary)' }}
          >
            Formal computer application degree paired with a government-recognized
            programming diploma forming a disciplined engineering base.
          </p>
        </div>

        {/* Dual Opposing Parallax Credential Monoliths */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
          {EDUCATION.map((edu, idx) => (
            <motion.div
              key={edu.id}
              style={{ y: idx === 0 ? leftCardY : rightCardY }}
            >
              <motion.article
                initial={{
                  opacity: 0,
                  clipPath: prefersReduced
                    ? 'inset(0% 0 0 0)'
                    : 'inset(18% 0 0 0)',
                }}
                whileInView={{ opacity: 1, clipPath: 'inset(0% 0 0 0)' }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.85,
                  delay: idx * 0.14,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border p-7 sm:p-10 transition-colors duration-400 hover:border-[var(--accent)]"
                style={{
                  borderColor: 'var(--border-hairline)',
                  backgroundColor: 'var(--bg-elevated)',
                }}
              >
                {/* Decorative corner oversized serif watermark */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-4 -top-6 select-none font-display text-[9rem] font-extrabold leading-none opacity-[0.04] transition-opacity duration-500 group-hover:opacity-[0.09]"
                >
                  {edu.index}
                </span>

                <div className="relative z-10">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span
                      className="inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em]"
                      style={{
                        borderColor: 'var(--accent)',
                        backgroundColor: 'var(--accent-soft)',
                        color: 'var(--accent)',
                      }}
                    >
                      {idx === 0 ? (
                        <GraduationCap className="h-3.5 w-3.5" />
                      ) : (
                        <Award className="h-3.5 w-3.5" />
                      )}
                      {edu.badge}
                    </span>

                    <span
                      className="font-mono text-xs font-medium tabular-nums tracking-[0.1em]"
                      style={{ color: 'var(--ink-secondary)' }}
                    >
                      {edu.period}
                    </span>
                  </div>

                  <h3 className="mt-7 font-display text-2xl font-extrabold leading-[1.12] tracking-[-0.03em] sm:text-3xl">
                    {edu.degree}
                  </h3>

                  <p className="mt-3 text-base font-medium" style={{ color: 'var(--ink-primary)' }}>
                    {edu.institution}
                  </p>
                  <p
                    className="mt-1 inline-flex items-center gap-1.5 font-mono text-xs"
                    style={{ color: 'var(--ink-muted)' }}
                  >
                    <MapPin className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                    {edu.location}
                  </p>
                </div>

                {/* Focus Areas */}
                <div
                  className="relative z-10 mt-8 grid grid-cols-1 gap-2.5 border-t pt-6 sm:grid-cols-2"
                  style={{ borderColor: 'var(--border-hairline)' }}
                >
                  {edu.focus.map((topic) => (
                    <div
                      key={topic}
                      className="flex items-start gap-2 text-xs leading-relaxed"
                      style={{ color: 'var(--ink-secondary)' }}
                    >
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: 'var(--accent)' }}
                      />
                      <span>{topic}</span>
                    </div>
                  ))}
                </div>
              </motion.article>
            </motion.div>
          ))}
        </div>

        {/* 4 Engineering Delivery Pillars */}
        <div
          className="mt-14 grid grid-cols-1 overflow-hidden rounded-2xl border sm:grid-cols-2 lg:grid-cols-4"
          style={{
            borderColor: 'var(--border-hairline)',
            backgroundColor: 'var(--bg-elevated)',
          }}
        >
          {DELIVERY_PILLARS.map((pillar, idx) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="border-b p-6 last:border-b-0 sm:odd:border-r lg:border-b-0 lg:border-r lg:last:border-r-0"
              style={{ borderColor: 'var(--border-hairline)' }}
            >
              <span
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border"
                style={{
                  borderColor: 'var(--border-hairline)',
                  backgroundColor: 'var(--bg-canvas)',
                  color: 'var(--accent)',
                }}
              >
                {pillar.icon}
              </span>
              <h4 className="mt-4 font-display text-base font-bold tracking-tight">
                {pillar.title}
              </h4>
              <p
                className="mt-1.5 text-xs leading-relaxed"
                style={{ color: 'var(--ink-secondary)' }}
              >
                {pillar.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
