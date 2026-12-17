import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowDownRight, BarChart3, Database, LineChart } from 'lucide-react';
import { HERO_DATA, type HeroMetric } from '../data/portfolioData';
import { EDITORIAL_EASE, EditorialPillButton, MaskedLine } from './EditorialMotion';
import {
  CurvedArrowDoodle,
  DotGridCluster,
  FourPointSpark,
  OrganicRibbonWave,
  StarburstSpark,
  StickerBadge,
  WavyUnderline,
} from './GraphicAccents';

function AnimatedMetricValue({ metric }: { metric: HeroMetric }) {
  const prefersReducedMotion = useReducedMotion();
  const [display, setDisplay] = useState(metric.value);

  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplay(metric.value);
      return;
    }

    const duration = 1100;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const progress = Math.max(0, Math.min((now - start) / duration, 1));
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = metric.numericTarget * eased;
      const formatted = metric.decimals
        ? current.toFixed(metric.decimals)
        : Math.round(current).toString();
      setDisplay(`${formatted}${metric.suffix}`);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplay(metric.value);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [metric, prefersReducedMotion]);

  return <>{display}</>;
}

const ROLE_STICKERS = [
  { label: 'DATA ANALYST', accent: '•' },
  { label: 'TEAM LEAD • 2026', accent: '★' },
  { label: 'HITLAB MENTOR', accent: '✦' },
] as const;

