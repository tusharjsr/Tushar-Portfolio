import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useReducedMotion,
} from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2 } from 'lucide-react';
import { EXPERIENCES } from '../data/resumeData';

export const ExperienceSection: React.FC = () => {
  const timelineRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [activeId, setActiveId] = useState<string>(EXPERIENCES[0].id);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 65%', 'end 75%'],
  });

  const beamScaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const cards = EXPERIENCES.map((exp) =>
      document.getElementById(`exp-card-${exp.id}`)
    ).filter(Boolean) as HTMLElement[];

    if (!cards.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          const id = visible[0].target.getAttribute('data-exp-id');
          if (id) setActiveId(id);
        }
      },
      { rootMargin: '-28% 0px -38% 0px', threshold: [0.2, 0.5, 0.8] }
    );

    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  const scrollToRole = (id: string) => {
    document
      .getElementById(`exp-card-${id}`)
      ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <section
      id="experience"
      className="relative py-24 sm:py-32"
      style={{ backgroundColor: 'var(--bg-canvas)' }}
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Sticky Career Index */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <div className="mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em]">
                <span style={{ color: 'var(--accent)' }}>04</span>
                <span style={{ color: 'var(--border-strong)' }}>—</span>
                <span style={{ color: 'var(--ink-secondary)' }}>Work History</span>
              </div>

              <h2 className="font-display text-4xl font-extrabold uppercase tracking-[-0.04em] leading-[0.95] sm:text-5xl lg:text-[3.5rem]">
                Career{' '}
                <span
                  className="block font-serif italic font-normal capitalize tracking-[-0.02em]"
                  style={{ color: 'var(--accent)' }}
                >
                  Trajectory
                </span>
              </h2>

              <p
                className="mt-5 text-sm leading-relaxed sm:text-base"
                style={{ color: 'var(--ink-secondary)' }}
              >
                Consistent progression from Shopify e-commerce storefronts and React
                internships to full-time frontend ownership and enterprise .NET
                implementation engineering.
              </p>

              {/* Quick Interactive Role Switcher */}
              <div
                className="mt-8 hidden space-y-1.5 rounded-2xl border p-3 lg:block"
                style={{
                  borderColor: 'var(--border-hairline)',
                  backgroundColor: 'var(--bg-surface)',
                }}
              >
                {EXPERIENCES.map((exp) => {
                  const active = activeId === exp.id;
                  return (
                    <button
                      key={exp.id}
                      type="button"
                      onClick={() => scrollToRole(exp.id)}
                      className="flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left transition-all duration-300 cursor-pointer"
                      style={{
                        backgroundColor: active
                          ? 'var(--accent-soft)'
                          : 'transparent',
                        color: active
                          ? 'var(--ink-primary)'
                          : 'var(--ink-muted)',
                      }}
                    >
                      <div className="min-w-0 pr-3">
                        <span
                          className="font-mono text-[10px] tracking-[0.16em] block"
                          style={{
                            color: active ? 'var(--accent)' : 'var(--ink-muted)',
                          }}
                        >
                          {exp.index} · {exp.yearTag}
                        </span>
                        <span className="mt-0.5 block truncate text-xs font-semibold">
                          {exp.role}
                        </span>
                      </div>
                      <span
                        className="h-1.5 w-1.5 shrink-0 rounded-full transition-transform duration-300"
                        style={{
                          backgroundColor: active
                            ? 'var(--accent)'
                            : 'var(--border-strong)',
                          transform: active ? 'scale(1.5)' : 'scale(1)',
                        }}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Scroll-Scrubbed Timeline Stream */}
          <div ref={timelineRef} className="relative pl-7 sm:pl-12 lg:col-span-8">
            {/* Static track hairline */}
            <div
              aria-hidden="true"
              className="absolute bottom-4 left-[9px] top-4 w-[2px] sm:left-[15px]"
              style={{ backgroundColor: 'var(--border-hairline)' }}
            />
            {/* Animated scroll-scrubbed copper beam */}
            <motion.div
              aria-hidden="true"
              style={{
                scaleY: prefersReduced ? 1 : beamScaleY,
                backgroundColor: 'var(--accent)',
                boxShadow: '0 0 18px var(--accent-glow)',
              }}
              className="absolute bottom-4 left-[9px] top-4 w-[2px] origin-top sm:left-[15px]"
            />

            <div className="space-y-8 sm:space-y-10">
              {EXPERIENCES.map((exp, idx) => {
                const isActive = activeId === exp.id;
                return (
                  <motion.article
                    key={exp.id}
                    id={`exp-card-${exp.id}`}
                    data-exp-id={exp.id}
                    initial={{ opacity: 0, x: prefersReduced ? 0 : 28, y: 18 }}
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.65,
                      delay: idx * 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="relative"
                  >
                    {/* Timeline Node Dot */}
                    <span
                      aria-hidden="true"
                      className="absolute -left-[25px] top-7 flex h-4 w-4 items-center justify-center rounded-full border-2 transition-all duration-300 sm:-left-[40px] sm:h-5 sm:w-5"
                      style={{
                        borderColor: isActive
                          ? 'var(--accent)'
                          : 'var(--border-strong)',
                        backgroundColor: 'var(--bg-canvas)',
                        transform: isActive ? 'scale(1.18)' : 'scale(1)',
                      }}
                    >
                      <span
                        className="h-1.5 w-1.5 rounded-full transition-colors duration-300 sm:h-2 sm:w-2"
                        style={{
                          backgroundColor: isActive
                            ? 'var(--accent)'
                            : 'var(--ink-muted)',
                        }}
                      />
                    </span>

                    {/* Role Editorial Card */}
                    <div
                      className="group rounded-2xl border p-6 sm:p-8 transition-all duration-500"
                      style={{
                        borderColor: isActive
                          ? 'var(--accent)'
                          : 'var(--border-hairline)',
                        backgroundColor: 'var(--bg-surface)',
                      }}
                    >
                      {/* Top Meta Row */}
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span
                            className="font-mono text-xs font-medium tracking-[0.14em]"
                            style={{ color: 'var(--accent)' }}
                          >
                            {exp.index}
                          </span>
                          <span
                            className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em]"
                            style={{
                              borderColor: exp.current
                                ? 'var(--accent)'
                                : 'var(--border-hairline)',
                              backgroundColor: exp.current
                                ? 'var(--accent-soft)'
                                : 'var(--bg-canvas)',
                              color: exp.current
                                ? 'var(--accent)'
                                : 'var(--ink-secondary)',
                            }}
                          >
                            {exp.current && (
                              <span
                                className="h-1.5 w-1.5 rounded-full animate-pulse"
                                style={{ backgroundColor: 'var(--accent)' }}
                              />
                            )}
                            {exp.type}
                          </span>
                        </div>

                        <div
                          className="inline-flex items-center gap-1.5 font-mono text-xs tabular-nums"
                          style={{ color: 'var(--ink-muted)' }}
                        >
                          <Calendar className="h-3.5 w-3.5" />
                          <span>{exp.period}</span>
                        </div>
                      </div>

                      {/* Role Title & Company */}
                      <div className="mt-4">
                        <h3 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
                          {exp.role}
                        </h3>
                        <p
                          className="mt-1 inline-flex items-center gap-2 text-sm font-medium sm:text-base"
                          style={{ color: 'var(--ink-secondary)' }}
                        >
                          <Briefcase
                            className="h-4 w-4 shrink-0"
                            style={{ color: 'var(--accent)' }}
                          />
                          <span>{exp.company}</span>
                        </p>
                      </div>

                      {/* Crisp Summary */}
                      <p
                        className="mt-4 border-l-2 pl-4 text-sm italic leading-relaxed"
                        style={{
                          borderColor: 'var(--accent)',
                          color: 'var(--ink-secondary)',
                        }}
                      >
                        {exp.summary}
                      </p>

                      {/* Exact CV Bullet Highlights */}
                      <ul className="mt-5 space-y-3">
                        {exp.highlights.map((bullet, bIdx) => (
                          <li
                            key={bIdx}
                            className="flex items-start gap-3 text-sm leading-relaxed sm:text-[0.95rem]"
                            style={{ color: 'var(--ink-primary)' }}
                          >
                            <CheckCircle2
                              className="mt-1 h-4 w-4 shrink-0"
                              style={{ color: 'var(--accent)' }}
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Role Tech Stack Pills */}
                      <div
                        className="mt-6 flex flex-wrap gap-2 border-t pt-5"
                        style={{ borderColor: 'var(--border-hairline)' }}
                      >
                        {exp.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em]"
                            style={{
                              borderColor: 'var(--border-hairline)',
                              backgroundColor: 'var(--bg-canvas)',
                              color: 'var(--ink-secondary)',
                            }}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
