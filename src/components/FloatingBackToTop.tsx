import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { EDITORIAL_EASE } from './EditorialMotion';

export function FloatingBackToTop() {
  const [visible, setVisible] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 180, damping: 28 });

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 420);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };

  const radius = 19;
  const circumference = 2 * Math.PI * radius;

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={handleScrollTop}
          aria-label="Scroll back to top"
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.75, y: 14 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.75, y: 14 }}
          transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
          whileHover={prefersReducedMotion ? undefined : { scale: 1.08, y: -2 }}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
          className="fixed bottom-6 right-5 sm:right-7 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-md border border-[var(--border-hairline)] cursor-pointer"
        >
          <svg
            width="46"
            height="46"
            viewBox="0 0 46 46"
            className="absolute inset-0 -rotate-90 pointer-events-none"
            aria-hidden="true"
          >
            <circle
              cx="23"
              cy="23"
              r={radius}
              fill="none"
              stroke="var(--border-hairline)"
              strokeWidth="2.5"
            />
            <motion.circle
              cx="23"
              cy="23"
              r={radius}
              fill="none"
              stroke="var(--accent-primary)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray={circumference}
              style={{
                pathLength: prefersReducedMotion ? scrollYProgress : smoothProgress,
              }}
            />
          </svg>
          <ArrowUp size={16} strokeWidth={2.4} className="relative z-10" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
