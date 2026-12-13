import React, { useRef, useState } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
} from 'framer-motion';
import {
  ArrowDownRight,
  Check,
  Copy,
  FileText,
  Mail,
  Phone,
  Sparkles,
} from 'lucide-react';
import { MARQUEE_ROW_ONE, MARQUEE_ROW_TWO, PROFILE } from '../data/resumeData';
import { Magnetic } from './Magnetic';

interface HeroSectionProps {
  ready: boolean;
  theme: 'dark' | 'light';
  onOpenResume: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  ready,
  theme,
  onOpenResume,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const [copied, setCopied] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    mass: 0.4,
  });

  // Distinct scroll-linked exit transforms
  const lineLeftX = useTransform(smoothProgress, [0, 1], [0, prefersReduced ? 0 : -90]);
  const lineRightX = useTransform(smoothProgress, [0, 1], [0, prefersReduced ? 0 : 90]);
  const heroScale = useTransform(smoothProgress, [0, 1], [1, prefersReduced ? 1 : 0.94]);
  const heroOpacity = useTransform(smoothProgress, [0, 0.85], [1, prefersReduced ? 1 : 0.25]);
  const artY = useTransform(smoothProgress, [0, 1], [0, prefersReduced ? 0 : -56]);
  const artImgScale = useTransform(smoothProgress, [0, 1], [1.04, prefersReduced ? 1.04 : 1.18]);

  // Dual opposing marquee driven by scroll + subtle drift
  const marqueeShiftLeft = useTransform(smoothProgress, [0, 1], ['0%', '-18%']);
  const marqueeShiftRight = useTransform(smoothProgress, [0, 1], ['-18%', '0%']);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = PROFILE.emailHref;
    }
  };

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen overflow-x-clip bg-blueprint-grid pt-24 sm:pt-28 flex flex-col justify-between"
    >
      {/* Subtle architectural warm camel-tan radial bloom behind hero glass */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-8%] top-[10%] h-[560px] w-[560px] rounded-full blur-[140px] opacity-25"
        style={{
          background:
            'radial-gradient(circle, var(--accent-gold) 0%, rgba(198,156,109,0.22) 45%, transparent 72%)',
        }}
      />

      {/* Main Content Stage */}
      <motion.div
        style={{ scale: heroScale, opacity: heroOpacity }}
        className="relative z-10 mx-auto w-full max-w-[1380px] px-5 pb-12 pt-4 sm:px-8 lg:px-12 lg:pt-8"
      >
        {/* Top Metadata Bar */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b pb-4"
          style={{ borderColor: 'var(--border-hairline)' }}
        >
          <div className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.18em]">
            <span className="relative flex h-2 w-2">
              <span
                className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-75"
                style={{ backgroundColor: 'var(--status-live)' }}
              />
              <span
                className="relative inline-flex h-2 w-2 rounded-full"
                style={{ backgroundColor: 'var(--status-live)' }}
              />
            </span>
            <span style={{ color: 'var(--ink-secondary)' }}>
              Implementation Engineer · 4th Quarter Technologies
            </span>
          </div>

          <div
            className="flex items-center gap-4 font-mono text-[11px] tracking-[0.14em]"
            style={{ color: 'var(--ink-muted)' }}
          >
            <span className="hidden md:inline">INDEX 01 / PORTFOLIO</span>
            <span style={{ color: 'var(--border-strong)' }} className="hidden md:inline">
              |
            </span>
            <span>NEW DELHI, INDIA</span>
          </div>
        </motion.div>

        {/* Sculptural Asymmetric Grid */}
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Typographic Monument */}
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="mb-4 inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em]"
              style={{
                borderColor: 'var(--border-hairline)',
                backgroundColor: 'var(--bg-surface)',
                color: 'var(--accent)',
              }}
            >
              <Sparkles className="h-3 w-3" />
              <span>React.js · .NET Core · ASP.NET · REST APIs</span>
            </motion.div>

            {/* Giant Scroll-Splitting Headline */}
            <h1 className="select-none leading-[0.9] tracking-[-0.045em]">
              {/* <motion.span
                style={{ x: lineLeftX }}
                className="block overflow-hidden"
              >
                <motion.span
                  initial={{ y: '108%' }}
                  animate={ready ? { y: '0%' } : { y: '108%' }}
                  transition={{ duration: 0.85, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
                  className="block font-display text-[clamp(3.3rem,9.2vw,8.6rem)] font-extrabold uppercase"
                >
                  Tushar<span style={{ color: 'var(--accent)' }}>.</span>
                </motion.span>
              </motion.span> */}
              <motion.span
                style={{ x: lineLeftX }}
                className="block overflow-hidden w-full"
              >
                <motion.span
                  initial={{ y: '108%' }}
                  animate={ready ? { y: '0%' } : { y: '108%' }}
                  transition={{
                    duration: 0.85,
                    delay: 0.14,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="
                    block
                    w-full
                    whitespace-nowrap
                    font-display
                    text-[clamp(3rem,7.2vw,7.5rem)]
                    font-extrabold
                    uppercase
                  "
                >
                  Tushar<span style={{ color: 'var(--accent)' }}>.</span>
                </motion.span>
              </motion.span>
              <motion.span
                style={{ x: lineRightX }}
                className="mt-1 flex flex-wrap items-baseline gap-x-4 overflow-hidden"
              >
                <motion.span
                  initial={{ y: '108%' }}
                  animate={ready ? { y: '0%' } : { y: '108%' }}
                  transition={{ duration: 0.88, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="font-serif italic text-[clamp(2.8rem,7.2vw,6.8rem)] font-normal tracking-[-0.02em]"
                  style={{ color: 'var(--accent)' }}
                >
                  Full Stack
                </motion.span>
                <motion.span
                  initial={{ y: '108%' }}
                  animate={ready ? { y: '0%' } : { y: '108%' }}
                  transition={{ duration: 0.9, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  className="font-display text-[clamp(2.3rem,5.9vw,5.4rem)] font-bold uppercase text-stroke-ink"
                >
                  Developer
                </motion.span>
              </motion.span>
            </h1>

            {/* Concise Value Statement + Actions */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
              transition={{ duration: 0.72, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 max-w-2xl space-y-7"
            >
              <p
                className="text-base leading-relaxed sm:text-lg md:text-[1.15rem]"
                style={{ color: 'var(--ink-secondary)' }}
              >
                Engineering responsive, reliable, and scalable web applications end-to-end —
                from reusable{' '}
                <span style={{ color: 'var(--ink-primary)' }} className="font-medium">
                  React.js &amp; Redux Toolkit
                </span>{' '}
                interfaces to{' '}
                <span style={{ color: 'var(--ink-primary)' }} className="font-medium">
                  .NET Core, ASP.NET &amp; SQL
                </span>{' '}
                production systems.
              </p>

              {/* CTA Row */}
              <div className="flex flex-wrap items-center gap-3.5">
                <Magnetic strength={0.25}>
                  <button
                    type="button"
                    onClick={scrollToProjects}
                    data-cursor="VIEW"
                    className="group inline-flex items-center gap-3 rounded-full px-7 py-4 text-sm font-semibold tracking-wide transition-all duration-300 hover:bg-[var(--accent-hover)] hover:shadow-[0_12px_36px_var(--accent-glow)] cursor-pointer"
                    style={{
                      backgroundColor: 'var(--accent)',
                      color: 'var(--btn-ink)',
                    }}
                  >
                    <span>Explore Selected Work</span>
                    <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                  </button>
                </Magnetic>

                <Magnetic strength={0.22}>
                  <button
                    type="button"
                    onClick={onOpenResume}
                    data-cursor="CV"
                    className="inline-flex items-center gap-2.5 rounded-full border px-6 py-4 text-sm font-medium transition-all duration-300 hover:border-[var(--accent)] cursor-pointer"
                    style={{
                      borderColor: 'var(--border-strong)',
                      backgroundColor: 'var(--bg-surface)',
                      color: 'var(--ink-primary)',
                    }}
                  >
                    <FileText className="h-4 w-4" style={{ color: 'var(--accent)' }} />
                    <span>Interactive CV</span>
                  </button>
                </Magnetic>

                <button
                  type="button"
                  onClick={copyEmail}
                  data-cursor="COPY"
                  className="inline-flex items-center gap-2 rounded-full border px-4 py-4 font-mono text-xs transition-all duration-200 hover:border-[var(--accent)] cursor-pointer"
                  style={{
                    borderColor: 'var(--border-hairline)',
                    color: 'var(--ink-secondary)',
                  }}
                  title="Copy email address"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" style={{ color: 'var(--status-live)' }} />
                      <span style={{ color: 'var(--status-live)' }}>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span className="hidden sm:inline">{PROFILE.email}</span>
                      <span className="sm:hidden">Copy Email</span>
                    </>
                  )}
                </button>
              </div>

              {/* Clean direct links row */}
              <div
                className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1 font-mono text-[11px]"
                style={{ color: 'var(--ink-muted)' }}
              >
                <a
                  href={PROFILE.phoneHref}
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--accent)]"
                >
                  <Phone className="h-3 w-3" />
                  {PROFILE.phone}
                </a>
                <a
                  href={PROFILE.emailHref}
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--accent)]"
                >
                  <Mail className="h-3 w-3" />
                  {PROFILE.email}
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right Bespoke Architectural Visual Card */}
          <motion.div
            style={{ y: artY }}
            initial={{ opacity: 0, clipPath: 'inset(16% 0 0 0)' }}
            animate={
              ready
                ? { opacity: 1, clipPath: 'inset(0% 0 0 0)' }
                : { opacity: 0, clipPath: 'inset(16% 0 0 0)' }
            }
            transition={{ duration: 0.95, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4"
          >
            <div
              className="group relative overflow-hidden rounded-2xl border p-2.5 transition-colors duration-500 hover:border-[var(--accent)]"
              style={{
                borderColor: 'var(--border-hairline)',
                backgroundColor: 'var(--bg-surface)',
              }}
            >
              <div className="relative aspect-[4/4.6] overflow-hidden rounded-xl bg-[#241A14]">
                {/* <motion.img
                  src={theme === 'light' ? './images/hero-developer.png' : './images/hero-craft.jpg'}
                  alt="Travertine beige stone arch beside a dark walnut and bronze fluted glass cube symbolizing precision software craft"
                  style={{ scale: artImgScale }}
                  className={`h-full w-full object-cover transition-all duration-700 ${
                    theme === 'dark' ? 'img-warm-grade' : ''
                  }`}
                /> */}
                <motion.img
                  src="./images/hero-developer.png"
                  alt="Full stack developer workspace featuring programming code, database architecture, APIs and cloud technology"
                  style={{ scale: artImgScale }}
                  className={`h-full w-full object-cover transition-all duration-700 ${
                    theme === 'dark' ? 'img-warm-grade' : ''
                  }`}
                />
                {/* Subtle warm espresso bottom vignette */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#241A14]/78 via-[#241A14]/15 to-transparent"
                />
                <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-end justify-between text-[#FAF4EB]">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#DFBC94]">
                      Core Architecture
                    </p>
                    <p className="mt-0.5 font-display text-base font-bold tracking-tight">
                      Precision &amp; Scale
                    </p>
                  </div>
                  <span className="rounded-full border border-[#FAF4EB]/25 bg-[#241A14]/65 px-2.5 py-1 font-mono text-[10px] backdrop-blur-md tabular-nums">
                    BCA &apos;25
                  </span>
                </div>
              </div>

              {/* Clean plate caption */}
              <div
                className="mt-2.5 flex items-center justify-between px-1.5 font-mono text-[10px] uppercase tracking-[0.16em]"
                style={{ color: 'var(--ink-muted)' }}
              >
                <span>Frontend × .NET Stack</span>
                <span className="tabular-nums">28.67° N · 77.28° E</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Minimal Scroll Prompt */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={ready ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 0.75, duration: 0.6 }}
          className="mt-10 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em]"
          style={{ color: 'var(--ink-muted)' }}
        >
          <a
            href="#about"
            className="group inline-flex items-center gap-3 transition-colors hover:text-[var(--ink-primary)]"
          >
            <span className="relative flex h-7 w-4 items-start justify-center rounded-full border p-1" style={{ borderColor: 'var(--border-strong)' }}>
              <motion.span
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                className="h-1.5 w-1 rounded-full"
                style={{ backgroundColor: 'var(--accent)' }}
              />
            </span>
            <span>Scroll to explore transitions</span>
          </a>
          <span className="hidden sm:inline">04 Roles · 03 Flagship · 12 Live Builds</span>
        </motion.div>
      </motion.div>

      {/* Dual-Direction Scroll-Driven Kinetic Marquee Band */}
      <div
        className="relative z-10 overflow-hidden border-y py-4 sm:py-5"
        style={{
          borderColor: 'var(--border-hairline)',
          backgroundColor: 'var(--bg-surface)',
        }}
      >
        <motion.div style={{ x: prefersReduced ? 0 : marqueeShiftLeft }}>
          <motion.div
            animate={prefersReduced ? undefined : { x: ['0%', '-33.333%'] }}
            transition={{ duration: 32, repeat: Infinity, ease: 'linear' }}
            className="flex w-max items-center gap-8 whitespace-nowrap"
          >
            {[...MARQUEE_ROW_ONE, ...MARQUEE_ROW_ONE, ...MARQUEE_ROW_ONE].map((item, idx) => (
              <div key={`r1-${idx}`} className="flex items-center gap-8">
                <span className="font-display text-lg font-bold uppercase tracking-[0.04em] sm:text-2xl">
                  {item}
                </span>
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: 'var(--accent)' }}
                />
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div style={{ x: prefersReduced ? 0 : marqueeShiftRight }} className="mt-2.5">
          <motion.div
            animate={prefersReduced ? undefined : { x: ['-33.333%', '0%'] }}
            transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
            className="flex w-max items-center gap-8 whitespace-nowrap"
          >
            {[...MARQUEE_ROW_TWO, ...MARQUEE_ROW_TWO, ...MARQUEE_ROW_TWO].map((item, idx) => (
              <div key={`r2-${idx}`} className="flex items-center gap-8">
                <span
                  className="font-serif italic text-xl tracking-wide sm:text-2xl"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  {item}
                </span>
                <span
                  className="font-mono text-xs"
                  style={{ color: 'var(--border-strong)' }}
                >
                  /
                </span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