function ArchPortrait({ className = '' }: { className?: string }) {
  const frameRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [stickerIdx, setStickerIdx] = useState(0);

  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ['start start', 'end start'],
  });

  const parallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [0, 28]
  );

  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const smoothRotateX = useSpring(tiltX, { stiffness: 180, damping: 20 });
  const smoothRotateY = useSpring(tiltY, { stiffness: 180, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    tiltY.set(px * 6);
    tiltX.set(-py * 6);
  };

  const handleMouseLeave = () => {
    tiltX.set(0);
    tiltY.set(0);
  };

  return (
    <motion.div
      ref={frameRef}
      style={{ y: parallaxY, perspective: 1000 }}
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -16, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.9, ease: EDITORIAL_EASE }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative will-change-transform ${className}`}
    >
      {/* Signature thin circular outline ring gently breathing behind portrait */}
      <motion.div
        aria-hidden="true"
        animate={prefersReducedMotion ? undefined : { scale: [1, 1.05, 1], rotate: [0, 8, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -left-8 top-14 h-52 w-52 sm:h-64 sm:w-64 rounded-full border-[1.5px] border-[var(--text-primary)]/35 -z-10"
      />
      {/* Subtle Graphic Dot Grid Cluster top-right */}
      <motion.div
        aria-hidden="true"
        animate={prefersReducedMotion ? undefined : { y: [0, -5, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -right-7 top-4 -z-10"
      >
        <DotGridCluster className="text-[var(--text-primary)]/20" />
      </motion.div>
      {/* Vibrant rounded earthy eucalyptus/clay backdrop block softly drifting */}
      <motion.div
        aria-hidden="true"
        animate={prefersReducedMotion ? undefined : { y: [0, 6, 0], x: [0, 3, 0] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -right-4 bottom-6 h-[56%] w-[78%] rounded-[36px] bg-[var(--accent-sand)] dark:bg-[var(--accent-primary)]/25 -z-10"
      />
      {/* Floating warm clay starburst near top-left */}
      <StarburstSpark
        size={30}
        spin
        className="absolute -left-3 top-6 z-20 text-[var(--accent-clay)]"
      />
      {/* Interactive clickable sticker badge cycling Hayyan's roles */}
      <motion.button
        type="button"
        onClick={() => setStickerIdx((prev) => (prev + 1) % ROLE_STICKERS.length)}
        title="Click to switch role badge"
        whileHover={prefersReducedMotion ? undefined : { scale: 1.07, rotate: -3 }}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
        className="absolute -left-4 bottom-8 z-20 hidden sm:block cursor-pointer"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={ROLE_STICKERS[stickerIdx].label}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 6, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.9 }}
            transition={{ duration: 0.22 }}
          >
            <StickerBadge variant="dark" rotate="-rotate-6">
              <span className="text-[var(--accent-primary)]">
                {ROLE_STICKERS[stickerIdx].accent}
              </span>
              {ROLE_STICKERS[stickerIdx].label}
            </StickerBadge>
          </motion.div>
        </AnimatePresence>
      </motion.button>

      <motion.div
        animate={prefersReducedMotion ? undefined : { y: [0, -6, 0] }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        style={{
          rotateX: prefersReducedMotion ? 0 : smoothRotateX,
          rotateY: prefersReducedMotion ? 0 : smoothRotateY,
          transformStyle: 'preserve-3d',
        }}
        whileHover={prefersReducedMotion ? undefined : { scale: 1.018 }}
        className="group relative h-full w-full overflow-hidden rounded-[36px] rounded-b-[220px] border-2 border-[var(--bg-surface)] bg-[var(--bg-secondary)] shadow-sm transition-colors duration-300"
      >
        <img
          src={HERO_DATA.portrait}
          alt={HERO_DATA.portraitAlt}
          className="h-full w-full object-cover object-[50%_18%] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]"
        />
      </motion.div>
    </motion.div>
  );
}

function GraphicHeadline({ sizeClass }: { sizeClass: string }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <h1 className="relative text-[var(--text-primary)]">
      <MaskedLine immediate delay={0.08} className="mb-2">
        <span className="relative inline-flex items-center px-5 py-1.5 sm:px-6 sm:py-2">
          {/* Animated botanical sage rounded highlight pill with generous breathing space */}
          <motion.span
            aria-hidden="true"
            initial={prefersReducedMotion ? { scaleX: 1 } : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.75, delay: 0.28, ease: EDITORIAL_EASE }}
            className="absolute inset-0 -z-10 origin-left rounded-2xl bg-[var(--accent-primary)]"
          />
          <span
            className={`font-display font-black leading-[0.94] tracking-[-0.005em] [word-spacing:0.18em] text-[var(--accent-primary-ink)] ${sizeClass}`}
          >
            A DATA
          </span>
        </span>
      </MaskedLine>

      <MaskedLine immediate delay={0.16} className="mt-2 flex items-center gap-3.5 leading-[0.94]">
        <motion.span
          animate={prefersReducedMotion ? undefined : { rotate: [-6, -2, -8, -6] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          className="inline-flex items-center justify-center rounded-xl bg-[var(--accent-clay)] px-3.5 py-1.5 font-display font-black text-[clamp(24px,2.8vw,38px)] text-[#FAF8F4] leading-none"
        >
          &amp;
        </motion.span>
        <span className={`font-display font-black ${sizeClass}`}>ANALYTICS</span>
      </MaskedLine>

      <MaskedLine immediate delay={0.24} className={`mt-1.5 font-display font-black leading-[0.94] ${sizeClass}`}>
        <span className="relative inline-block">
          SPECIALIST<span className="text-[var(--accent-primary)]">.</span>
          <WavyUnderline className="absolute -bottom-2 left-0 w-[68%] h-3 text-[var(--accent-primary)]" />
        </span>
      </MaskedLine>
    </h1>
  );
}

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="cover" className="relative z-10 overflow-hidden">
      {/* Giant faint outlined 01 watermark matching reference */}
      <div
        aria-hidden="true"
        className="watermark-num hidden md:block absolute -left-4 bottom-2 text-[170px] lg:text-[220px] opacity-65"
      >
        01
      </div>
      {/* Soft organic botanical ribbon curve in background */}
      <OrganicRibbonWave className="hidden lg:block absolute -right-24 -top-10 w-[380px] text-[var(--accent-primary)]/[0.06] -z-10" />

      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 relative">
        {/* ================= DESKTOP (1024px+): 3-Column Dynamic Graphic Spread ================= */}
        <div className="hidden lg:grid lg:grid-cols-12 lg:gap-8 lg:items-center pt-6 pb-16 xl:pb-20">
          {/* Left Column (Headline + Floating Minimal Data Doodles + Intro + CTA) */}
          <div className="col-span-5 relative">
            {/* Subtle floating minimalist data line icons like reference */}
            <motion.div
              aria-hidden="true"
              animate={prefersReducedMotion ? undefined : { y: [0, -6, 0], rotate: [-6, -2, -6] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute -top-6 right-16 text-[var(--text-primary)]/45"
            >
              <BarChart3 size={22} strokeWidth={1.6} />
            </motion.div>
            <motion.div
              aria-hidden="true"
              animate={prefersReducedMotion ? undefined : { y: [0, 5, 0], rotate: [8, 3, 8] }}
              transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute top-28 right-6 text-[var(--text-primary)]/45"
            >
              <Database size={20} strokeWidth={1.6} />
            </motion.div>
            <motion.div
              aria-hidden="true"
              animate={prefersReducedMotion ? undefined : { y: [0, -4, 0] }}
              transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute bottom-20 right-14 text-[var(--text-primary)]/40"
            >
              <LineChart size={20} strokeWidth={1.6} />
            </motion.div>

            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
              className="mb-3 inline-flex items-center gap-2"
            >
              <span className="font-display text-3xl font-black leading-none text-[var(--accent-primary)]">
                &ldquo;
              </span>
              <span className="rounded-full bg-[var(--bg-surface)] border border-[var(--border-hairline)] px-3.5 py-1 font-hand text-[20px] font-bold leading-none text-[var(--text-primary)]">
                {HERO_DATA.greeting}
              </span>
              <FourPointSpark size={16} className="text-[var(--accent-primary)]" />
            </motion.div>

            <GraphicHeadline sizeClass="text-[clamp(50px,4.7vw,68px)]" />

            <motion.p
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.34, ease: EDITORIAL_EASE }}
              className="mt-6 max-w-[390px] font-serif-body text-[16px] leading-[1.6] text-[var(--text-muted)]"
            >
              {HERO_DATA.intro}
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.44, ease: EDITORIAL_EASE }}
              className="mt-7 flex flex-wrap items-center gap-3.5"
            >
              <EditorialPillButton label="CONTACT ME" href="#contact" />
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-5 py-2.5 font-ui text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--text-primary)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-primary)]"
              >
                <span>VIEW WORK</span>
                <ArrowDownRight size={14} className="text-[var(--accent-primary)]" />
              </a>
              <div className="hidden xl:flex items-center gap-1 text-[var(--text-muted)] ml-1">
                <CurvedArrowDoodle flip className="w-8 h-6 text-[var(--accent-primary)]" />
                <span className="font-hand text-[19px] font-bold -rotate-3 text-[var(--text-muted)]">
                  real datasets!
                </span>
              </div>
            </motion.div>
          </div>

          {/* Center Column: Arch Portrait with Amber Geometric Backdrop + Ring */}
          <div className="col-span-4 flex justify-center">
            <ArchPortrait className="w-full max-w-[360px] xl:max-w-[395px] h-[460px] xl:h-[510px]" />
          </div>

          {/* Right Column: Interactive Floating Soft-Rounded Metric Cards */}
          <div className="col-span-3 flex flex-col gap-3.5">
            {HERO_DATA.metrics.map((metric, idx) => (
              <motion.div
                key={metric.label}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.65,
                  delay: 0.22 + idx * 0.1,
                  ease: EDITORIAL_EASE,
                }}
              >
                <motion.a
                  href={`#${metric.targetSection}`}
                  animate={prefersReducedMotion ? undefined : { y: [0, -3.5, 0] }}
                  transition={{
                    duration: 3.8,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: idx * 0.55,
                  }}
                  whileHover={prefersReducedMotion ? undefined : { x: -6, scale: 1.02 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                  className={`group relative overflow-hidden flex items-center justify-between rounded-2xl border px-5 py-4 transition-all duration-200 hover:shadow-md ${
                    idx === 0
                      ? 'border-[var(--accent-primary)]/30 bg-[#DCE5DC]/85 dark:bg-[#222D25] hover:border-[var(--accent-primary)]'
                      : idx === 1
                        ? 'border-[var(--accent-clay)]/30 bg-[#EFE0CE]/85 dark:bg-[#2D241C] hover:border-[var(--accent-clay)]'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--accent-teal)]'
                  }`}
                >
                  <div>
                    <div className="font-display text-[32px] xl:text-[36px] font-black leading-none text-[var(--text-primary)]">
                      <AnimatedMetricValue metric={metric} />
                    </div>
                    <div className="mt-1 font-ui text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[var(--text-muted)]">
                      {metric.label}
                    </div>
                  </div>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--accent-primary-soft)] text-[var(--accent-primary)] transition-all duration-200 group-hover:bg-[var(--accent-primary)] group-hover:text-[var(--accent-primary-ink)] group-hover:rotate-[-12deg]">
                    <ArrowDownRight size={14} strokeWidth={2.2} />
                  </span>
                </motion.a>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ================= TABLET (640px – 1023px): Balanced 2-Column + 4-Col Metrics ================= */}
        <div className="hidden sm:block lg:hidden pt-4 pb-12">
          <div className="grid grid-cols-12 gap-8 items-center">
            <div className="col-span-7">
              <div className="mb-2.5 inline-flex items-center gap-2">
                <span className="font-display text-2xl font-black leading-none text-[var(--accent-primary)]">
                  &ldquo;
                </span>
                <span className="rounded-full bg-[var(--bg-surface)] border border-[var(--border-hairline)] px-3 py-1 font-ui text-[11.5px] font-semibold text-[var(--text-primary)]">
                  {HERO_DATA.greeting}
                </span>
              </div>
              <GraphicHeadline sizeClass="text-[48px] md:text-[56px]" />
              <p className="mt-5 max-w-[360px] font-serif-body text-[15.5px] leading-[1.58] text-[var(--text-muted)]">
                {HERO_DATA.intro}
              </p>
              <div className="mt-6">
                <EditorialPillButton label="CONTACT ME" href="#contact" />
              </div>
            </div>

            <div className="col-span-5 flex justify-end">
              <ArchPortrait className="w-full max-w-[290px] aspect-[3/4]" />
            </div>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-3">
            {HERO_DATA.metrics.map((metric) => (
              <a
                key={metric.label}
                href={`#${metric.targetSection}`}
                className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] py-4 px-4 transition-colors hover:border-[var(--accent-primary)]"
              >
                <div className="font-display text-[28px] md:text-[32px] font-black leading-none text-[var(--text-primary)]">
                  {metric.value}
                </div>
                <div className="mt-1.5 font-ui text-[10px] font-semibold uppercase tracking-[0.1em] text-[var(--text-muted)]">
                  {metric.label}
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* ================= MOBILE (< 640px): Clean 1-Column Stack ================= */}
        <div className="block sm:hidden pt-2 pb-10">
          <div className="mb-2 inline-flex items-center gap-1.5">
            <span className="font-display text-2xl font-black leading-none text-[var(--accent-primary)]">
              &ldquo;
            </span>
            <span className="rounded-full bg-[var(--bg-surface)] border border-[var(--border-hairline)] px-3 py-1 font-ui text-[11.5px] font-semibold text-[var(--text-primary)]">
              {HERO_DATA.greeting}
            </span>
          </div>

          <GraphicHeadline sizeClass="text-[clamp(36px,11vw,48px)]" />

          <p className="mt-4 font-serif-body text-[15px] leading-[1.55] text-[var(--text-muted)]">
            {HERO_DATA.intro}
          </p>

          <div className="mt-7 flex justify-center">
            <ArchPortrait className="w-[230px] h-[290px]" />
          </div>

          <div className="mt-7 grid grid-cols-3 gap-2">
            {HERO_DATA.metrics.map((metric) => (
              <a
                key={metric.label}
                href={`#${metric.targetSection}`}
                className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] py-3.5 px-3 text-center"
              >
                <div className="font-display text-[24px] font-black leading-none text-[var(--text-primary)]">
                  {metric.value}
                </div>
                <div className="mt-1 font-ui text-[9px] font-semibold uppercase tracking-[0.08em] text-[var(--text-muted)]">
                  {metric.label}
                </div>
              </a>
            ))}
          </div>

          <div className="mt-6">
            <EditorialPillButton label="CONTACT ME" href="#contact" fullWidthMobile />
          </div>
        </div>
      </div>
    </section>
  );
}
