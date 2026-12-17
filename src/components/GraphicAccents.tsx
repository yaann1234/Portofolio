import { motion, useReducedMotion } from 'framer-motion';

export function StarburstSpark({
  size = 26,
  className = '',
  spin = false,
}: {
  size?: number;
  className?: string;
  spin?: boolean;
}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      animate={
        prefersReducedMotion || !spin
          ? undefined
          : { rotate: [0, 360] }
      }
      transition={
        spin
          ? { duration: 18, repeat: Infinity, ease: 'linear' }
          : undefined
      }
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        d="M16 1.5L18.9 11.2L28.5 8.5L21.5 16L28.5 23.5L18.9 20.8L16 30.5L13.1 20.8L3.5 23.5L10.5 16L3.5 8.5L13.1 11.2L16 1.5Z"
        fill="currentColor"
      />
    </motion.svg>
  );
}

export function FourPointSpark({
  size = 20,
  className = '',
}: {
  size?: number;
  className?: string;
}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      animate={prefersReducedMotion ? undefined : { scale: [1, 1.18, 1], rotate: [0, 12, 0] }}
      transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        d="M12 1C13 7.5 16.5 11 23 12C16.5 13 13 16.5 12 23C11 16.5 7.5 13 1 12C7.5 11 11 7.5 12 1Z"
        fill="currentColor"
      />
    </motion.svg>
  );
}

export function WavyUnderline({ className = '' }: { className?: string }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 180 14"
      fill="none"
      preserveAspectRatio="none"
      className={`pointer-events-none select-none ${className}`}
    >
      <motion.path
        d="M3 10.5C32 3.5 64 2.5 96 7.5C128 12.5 154 7 177 4"
        stroke="currentColor"
        strokeWidth="4.5"
        strokeLinecap="round"
        initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0, opacity: 0.2 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.9, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
      />
    </svg>
  );
}

export function CurvedArrowDoodle({
  className = '',
  flip = false,
}: {
  className?: string;
  flip?: boolean;
}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.svg
      aria-hidden="true"
      viewBox="0 0 56 36"
      fill="none"
      animate={prefersReducedMotion ? undefined : { y: [0, -3, 0] }}
      transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
      className={`pointer-events-none select-none ${flip ? '-scale-x-100' : ''} ${className}`}
    >
      <motion.path
        d="M4 6C16 4 36 10 46 28"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.75, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
      />
      <motion.path
        d="M37 26.5L47 29.5L48.5 19"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.3, delay: 0.85 }}
      />
    </motion.svg>
  );
}

export function DotGridCluster({ className = '' }: { className?: string }) {
  const dots = [];
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 5; col++) {
      dots.push({ x: col * 14 + 4, y: row * 14 + 4, key: `${row}-${col}` });
    }
  }

  return (
    <svg
      aria-hidden="true"
      width="68"
      height="54"
      viewBox="0 0 68 54"
      fill="none"
      className={`pointer-events-none select-none ${className}`}
    >
      {dots.map((d) => (
        <circle key={d.key} cx={d.x} cy={d.y} r="2.2" fill="currentColor" />
      ))}
    </svg>
  );
}

export function StickerBadge({
  children,
  rotate = '-rotate-3',
  variant = 'amber',
  className = '',
}: {
  children: React.ReactNode;
  rotate?: string;
  variant?: 'amber' | 'dark' | 'light';
  className?: string;
}) {
  const styles =
    variant === 'amber'
      ? 'bg-[var(--accent-clay)] text-[#FAF8F4] border-black/10'
      : variant === 'dark'
        ? 'bg-[var(--dark-card-bg)] text-[#ECF1EC] border-white/15'
        : 'bg-[var(--bg-surface)] text-[var(--text-primary)] border-[var(--border-hairline)]';

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-ui text-[10.5px] font-bold uppercase tracking-[0.12em] shadow-sm ${rotate} ${styles} ${className}`}
    >
      {children}
    </span>
  );
}

export function OrganicRibbonWave({ className = '' }: { className?: string }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.svg
      aria-hidden="true"
      viewBox="0 0 360 220"
      fill="none"
      animate={prefersReducedMotion ? undefined : { y: [0, -6, 0] }}
      transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        d="M12 195C62 118 118 46 196 58C268 70 250 165 186 168C128 170 120 98 188 64C244 36 306 24 348 16"
        stroke="currentColor"
        strokeWidth="22"
        strokeLinecap="round"
      />
    </motion.svg>
  );
}

export function VerticalEdgeStamp() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed right-3 top-1/2 z-30 hidden -translate-y-1/2 xl:flex flex-col items-center gap-3 select-none"
    >
      <span className="h-8 w-[1.5px] rounded-full bg-[var(--accent-primary)]" />
      <span
        style={{ writingMode: 'vertical-rl' }}
        className="font-ui text-[10px] font-bold uppercase tracking-[0.26em] text-[var(--text-muted)]/75"
      >
        HAYYAN • DATA PORTFOLIO 2026
      </span>
      <span className="h-8 w-[1.5px] rounded-full bg-[var(--text-primary)]/25" />
    </div>
  );
}
