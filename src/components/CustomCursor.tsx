import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export const CustomCursor: React.FC = () => {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [isPointer, setIsPointer] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 320, damping: 28, mass: 0.25 });
  const ringY = useSpring(mouseY, { stiffness: 320, damping: 28, mass: 0.25 });

  useEffect(() => {
    const media = window.matchMedia('(pointer: fine) and (min-width: 1024px)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setEnabled(media.matches && !reduced.matches);
    sync();
    media.addEventListener('change', sync);
    reduced.addEventListener('change', sync);

    return () => {
      media.removeEventListener('change', sync);
      reduced.removeEventListener('change', sync);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const cursorHost = target.closest('[data-cursor]') as HTMLElement | null;
      if (cursorHost) {
        setLabel(cursorHost.getAttribute('data-cursor'));
        setIsPointer(true);
        return;
      }

      setLabel(null);
      const interactive = target.closest('a, button, input, textarea, [role="button"]');
      setIsPointer(Boolean(interactive));
    };

    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
    };
  }, [enabled, mouseX, mouseY, visible]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[90] -translate-x-1/2 -translate-y-1/2 no-print"
      style={{
        x: ringX,
        y: ringY,
      }}
      animate={{
        opacity: visible ? 1 : 0,
      }}
      transition={{ duration: 0.2 }}
    >
      <motion.div
        animate={{
          width: label ? 76 : isPointer ? 38 : 16,
          height: label ? 76 : isPointer ? 38 : 16,
          backgroundColor: label
            ? 'var(--accent)'
            : isPointer
              ? 'var(--accent-soft)'
              : 'transparent',
          borderColor: label
            ? 'var(--accent)'
            : isPointer
              ? 'var(--accent)'
              : 'var(--border-strong)',
        }}
        transition={{ type: 'spring', stiffness: 360, damping: 26 }}
        className="flex items-center justify-center rounded-full border backdrop-blur-[2px]"
      >
        {label ? (
          <motion.span
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            className="font-mono text-[10px] font-medium tracking-[0.16em]"
            style={{ color: 'var(--btn-ink)' }}
          >
            {label}
          </motion.span>
        ) : (
          <span
            className="h-1.5 w-1.5 rounded-full transition-transform duration-200"
            style={{
              backgroundColor: isPointer ? 'var(--accent)' : 'var(--ink-primary)',
              transform: isPointer ? 'scale(0.6)' : 'scale(1)',
            }}
          />
        )}
      </motion.div>
    </motion.div>
  );
};
