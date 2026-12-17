import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight } from 'lucide-react';
import { TOOLS_DATA, type ProjectId, type ToolKey } from '../data/portfolioData';
import { EDITORIAL_EASE, MaskedLine, SectionDividerBar } from './EditorialMotion';
import { CurvedArrowDoodle, OrganicRibbonWave, WavyUnderline } from './GraphicAccents';
import { ToolIcon } from './ToolIcons';

const TOOL_BADGE_COLORS: Record<ToolKey, { bg: string; fg: string }> = {
  python: { bg: '#4E6B7B', fg: '#FAF8F4' },
  excel: { bg: '#3F6E52', fg: '#FAF8F4' },
  sheets: { bg: '#628F8B', fg: '#FAF8F4' },
  powerbi: { bg: '#C8844E', fg: '#FAF8F4' },
  looker: { bg: '#7E9AA3', fg: '#FAF8F4' },
  tableau: { bg: '#9F6B4B', fg: '#FAF8F4' },
};

function jumpToProject(projectId: ProjectId) {
  window.dispatchEvent(
    new CustomEvent('hayyan:jump-project', {
      detail: { projectId },
    })
  );
}

export function ToolsSection() {
  const [selectedId, setSelectedId] = useState<ToolKey>('python');
  const prefersReducedMotion = useReducedMotion();

  const activeTool = TOOLS_DATA.find((t) => t.id === selectedId) ?? TOOLS_DATA[0];
  const activeColors = TOOL_BADGE_COLORS[activeTool.id];

  const handleSelectTool = (toolId: ToolKey, primaryProjectId: ProjectId) => {
    setSelectedId(toolId);
    jumpToProject(primaryProjectId);
  };

  return (
    <section id="tools" className="relative z-10 overflow-hidden py-14 sm:py-18 lg:py-22">
      <OrganicRibbonWave className="hidden lg:block absolute -left-24 bottom-0 w-[340px] text-[var(--accent-teal)]/[0.07] -z-10" />

      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 relative">
        <SectionDividerBar label="Software & Tools" meta="03 / Analytics Stack" />

        {/* Section Header with Stylish Mixed Typography & Handwritten Hint */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between mb-8 sm:mb-10">
          <div className="flex flex-wrap items-end gap-4">
            <h2 className="font-display text-[30px] sm:text-[38px] lg:text-[44px] font-black leading-none text-[var(--text-primary)]">
              <MaskedLine className="flex items-baseline gap-2.5 flex-wrap">
                <span>TOOLS &amp;</span>
                <span className="relative inline-block font-editorial italic font-normal text-[1.18em] normal-case tracking-normal">
                  Stack<span className="font-display font-black text-[var(--accent-primary)]">.</span>
                  <WavyUnderline className="absolute -bottom-1.5 left-0 w-full h-2.5 text-[var(--accent-primary)]" />
                </span>
              </MaskedLine>
            </h2>
            <div className="hidden md:flex items-center gap-1 pb-1">
              <span className="font-hand text-[20px] font-bold -rotate-3 text-[var(--text-muted)]">
                click to jump to project!
              </span>
              <CurvedArrowDoodle className="w-8 h-6 text-[var(--accent-primary)]" />
            </div>
          </div>
          <p className="max-w-[380px] font-serif-body text-[15px] leading-snug text-[var(--text-muted)] sm:text-right">
            Click any tool to jump straight to the project where I applied it.
          </p>
        </div>

        {/* Vibrant Earth-Tones Brand-Badge Tool Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5 sm:gap-4">
          {TOOLS_DATA.map((tool, idx) => {
            const isSelected = tool.id === selectedId;
            const colors = TOOL_BADGE_COLORS[tool.id];
            return (
              <motion.button
                key={tool.id}
                type="button"
                onClick={() => handleSelectTool(tool.id, tool.primaryProjectId)}
                onMouseEnter={() => setSelectedId(tool.id)}
                aria-pressed={isSelected}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: prefersReducedMotion ? 0 : idx * 0.06,
                  ease: EDITORIAL_EASE,
                }}
                whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                className={`group relative flex items-center justify-between gap-3 rounded-3xl border p-4 sm:p-5 text-left transition-all duration-300 cursor-pointer ${
                  isSelected
                    ? 'border-[var(--accent-primary)] bg-[var(--dark-card-bg)] text-[#ECF1EC] shadow-sm'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent-primary)]'
                }`}
              >
                <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
                  <motion.div
                    style={{ backgroundColor: colors.bg, color: colors.fg }}
                    animate={
                      prefersReducedMotion
                        ? undefined
                        : { y: [0, -3, 0], rotate: [0, -3, 2, 0] }
                    }
                    transition={{
                      duration: 3.8 + (idx % 3) * 0.5,
                      repeat: Infinity,
                      ease: 'easeInOut',
                      delay: idx * 0.35,
                    }}
                    className="flex h-12 w-12 sm:h-14 sm:w-14 shrink-0 items-center justify-center rounded-2xl transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-rotate-6 group-hover:scale-110"
                  >
                    <ToolIcon id={tool.id} className="h-6 w-6 sm:h-7 sm:w-7" />
                  </motion.div>

                  <div className="min-w-0">
                    <div
                      className={`font-display text-[16px] sm:text-[18px] font-extrabold leading-tight truncate ${
                        isSelected ? 'text-white' : 'text-[var(--text-primary)]'
                      }`}
                    >
                      {tool.name}
                    </div>
                    <div
                      className={`mt-1 font-ui text-[10px] font-semibold uppercase tracking-[0.09em] truncate ${
                        isSelected ? 'text-[var(--accent-clay)]' : 'text-[var(--text-muted)]'
                      }`}
                    >
                      {tool.category}
                    </div>
                  </div>
                </div>

                <span
                  aria-hidden="true"
                  className={`hidden sm:flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-200 ${
                    isSelected
                      ? 'bg-white/10 text-[var(--accent-clay)]'
                      : 'bg-[var(--accent-primary-soft)] text-[var(--accent-primary)] group-hover:bg-[var(--accent-primary)] group-hover:text-[var(--accent-primary-ink)]'
                  }`}
                >
                  <ArrowDownRight size={14} strokeWidth={2.2} />
                </span>
              </motion.button>
            );
          })}
        </div>

        {/* Soft-Rounded Active Tool Detail Card with Direct Project Jump Links */}
        <div className="mt-5 overflow-hidden rounded-[28px] border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTool.id}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 p-6 sm:p-8 items-center"
            >
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-3">
                  <span
                    style={{ backgroundColor: activeColors.bg, color: activeColors.fg }}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-xl"
                  >
                    <ToolIcon id={activeTool.id} className="h-5 w-5" />
                  </span>
                  <span className="font-display text-2xl sm:text-[28px] font-black leading-none text-[var(--text-primary)]">
                    {activeTool.name}
                  </span>
                  <span className="rounded-full bg-[var(--accent-primary-soft)] px-3 py-1 font-ui text-[10px] font-bold uppercase tracking-[0.12em] text-[var(--text-primary)]">
                    {activeTool.category}
                  </span>
                </div>
                <p className="mt-3.5 font-serif-body text-[15.5px] sm:text-[16.5px] leading-[1.6] text-[var(--text-muted)]">
                  {activeTool.focus}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {activeTool.highlights.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-primary)]/70 px-3.5 py-1 font-ui text-[11px] font-semibold text-[var(--text-primary)]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 lg:border-l lg:border-[var(--border-hairline)] lg:pl-8 flex flex-col justify-between gap-4">
                <div>
                  <div className="font-ui text-[10.5px] font-bold uppercase tracking-[0.14em] text-[var(--accent-primary)]">
                    DIRECTLY CONNECTED PROJECT{activeTool.linkedProjects.length > 1 ? 'S' : ''}
                  </div>
                  <div className="mt-2.5 flex flex-wrap gap-2.5">
                    {activeTool.linkedProjects.map((proj) => (
                      <button
                        key={proj.projectId}
                        type="button"
                        onClick={() => jumpToProject(proj.projectId)}
                        className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-primary)] px-4 py-2 font-ui text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--accent-primary-ink)] transition-transform duration-200 hover:scale-[1.03] cursor-pointer"
                      >
                        <span>{proj.label}</span>
                        <ArrowDownRight size={14} strokeWidth={2.2} />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
