import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';
import { Award, BarChart2, CheckCircle2, Database, Lightbulb, Lock, TrendingUp, X } from 'lucide-react';
import {
  PROJECTS_DATA,
  type ProjectCaseStudy,
  type ProjectCategory,
  type ProjectId,
} from '../data/portfolioData';
import {
  AnimatedCredentialLink,
  EDITORIAL_EASE,
  EditorialPillButton,
  MaskedLine,
  ParallaxImage,
  SectionDividerBar,
} from './EditorialMotion';
import { DotGridCluster, FourPointSpark, OrganicRibbonWave, WavyUnderline } from './GraphicAccents';

function AnimatedCardMetric({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const prefersReducedMotion = useReducedMotion();
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!inView || prefersReducedMotion) {
      setDisplay(value);
      return;
    }

    const match = value.match(/(\d[\d,]*(?:\.\d+)?)/);
    if (!match || match.index === undefined) {
      setDisplay(value);
      return;
    }

    const rawNumStr = match[1];
    const hasComma = rawNumStr.includes(',');
    const decimalPart = rawNumStr.split('.')[1];
    const decimals = decimalPart ? decimalPart.length : 0;
    const targetNum = parseFloat(rawNumStr.replace(/,/g, ''));
    const prefix = value.slice(0, match.index);
    const suffix = value.slice(match.index + rawNumStr.length);

    if (Number.isNaN(targetNum)) {
      setDisplay(value);
      return;
    }

    const duration = 1050;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const progress = Math.max(0, Math.min((now - start) / duration, 1));
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = targetNum * eased;

      let formatted: string;
      if (decimals > 0) {
        formatted = current.toFixed(decimals);
      } else {
        const rounded = Math.round(current);
        formatted = hasComma ? rounded.toLocaleString('en-US') : rounded.toString();
      }

      setDisplay(`${prefix}${formatted}${suffix}`);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplay(value);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, value, prefersReducedMotion]);

  return <span ref={ref}>{display}</span>;
}

function MiniPulseBars({ dark = false, delayOffset = 0 }: { dark?: boolean; delayOffset?: number }) {
  const prefersReducedMotion = useReducedMotion();
  const heights = [
    ['35%', '95%', '50%', '35%'],
    ['70%', '30%', '100%', '70%'],
    ['45%', '85%', '35%', '45%'],
  ];

  return (
    <span className="inline-flex h-4 items-end gap-[2.5px]" aria-hidden="true">
      {heights.map((seq, i) => (
        <motion.span
          key={i}
          animate={prefersReducedMotion ? undefined : { height: seq }}
          transition={{
            duration: 1.8 + i * 0.25,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: delayOffset + i * 0.18,
          }}
          style={{ height: seq[0] }}
          className={`w-[2.5px] rounded-full ${
            dark ? 'bg-[#FAF8F4]/70' : 'bg-[var(--accent-clay)]'
          }`}
        />
      ))}
    </span>
  );
}

const JAKARTA_REGIONS = [
  { name: 'Jakarta Selatan', multiplier: 1.38 },
  { name: 'Jakarta Pusat', multiplier: 1.44 },
  { name: 'Jakarta Barat', multiplier: 1.06 },
  { name: 'Jakarta Utara', multiplier: 1.12 },
  { name: 'Jakarta Timur', multiplier: 0.92 },
] as const;

