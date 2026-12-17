import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';

export function ArchitecturalBackground() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollY } = useScroll();

  // Gentle scroll-linked background grid drift
  const gridY = useTransform(scrollY, [0, 3000], [0, prefersReducedMotion ? 0 : -110]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* Subtle architectural grid lines */}
      <motion.div
        style={{
          y: gridY,
          backgroundImage:
            'linear-gradient(to right, var(--grid-line) 1px, transparent 1px), linear-gradient(to bottom, var(--grid-line) 1px, transparent 1px)',
          backgroundSize: '96px 96px',
        }}
        className="absolute -inset-y-40 inset-x-0 will-change-transform"
      />

      {/* Organic paper-grain editorial texture */}
      <div className="paper-grain absolute inset-0 opacity-[0.028] dark:opacity-[0.04] mix-blend-multiply dark:mix-blend-overlay" />
    </div>
  );
}
