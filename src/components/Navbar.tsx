import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { FileText, Menu, Moon, Sun, X, ArrowUpRight } from 'lucide-react';
import { NAV_SECTIONS, PROFILE } from '../data/resumeData';
import { Magnetic } from './Magnetic';

interface NavbarProps {
  activeSection: string;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onOpenResume: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  theme,
  onToggleTheme,
  onOpenResume,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [istTime, setIstTime] = useState('');

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(new Date());
        setIstTime(`${formatted} IST`);
      } catch {
        setIstTime('IST');
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const scrollToSection = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const navLinks = NAV_SECTIONS.filter((s) => s.id !== 'hero');
  const activeMeta = NAV_SECTIONS.find((s) => s.id === activeSection) ?? NAV_SECTIONS[0];

  return (
    <>
      {/* Razor-thin top scroll progress beam */}
      <motion.div
        aria-hidden="true"
        className="fixed left-0 right-0 top-0 z-[80] h-[2px] origin-left no-print"
        style={{
          scaleX: smoothProgress,
          backgroundColor: 'var(--accent)',
        }}
      />

      {/* Primary Header */}
      <header
        className={`fixed left-0 right-0 top-0 z-50 transition-all duration-500 no-print ${
          scrolled
            ? 'border-b py-3 backdrop-blur-xl'
            : 'border-b border-transparent py-5'
        }`}
        style={{
          backgroundColor: scrolled ? 'var(--bg-glass)' : 'transparent',
          borderColor: scrolled ? 'var(--border-hairline)' : 'transparent',
        }}
      >
        <div className="mx-auto flex max-w-[1380px] items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Brand Monogram + Live IST */}
          <div className="flex items-center gap-5">
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('hero');
              }}
              className="group flex items-center gap-2.5"
            >
              <span
                className="flex h-9 w-9 items-center justify-center rounded-full border font-display text-sm font-extrabold tracking-tight transition-transform duration-300 group-hover:rotate-[-6deg]"
                style={{
                  borderColor: 'var(--border-strong)',
                  backgroundColor: 'var(--bg-surface)',
                }}
              >
                T<span style={{ color: 'var(--accent)' }}>.</span>
              </span>
              <div className="leading-none">
                <span className="font-display text-sm font-bold tracking-[0.06em] uppercase block">
                  {PROFILE.name}
                </span>
                <span
                  className="font-mono text-[10px] tracking-[0.14em] uppercase hidden sm:block mt-0.5"
                  style={{ color: 'var(--ink-muted)' }}
                >
                  DEL · {istTime || 'IST'}
                </span>
              </div>
            </a>
          </div>

          {/* Center Desktop Navigation Pill */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-1 rounded-full border px-1.5 py-1 backdrop-blur-md"
            style={{
              borderColor: 'var(--border-hairline)',
              backgroundColor: 'var(--bg-surface)',
            }}
          >
            {navLinks.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className="relative whitespace-nowrap rounded-full px-2.5 xl:px-3.5 py-1.5 font-mono text-[10.5px] xl:text-[11px] uppercase tracking-[0.1em] xl:tracking-[0.12em] transition-colors duration-200 cursor-pointer"
                  style={{
                    color: isActive ? 'var(--btn-ink)' : 'var(--ink-secondary)',
                  }}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full"
                      style={{ backgroundColor: 'var(--accent)' }}
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to Warm Beige theme' : 'Switch to Deep Espresso theme'}
              title={theme === 'dark' ? 'Warm Beige & Tan mode' : 'Deep Espresso & Tan mode'}
              className="flex h-9 w-9 items-center justify-center rounded-full border transition-colors duration-200 hover:border-[var(--accent)] cursor-pointer"
              style={{
                borderColor: 'var(--border-hairline)',
                backgroundColor: 'var(--bg-surface)',
                color: 'var(--ink-primary)',
              }}
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <Magnetic strength={0.22}>
              <button
                type="button"
                onClick={onOpenResume}
                data-cursor="OPEN"
                className="hidden sm:inline-flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.14em] transition-all duration-300 hover:border-[var(--accent)] cursor-pointer"
                style={{
                  borderColor: 'var(--border-strong)',
                  backgroundColor: 'var(--ink-primary)',
                  color: 'var(--bg-canvas)',
                }}
              >
                <FileText className="h-3.5 w-3.5" />
                <span>Resume</span>
              </button>
            </Magnetic>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle Menu"
              className="flex h-9 w-9 items-center justify-center rounded-full border lg:hidden cursor-pointer"
              style={{
                borderColor: 'var(--border-strong)',
                backgroundColor: 'var(--bg-surface)',
              }}
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Desktop Right-Edge Architectural Section Rail */}
      <aside
        aria-label="Section progress"
        className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-3 xl:flex no-print"
      >
        <div
          className="font-mono text-[10px] tracking-[0.18em] tabular-nums mb-1"
          style={{ color: 'var(--ink-muted)' }}
        >
          <span style={{ color: 'var(--accent)' }}>{activeMeta.num}</span> / 08
        </div>
        {NAV_SECTIONS.map((sec) => {
          const isActive = activeSection === sec.id;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => scrollToSection(sec.id)}
              className="group flex items-center gap-2.5 py-0.5 cursor-pointer"
              aria-label={`Jump to ${sec.label}`}
            >
              <span
                className={`font-mono text-[10px] uppercase tracking-[0.16em] transition-all duration-300 ${
                  isActive
                    ? 'opacity-100 translate-x-0'
                    : 'opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0'
                }`}
                style={{
                  color: isActive ? 'var(--ink-primary)' : 'var(--ink-muted)',
                }}
              >
                {sec.label}
              </span>
              <span
                className="block rounded-full transition-all duration-300"
                style={{
                  width: isActive ? '24px' : '10px',
                  height: isActive ? '3px' : '2px',
                  backgroundColor: isActive ? 'var(--accent)' : 'var(--border-strong)',
                }}
              />
            </button>
          );
        })}
      </aside>

      {/* Fullscreen Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.52, ease: [0.77, 0, 0.175, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between px-6 pb-10 pt-24 lg:hidden no-print"
            style={{ backgroundColor: 'var(--bg-canvas)' }}
          >
            <div className="flex flex-col divide-y" style={{ borderColor: 'var(--border-hairline)' }}>
              {NAV_SECTIONS.map((sec, idx) => (
                <motion.button
                  key={sec.id}
                  type="button"
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 + idx * 0.045, duration: 0.45 }}
                  onClick={() => scrollToSection(sec.id)}
                  className="flex items-baseline justify-between border-b py-4 text-left cursor-pointer"
                  style={{ borderColor: 'var(--border-hairline)' }}
                >
                  <div className="flex items-baseline gap-4">
                    <span
                      className="font-mono text-xs"
                      style={{ color: 'var(--accent)' }}
                    >
                      {sec.num}
                    </span>
                    <span className="font-display text-3xl font-bold tracking-tight">
                      {sec.label}
                    </span>
                  </div>
                  <ArrowUpRight className="h-5 w-5 opacity-50" />
                </motion.button>
              ))}
            </div>

            <div className="space-y-4">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenResume();
                }}
                className="flex w-full items-center justify-center gap-2 rounded-full py-3.5 font-mono text-xs uppercase tracking-[0.18em] cursor-pointer"
                style={{
                  backgroundColor: 'var(--accent)',
                  color: 'var(--btn-ink)',
                }}
              >
                <FileText className="h-4 w-4" />
                View / Print Full Resume
              </button>
              <div
                className="flex items-center justify-between font-mono text-[11px]"
                style={{ color: 'var(--ink-muted)' }}
              >
                <a href={PROFILE.emailHref}>{PROFILE.email}</a>
                <a href={PROFILE.phoneHref}>{PROFILE.phone}</a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