function JakartaEstimatorWidget() {
  const [regionIndex, setRegionIndex] = useState(2); // Jakarta Barat default matching PDF
  const [landArea, setLandArea] = useState(120);
  const [buildingArea, setBuildingArea] = useState(300);

  const region = JAKARTA_REGIONS[regionIndex];
  const estimatedIDR = Math.round(((landArea * 18.2 + buildingArea * 3.1) * region.multiplier) * 1_000_000);
  const lowerBound = Math.round(estimatedIDR * 0.85);
  const upperBound = Math.round(estimatedIDR * 1.15);

  const formatIDR = (val: number) => `Rp ${val.toLocaleString('id-ID')}`;

  return (
    <div className="mt-6 rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-7">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-[var(--border-hairline)] pb-5">
        <div>
          <div className="inline-flex items-center gap-2 font-ui text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--accent-primary)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)]" />
            INTERACTIVE PRICE ESTIMATOR PREVIEW
          </div>
          <div className="mt-1.5 font-serif-body text-[14.5px] text-[var(--text-muted)]">
            Random Forest Regressor estimator (Land Area 71.49% &amp; Building Area 18.29%).
          </div>
        </div>
        <div className="shrink-0 rounded-2xl bg-[var(--dark-card-bg)] px-5 py-3.5 text-left sm:text-right text-[#FAF8F4]">
          <div className="font-ui text-[9.5px] font-bold uppercase tracking-[0.14em] text-[#A8B8AE]">
            ESTIMASI HARGA • {region.name.toUpperCase()}
          </div>
          <div className="mt-1 font-ui text-[22px] sm:text-[25px] font-semibold tracking-tight leading-none text-[#FAF8F4]">
            {formatIDR(estimatedIDR)}
          </div>
          <div className="mt-2 flex flex-wrap sm:justify-end gap-x-3 gap-y-1 font-ui text-[10px] text-[#C2CFC7]">
            <span>-15%: {formatIDR(lowerBound)}</span>
            <span>+15%: {formatIDR(upperBound)}</span>
          </div>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div>
          <label
            htmlFor="jkt-region"
            className="block font-ui text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--text-muted)] mb-2"
          >
            Lokasi (5 Wilayah Jakarta)
          </label>
          <select
            id="jkt-region"
            value={regionIndex}
            onChange={(e) => setRegionIndex(Number(e.target.value))}
            className="w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-3.5 py-2.5 font-ui text-xs font-semibold text-[var(--text-primary)]"
          >
            {JAKARTA_REGIONS.map((r, i) => (
              <option key={r.name} value={i}>
                {r.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <div className="flex items-baseline justify-between mb-2">
            <label
              htmlFor="jkt-land"
              className="font-ui text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--text-muted)]"
            >
              Luas Tanah <span className="text-[var(--accent-primary)]">(71.49%)</span>
            </label>
            <span className="font-ui text-[14px] font-semibold leading-none text-[var(--text-primary)]">
              {landArea} <span className="text-[11px] font-normal text-[var(--text-muted)]">m²</span>
            </span>
          </div>
          <input
            id="jkt-land"
            type="range"
            min={60}
            max={400}
            step={10}
            value={landArea}
            onChange={(e) => setLandArea(Number(e.target.value))}
            className="w-full accent-[var(--accent-primary)] cursor-pointer"
          />
        </div>

        <div>
          <div className="flex items-baseline justify-between mb-2">
            <label
              htmlFor="jkt-building"
              className="font-ui text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--text-muted)]"
            >
              Luas Bangunan <span className="text-[var(--accent-primary)]">(18.29%)</span>
            </label>
            <span className="font-ui text-[14px] font-semibold leading-none text-[var(--text-primary)]">
              {buildingArea} <span className="text-[11px] font-normal text-[var(--text-muted)]">m²</span>
            </span>
          </div>
          <input
            id="jkt-building"
            type="range"
            min={45}
            max={360}
            step={15}
            value={buildingArea}
            onChange={(e) => setBuildingArea(Number(e.target.value))}
            className="w-full accent-[var(--accent-primary)] cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
}

function TracerBreakdownWidget() {
  const outcomes = [
    { label: 'Working (Bekerja)', count: 2733, pct: '54.23%', barWidth: 100 },
    { label: 'Not Yet Working (Belum Bekerja)', count: 1588, pct: '31.51%', barWidth: 58.1 },
    { label: 'Further Study (Melanjutkan Studi)', count: 486, pct: '9.64%', barWidth: 17.8 },
    { label: 'Entrepreneurship (Wirausaha)', count: 216, pct: '4.29%', barWidth: 7.9 },
    { label: 'Study & Working (Studi & Bekerja)', count: 17, pct: '0.34%', barWidth: 1.5 },
  ];

  return (
    <div className="mt-6 rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-7">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-[var(--border-hairline)] pb-4 mb-5">
        <span className="font-ui text-[10.5px] font-bold uppercase tracking-[0.15em] text-[var(--text-muted)]">
          POST-GRADUATION ALUMNI ACTIVITY BREAKDOWN
        </span>
        <span className="inline-flex items-baseline gap-1.5 rounded-full bg-[var(--accent-primary-soft)] px-3.5 py-1 text-[var(--text-primary)]">
          <span className="font-ui text-[12.5px] font-semibold leading-none">66.89%</span>
          <span className="font-ui text-[10px] font-medium uppercase tracking-[0.1em] text-[var(--text-muted)]">
            of 7,535 alumni
          </span>
        </span>
      </div>
      <div className="space-y-4">
        {outcomes.map((item) => (
          <div key={item.label}>
            <div className="flex items-baseline justify-between gap-2 mb-1.5">
              <span className="font-ui text-[12.5px] font-medium text-[var(--text-primary)]">
                {item.label}
              </span>
              <span className="flex items-center gap-2 shrink-0">
                <span className="font-ui text-[14.5px] font-semibold leading-none text-[var(--text-primary)]">
                  {item.count.toLocaleString()}
                </span>
                <span className="rounded-full bg-[var(--bg-primary)] px-2.5 py-0.5 font-ui text-[10.5px] font-medium text-[var(--text-muted)]">
                  {item.pct}
                </span>
              </span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-[var(--bg-primary)]">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${item.barWidth}%` }}
                transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
                className={`h-full rounded-full ${
                  item.barWidth === 100
                    ? 'bg-[var(--accent-primary)]'
                    : item.barWidth > 50
                      ? 'bg-[var(--accent-clay)]'
                      : 'bg-[var(--accent-teal)]'
                }`}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function CafeBreakdownWidget() {
  const items = [
    { label: 'Salad (Top Product)', revenue: 17315, share: 100 },
    { label: 'Sandwich', revenue: 13644, share: 79 },
    { label: 'Smoothie', revenue: 13296, share: 77 },
    { label: 'Juice', revenue: 10509, share: 61 },
    { label: 'Cake', revenue: 10377, share: 60 },
  ];

  return (
    <div className="mt-6 rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-7">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-[var(--border-hairline)] pb-4 mb-5">
        <span className="font-ui text-[10.5px] font-bold uppercase tracking-[0.15em] text-[var(--text-muted)]">
          TOP PRODUCTS BY REVENUE • PEAK MONTH: JUNE (7,350)
        </span>
        <span className="inline-flex items-baseline gap-1.5 rounded-full bg-[var(--accent-primary-soft)] px-3.5 py-1 text-[var(--text-primary)]">
          <span className="font-ui text-[12.5px] font-semibold leading-none">99.43%</span>
          <span className="font-ui text-[10px] font-medium uppercase tracking-[0.1em] text-[var(--text-muted)]">
            cleaned retention
          </span>
        </span>
      </div>
      <div className="space-y-4">
        {items.map((item) => (
          <div key={item.label}>
            <div className="flex items-baseline justify-between mb-1.5">
              <span className="font-ui text-[12.5px] font-medium text-[var(--text-primary)]">
                {item.label}
              </span>
              <span className="font-ui text-[14.5px] font-semibold leading-none text-[var(--text-primary)]">
                {item.revenue.toLocaleString()}
              </span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-[var(--bg-primary)]">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${item.share}%` }}
                transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
                className={`h-full rounded-full ${
                  item.share === 100
                    ? 'bg-[var(--accent-primary)]'
                    : 'bg-[var(--accent-teal)]'
                }`}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const METRIC_ICONS = [Database, TrendingUp, BarChart2, Award];

const FILTER_CATEGORIES: ProjectCategory[] = [
  'ALL',
  'BI & DASHBOARD',
  'EDA',
  'MACHINE LEARNING',
];

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(null);
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('ALL');
  const [highlightedProjectId, setHighlightedProjectId] = useState<ProjectId | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const filteredProjects =
    activeFilter === 'ALL'
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((p) => p.category === activeFilter);

  // Direct jump listener triggered when clicking any Tool card in ToolsSection
  useEffect(() => {
    const handleJump = (event: Event) => {
      const custom = event as CustomEvent<{ projectId?: ProjectId }>;
      const targetId = custom.detail?.projectId;
      if (!targetId) return;

      setActiveFilter('ALL');
      setHighlightedProjectId(targetId);

      setTimeout(() => {
        const el = document.getElementById(`project-${targetId}`);
        if (el) {
          el.scrollIntoView({
            behavior: prefersReducedMotion ? 'auto' : 'smooth',
            block: 'start',
          });
        }
      }, 60);

      setTimeout(() => {
        setHighlightedProjectId((prev) => (prev === targetId ? null : prev));
      }, 2400);
    };

    window.addEventListener('hayyan:jump-project', handleJump);
    return () => window.removeEventListener('hayyan:jump-project', handleJump);
  }, [prefersReducedMotion]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProject]);

  return (
    <section
      id="projects"
      className="relative z-10 overflow-hidden bg-[var(--bg-band)]/70 py-16 sm:py-22 lg:py-26"
    >
      {/* Giant outlined 06 watermark + soft organic curve */}
      <div
        aria-hidden="true"
        className="watermark-num hidden md:block absolute -right-4 bottom-8 text-[170px] lg:text-[210px] opacity-55"
      >
        06
      </div>
      <OrganicRibbonWave className="hidden lg:block absolute -right-20 top-12 w-[360px] text-[var(--accent-primary)]/[0.06] -z-10" />

      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 relative">
        <SectionDividerBar label="Portfolio" meta="06 / Selected Case Studies" />

        {/* Section Header + Interactive Category Filter Pills */}
        <div className="relative flex flex-col gap-6 mb-10 sm:mb-12">
          <DotGridCluster className="hidden lg:block absolute right-0 -top-6 text-[var(--text-primary)]/15" />
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="font-display text-[clamp(34px,4.8vw,50px)] font-black leading-none text-[var(--text-primary)]">
              <MaskedLine className="flex flex-wrap items-baseline gap-3">
                <span>SELECTED</span>
                <span className="relative inline-block font-editorial italic font-normal text-[1.18em] normal-case tracking-normal">
                  Portfolio<span className="font-display font-black text-[var(--accent-primary)]">.</span>
                  <WavyUnderline className="absolute -bottom-1.5 left-0 w-full h-2.5 text-[var(--accent-primary)]" />
                </span>
                <FourPointSpark size={20} className="text-[var(--accent-primary)] self-center" />
              </MaskedLine>
            </h2>
            <p className="max-w-[400px] font-serif-body text-[15px] leading-snug text-[var(--text-muted)] sm:text-right">
              Overview of each project&apos;s case study. Click <strong className="text-[var(--text-primary)]">Case Study</strong> to inspect full results, insights &amp; recommendations.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by discipline"
            className="flex flex-wrap items-center gap-2 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-2"
          >
            {FILTER_CATEGORIES.map((category) => {
              const isSelected = activeFilter === category;
              const count =
                category === 'ALL'
                  ? PROJECTS_DATA.length
                  : PROJECTS_DATA.filter((p) => p.category === category).length;

              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(category)}
                  className={`relative isolate rounded-xl px-4 py-2 font-ui text-[11px] font-bold uppercase tracking-[0.1em] transition-colors duration-200 cursor-pointer ${
                    isSelected
                      ? 'text-[var(--accent-primary-ink)]'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="projectFilterPill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 z-0 rounded-xl bg-[var(--accent-primary)]"
                    />
                  )}
                  <span className="relative z-10">
                    {category} ({count})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Full-Width Showcase Cards: Unified Clean Earth-Tones Design */}
        <motion.div layout className="space-y-8 sm:space-y-12">
          {filteredProjects.map((project, idx) => {
            const isHighlighted = highlightedProjectId === project.id;

            return (
              <motion.article
                layout
                id={`project-${project.id}`}
                key={project.id}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.14 }}
                transition={{
                  duration: 0.7,
                  delay: prefersReducedMotion ? 0 : idx * 0.06,
                  ease: EDITORIAL_EASE,
                }}
                className={`group scroll-mt-24 rounded-[30px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] transition-all duration-500 p-5 sm:p-8 lg:p-10 ${
                  isHighlighted
                    ? 'ring-4 ring-[var(--accent-clay)] shadow-lg'
                    : ''
                }`}
              >
                {/* Project Number, Title & Subtitle FIRST (above the image) */}
                <div className="mb-4 sm:mb-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <div className="flex items-start sm:items-center gap-3.5">
                    <span className="inline-flex h-9 min-w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-primary)] px-2.5 font-display text-[16px] font-black leading-none text-[var(--accent-primary-ink)]">
                      {project.number}
                    </span>
                    <div>
                      <h3 className="font-display text-[clamp(22px,3vw,34px)] font-black leading-tight text-[var(--text-primary)]">
                        {project.title}
                      </h3>
                      <p className="mt-0.5 font-ui text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                        {project.subtitle}
                      </p>
                    </div>
                  </div>

                  {/* Compact Tool Stack Badges */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-primary)]/70 px-3 py-1 font-ui text-[10px] font-semibold text-[var(--text-muted)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Image Showcase Container */}
                <div
                  onClick={() => setSelectedProject(project)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedProject(project);
                    }
                  }}
                  aria-label={`Inspect ${project.title} detailed results and case study`}
                  className="cursor-pointer"
                >
                  <ParallaxImage
                    src={project.image}
                    alt={project.imageAlt}
                    aspectClass="aspect-[16/9]"
                    fit="contain"
                    containerClass="rounded-[22px] border border-[var(--border-hairline)] bg-[#F7F5F0] dark:bg-[#141A16]"
                  />
                </div>

                {/* Year, Tag, Action Buttons + Structured 4-Part Case Study Overview */}
                <div className="mt-5 sm:mt-6">
                  <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4 border-b border-[var(--border-hairline)] pb-4 mb-6">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="rounded-full border border-[var(--border-hairline)] px-3 py-1 font-ui text-[10.5px] font-bold uppercase tracking-[0.12em] text-[var(--text-muted)]">
                        {project.year}
                      </span>
                      <span className="inline-flex items-center rounded-full bg-[var(--accent-primary-soft)] px-3.5 py-1 font-ui text-[10.5px] font-bold uppercase tracking-[0.12em] text-[var(--text-primary)]">
                        {project.tag}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 sm:gap-5">
                      {project.liveUrl && (
                        <AnimatedCredentialLink
                          label={project.liveLabel ?? 'OPEN PROJECT'}
                          href={project.liveUrl}
                          external
                        />
                      )}
                      <EditorialPillButton
                        label="CASE STUDY & RESULTS"
                        size="sm"
                        onClick={() => setSelectedProject(project)}
                        ariaLabel={`Open full results and insights for ${project.title}`}
                      />
                    </div>
                  </div>

                  {/* Clean 2x2 Case Study Narrative Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4">
                    {project.overviewBlocks.map((block, bIdx) => (
                      <motion.div
                        key={block.label}
                        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.25 }}
                        transition={{
                          duration: 0.45,
                          delay: prefersReducedMotion ? 0 : bIdx * 0.06,
                          ease: EDITORIAL_EASE,
                        }}
                        whileHover={prefersReducedMotion ? undefined : { y: -3 }}
                        className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-primary)]/55 p-4 sm:p-5 transition-colors duration-200 hover:border-[var(--accent-primary)]/50"
                      >
                        <div className="flex items-center gap-2.5 mb-2">
                          <span
                            className={`inline-flex h-6 min-w-6 items-center justify-center rounded-lg px-1.5 font-ui text-[10.5px] font-bold ${
                              bIdx % 2 === 0
                                ? 'bg-[var(--accent-primary)] text-[var(--accent-primary-ink)]'
                                : 'bg-[var(--accent-clay)] text-[#FAF8F4]'
                            }`}
                          >
                            {block.number}
                          </span>
                          <h4 className="font-ui text-[12.5px] font-bold uppercase tracking-[0.08em] text-[var(--text-primary)]">
                            {block.label}
                          </h4>
                        </div>
                        <p className="font-serif-body text-[14.5px] leading-[1.6] text-[var(--text-muted)]">
                          {block.text}
                        </p>
                      </motion.div>
                    ))}
                  </div>

                  {project.confidentialityNote && (
                    <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-[var(--accent-clay)]/35 bg-[var(--accent-clay-soft)] px-4 py-3 text-[12.5px] leading-relaxed text-[var(--text-primary)]">
                      <Lock size={14} strokeWidth={2} className="mt-0.5 shrink-0 text-[var(--accent-clay)]" />
                      <span>{project.confidentialityNote}</span>
                    </div>
                  )}
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>

      {/* Detailed Results & Case Study Modal (Opens when CASE STUDY is clicked) */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/55 p-4 sm:p-6 backdrop-blur-[2px]"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={`${selectedProject.title} detailed results`}
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.98 }}
              transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-[900px] overflow-y-auto rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-primary)] p-5 sm:p-8 lg:p-10 text-[var(--text-primary)]"
            >
              {/* Modal Header */}
              <div className="flex items-start justify-between gap-4 border-b border-[var(--border-hairline)] pb-5">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5 font-ui text-[10.5px] font-bold uppercase tracking-[0.16em] text-[var(--accent-primary)]">
                    <span>RESULT &amp; CASE STUDY {selectedProject.number}</span>
                    <span>•</span>
                    <span>{selectedProject.tag}</span>
                    <span>•</span>
                    <span>{selectedProject.year}</span>
                  </div>
                  <h3 className="mt-2 font-display text-2xl sm:text-4xl font-black leading-none">
                    {selectedProject.title}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close case study"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border-hairline)] text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-surface)] cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>

              {/* 4 Animated Earth-Tones Result Metric Cards */}
              <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
                {selectedProject.metrics.map((m, mIdx) => {
                  const MetricIcon = METRIC_ICONS[mIdx % METRIC_ICONS.length];
                  const cardStyle =
                    mIdx === 0
                      ? 'bg-[#4A7A5E] text-[#FAF8F4] border-transparent'
                      : mIdx === 1
                        ? 'bg-[var(--dark-card-bg)] text-[#ECF1EC] border-transparent'
                        : mIdx === 2
                          ? 'bg-[var(--bg-band)] text-[var(--text-primary)] border-[var(--border-hairline)]'
                          : 'bg-[var(--accent-sand)] text-[var(--text-primary)] border-[var(--accent-clay)]/30 dark:bg-[#2F271F] dark:text-[#ECF1EC]';

                  const iconBadgeStyle =
                    mIdx === 0
                      ? 'bg-black/15 text-[#FAF8F4]'
                      : mIdx === 1
                        ? 'bg-[var(--accent-clay)] text-[#FAF8F4]'
                        : mIdx === 2
                          ? 'bg-[#628F8B] text-[#FAF8F4]'
                          : 'bg-[#8C925A] text-[#FAF8F4]';

                  const labelStyle =
                    mIdx === 0
                      ? 'text-[#FAF8F4]/80'
                      : mIdx === 1
                        ? 'text-[#B5C6BC]'
                        : 'text-[var(--text-muted)]';

                  return (
                    <motion.div
                      key={m.label}
                      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: mIdx * 0.06, ease: EDITORIAL_EASE }}
                      className={`relative overflow-hidden rounded-2xl border p-3.5 ${cardStyle}`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-2.5">
                        <span className={`inline-flex h-7 w-7 items-center justify-center rounded-xl ${iconBadgeStyle}`}>
                          <MetricIcon size={14} strokeWidth={2.2} />
                        </span>
                        <MiniPulseBars dark={mIdx === 0} delayOffset={mIdx * 0.25} />
                      </div>
                      <div className="font-ui text-[18px] sm:text-[20px] font-semibold tracking-tight leading-tight">
                        <AnimatedCardMetric value={m.value} />
                      </div>
                      <div className={`mt-1 font-ui text-[9.5px] font-semibold uppercase tracking-[0.1em] ${labelStyle}`}>
                        {m.label}
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* 01 Business Insights & 02 Business Recommendations (Matching PDF Pages 7 & 9) */}
              <div className="mt-7 grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* 01 Business Insights */}
                <div className="rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5">
                  <div className="flex items-center gap-2.5 mb-3.5">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-xl bg-[var(--accent-primary)] text-[var(--accent-primary-ink)]">
                      <Lightbulb size={14} strokeWidth={2.2} />
                    </span>
                    <div>
                      <div className="font-ui text-[9.5px] font-bold uppercase tracking-[0.14em] text-[var(--accent-primary)]">
                        01 / RESULT
                      </div>
                      <h4 className="font-display text-lg font-extrabold leading-none">
                        BUSINESS INSIGHTS
                      </h4>
                    </div>
                  </div>
                  <ul className="space-y-2.5">
                    {selectedProject.businessInsights.map((insight) => (
                      <li
                        key={insight}
                        className="flex items-start gap-2.5 font-serif-body text-[14.5px] leading-[1.58] text-[var(--text-muted)]"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-primary)]" />
                        <span>{insight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* 02 Business Recommendations */}
                <div className="rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5">
                  <div className="flex items-center gap-2.5 mb-3.5">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-xl bg-[var(--accent-clay)] text-[#FAF8F4]">
                      <CheckCircle2 size={14} strokeWidth={2.2} />
                    </span>
                    <div>
                      <div className="font-ui text-[9.5px] font-bold uppercase tracking-[0.14em] text-[var(--accent-clay)]">
                        02 / ACTION
                      </div>
                      <h4 className="font-display text-lg font-extrabold leading-none">
                        BUSINESS RECOMMENDATIONS
                      </h4>
                    </div>
                  </div>
                  <ul className="space-y-2.5">
                    {selectedProject.businessRecommendations.map((rec) => (
                      <li
                        key={rec}
                        className="flex items-start gap-2.5 font-serif-body text-[14.5px] leading-[1.58] text-[var(--text-muted)]"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-clay)]" />
                        <span>{rec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Interactive Visual Breakdown / Estimator Widget */}
              {selectedProject.id === 'jakarta-house-price' ? (
                <JakartaEstimatorWidget />
              ) : selectedProject.id === 'tracer-study-2025' ? (
                <TracerBreakdownWidget />
              ) : (
                <CafeBreakdownWidget />
              )}

              {selectedProject.confidentialityNote && (
                <div className="mt-5 flex items-start gap-3 rounded-2xl border border-[var(--accent-clay)]/35 bg-[var(--accent-clay-soft)] px-4 py-3 text-[12.5px] leading-relaxed text-[var(--text-primary)]">
                  <Lock size={14} strokeWidth={2} className="mt-0.5 shrink-0 text-[var(--accent-clay)]" />
                  <span>{selectedProject.confidentialityNote}</span>
                </div>
              )}

              {/* External Links to Live Project & Repository */}
              {(selectedProject.liveUrl || selectedProject.repoUrl) && (
                <div className="mt-6 flex flex-wrap items-center gap-5 border-t border-[var(--border-hairline)] pt-5">
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[var(--btn-bg)] px-5 py-2.5 font-ui text-[10.5px] font-bold uppercase tracking-[0.14em] text-[var(--btn-text)] transition-transform duration-200 hover:scale-[1.02]"
                    >
                      <span>{selectedProject.liveLabel ?? 'OPEN LIVE PROJECT'} ↗</span>
                    </a>
                  )}
                  {selectedProject.repoUrl && (
                    <AnimatedCredentialLink
                      label="VIEW CODE / NOTEBOOK"
                      href={selectedProject.repoUrl}
                      external
                    />
                  )}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
