import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { EXPERIENCE_DATA } from '../data/portfolioData';
import { EDITORIAL_EASE, MaskedLine, ParallaxImage, SectionDividerBar } from './EditorialMotion';
import { StarburstSpark, StickerBadge, WavyUnderline } from './GraphicAccents';

type ExperienceFilter = 'all' | 'tracer-study-lead' | 'hitlab-mentor';

const EXP_TABS: { id: ExperienceFilter; label: string }[] = [
  { id: 'all', label: 'ALL ROLES (2)' },
  { id: 'tracer-study-lead', label: '01 PUSAT KARIER' },
  { id: 'hitlab-mentor', label: '02 HITLAB MENTOR' },
];

export function ExperienceSection() {
  const [activeTab, setActiveTab] = useState<ExperienceFilter>('all');
  const prefersReducedMotion = useReducedMotion();
  const [primaryRole, ...additionalRoles] = EXPERIENCE_DATA.roles;

  const showPrimary = activeTab === 'all' || activeTab === primaryRole?.id;
  const visibleAdditional = additionalRoles.filter(
    (r) => activeTab === 'all' || activeTab === r.id
  );

  return (
    <section
      id="experience"
      className="relative z-10 overflow-hidden py-16 sm:py-22 lg:py-26"
    >
      {/* Giant outlined 05 watermark */}
      <div
        aria-hidden="true"
        className="watermark-num hidden md:block absolute -left-4 bottom-6 text-[170px] lg:text-[210px] opacity-55"
      >
        05
      </div>

      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 relative">
        <SectionDividerBar label="Working Experience" meta={`05 / ${EXPERIENCE_DATA.meta}`} />

        {/* Section Header with Stylish Mixed Display + Italic Serif */}
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between mb-10 sm:mb-12">
          <h2 className="font-display text-[clamp(32px,4.5vw,48px)] font-black leading-none text-[var(--text-primary)]">
            <MaskedLine className="flex flex-wrap items-baseline gap-3">
              <span>WORKING</span>
              <span className="relative inline-block font-editorial italic font-normal text-[1.18em] normal-case tracking-normal">
                Experience<span className="font-display font-black text-[var(--accent-primary)]">.</span>
                <WavyUnderline className="absolute -bottom-1.5 left-0 w-full h-2.5 text-[var(--accent-primary)]" />
              </span>
            </MaskedLine>
          </h2>
          <div className="inline-flex items-center gap-2">
            <StarburstSpark size={18} spin className="text-[var(--accent-primary)]" />
            <span className="font-ui text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
              {EXPERIENCE_DATA.meta}
            </span>
          </div>
        </div>

        {/* Interactive Role Switcher Pills */}
        <div
          role="tablist"
          aria-label="Filter experience roles"
          className="mb-8 inline-flex flex-wrap items-center gap-1.5 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1.5"
        >
          {EXP_TABS.map((tab) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveTab(tab.id)}
                className={`relative isolate rounded-xl px-4 py-2 font-ui text-[11px] font-bold uppercase tracking-[0.1em] transition-colors duration-200 cursor-pointer ${
                  isSelected
                    ? 'text-[var(--accent-primary-ink)]'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="expTabPill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 z-0 rounded-xl bg-[var(--accent-primary)]"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Role 01: Primary Leadership Role + Featured Photo */}
        {primaryRole && showPrimary && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start rounded-[30px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-8 lg:p-10">
            {/* Left: Numbered Role + Soft-Rounded Responsibility Cards */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex h-8 min-w-8 items-center justify-center rounded-xl bg-[var(--accent-primary)] px-2.5 font-display text-[15px] font-black leading-none text-[var(--accent-primary-ink)]">
                    01
                  </span>
                  <div className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-primary-soft)] px-3.5 py-1 font-ui text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--text-primary)]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)]" />
                    {primaryRole.badge}
                  </div>
                  <span className="font-ui text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                    {primaryRole.period}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-[clamp(24px,3vw,34px)] font-black leading-[1.04] text-[var(--text-primary)]">
                  {primaryRole.role}
                </h3>

                <p className="mt-2 font-editorial italic text-[22px] sm:text-[24px] leading-snug text-[var(--text-muted)]">
                  {primaryRole.organization}
                </p>
              </div>

              <ul className="mt-7 space-y-2.5">
                {primaryRole.responsibilities.map((item, idx) => (
                  <motion.li
                    key={item}
                    initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{
                      duration: 0.55,
                      delay: prefersReducedMotion ? 0 : idx * 0.07,
                      ease: EDITORIAL_EASE,
                    }}
                    whileHover={prefersReducedMotion ? undefined : { x: 6 }}
                    className="flex items-baseline gap-3.5 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-primary)]/60 px-4 py-3.5 transition-colors duration-200 hover:border-[var(--accent-primary)]"
                  >
                    <span className="font-display text-[13px] font-extrabold text-[var(--accent-primary)] shrink-0">
                      0{idx + 1}
                    </span>
                    <span className="font-serif-body text-[15px] sm:text-[15.5px] leading-[1.5] text-[var(--text-primary)]">
                      {item}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* Right: Experience Photo with Subtle Yellow Offset Backdrop */}
            {primaryRole.image && (
              <div className="lg:col-span-7">
                <div className="relative">
                  <motion.div
                    animate={prefersReducedMotion ? undefined : { y: [0, -4, 0], rotate: [0, -2, 1, 0] }}
                    transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
                    className="pointer-events-none absolute -left-3 -top-3 z-20"
                  >
                    <StickerBadge variant="amber" rotate="-rotate-3">
                      ✦ TEAM LEAD • 2026
                    </StickerBadge>
                  </motion.div>
                  <motion.div
                    aria-hidden="true"
                    initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: 18, y: 18 }}
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.8, ease: EDITORIAL_EASE }}
                    className="pointer-events-none absolute -right-2.5 -bottom-2.5 h-[62%] w-[62%] rounded-[28px] bg-[var(--accent-sand)] dark:bg-[var(--accent-primary)]/25"
                  />
                  <div className="relative z-10">
                    <ParallaxImage
                      src={primaryRole.image}
                      alt={primaryRole.imageAlt ?? primaryRole.role}
                      aspectClass="aspect-[16/10]"
                      containerClass="rounded-[24px] border-2 border-[var(--bg-surface)]"
                    />
                  </div>
                </div>
                <div className="mt-5 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between text-[11px] font-ui font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">
                  <span>{primaryRole.imageCaptionLeft}</span>
                  <span>{primaryRole.imageCaptionRight}</span>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Role 02+: Additional Editorial Roles (Data Analyst Mentor at HITLAB) */}
        {visibleAdditional.map((roleItem, roleIdx) => (
          <motion.div
            layout
            key={roleItem.id}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
            className={`${showPrimary ? 'mt-6 sm:mt-8' : ''} grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start rounded-[30px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-8 lg:p-10`}
          >
            {/* Left (5/12): Numbered Role Heading & Pill Focus Tags */}
            <div className="lg:col-span-5">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex h-8 min-w-8 items-center justify-center rounded-xl bg-[var(--accent-clay)] px-2.5 font-display text-[15px] font-black leading-none text-[#FAF8F4]">
                  {String(roleIdx + 2).padStart(2, '0')}
                </span>
                <div className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-primary-soft)] px-3.5 py-1 font-ui text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--text-primary)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)]" />
                  {roleItem.badge}
                </div>
                <span className="font-ui text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                  {roleItem.period}
                </span>
              </div>

              <h3 className="mt-5 font-display text-[clamp(24px,3vw,34px)] font-black leading-[1.04] text-[var(--text-primary)]">
                {roleItem.role}
              </h3>

              <p className="mt-2 font-editorial italic text-[22px] sm:text-[24px] leading-snug text-[var(--text-muted)]">
                {roleItem.organization}
              </p>

              {roleItem.focusAreas && roleItem.focusAreas.length > 0 && (
                <div className="mt-6 flex flex-wrap gap-2">
                  {roleItem.focusAreas.map((area) => (
                    <span
                      key={area}
                      className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-primary)]/75 px-3.5 py-1.5 font-ui text-[10.5px] font-semibold text-[var(--text-primary)]"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Right (7/12): Soft-Rounded Responsibility Cards */}
            <div className="lg:col-span-7">
              <ul className="space-y-2.5">
                {roleItem.responsibilities.map((item, idx) => (
                  <motion.li
                    key={item}
                    initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{
                      duration: 0.55,
                      delay: prefersReducedMotion ? 0 : idx * 0.07,
                      ease: EDITORIAL_EASE,
                    }}
                    whileHover={prefersReducedMotion ? undefined : { x: 6 }}
                    className="flex items-baseline gap-3.5 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-primary)]/60 px-4 py-4 sm:px-5 transition-colors duration-200 hover:border-[var(--accent-primary)]"
                  >
                    <span className="font-display text-[13px] font-extrabold text-[var(--accent-primary)] shrink-0">
                      0{idx + 1}
                    </span>
                    <span className="font-serif-body text-[15px] sm:text-[16px] leading-[1.55] text-[var(--text-primary)]">
                      {item}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
