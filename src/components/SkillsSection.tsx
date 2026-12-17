import { motion, useReducedMotion } from 'framer-motion';
import { BarChart3, DatabaseZap, PieChart, Users } from 'lucide-react';
import { MARQUEE_PHRASES, SKILLS_DATA } from '../data/portfolioData';
import { EDITORIAL_EASE, SectionDividerBar } from './EditorialMotion';
import { DotGridCluster, FourPointSpark, StarburstSpark } from './GraphicAccents';

const SKILL_ICONS = [BarChart3, PieChart, DatabaseZap, Users];
const SKILL_EARTH_TILES = [
  'bg-[#4A7A5E] text-[#FAF8F4]',
  'bg-[#628F8B] text-[#FAF8F4]',
  'bg-[#C8844E] text-[#FAF8F4]',
  'bg-[#8C925A] text-[#FAF8F4]',
];

export function SkillsSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="skills" className="relative z-10 overflow-hidden py-12 sm:py-16 lg:py-20">
      {/* Giant outlined background watermark */}
      <div
        aria-hidden="true"
        className="watermark-num hidden md:block absolute -left-2 bottom-10 text-[150px] lg:text-[190px] opacity-55"
      >
        02
      </div>

      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 relative">
        <SectionDividerBar label="Core Skills" meta="02 / Capabilities" />

        {/* Playful Graphic Section Title inspired by Reference Slide 3 */}
        <div className="relative mb-10 sm:mb-12 text-center">
          <DotGridCluster className="hidden md:block absolute right-6 -top-2 text-[var(--text-primary)]/15" />
          <div
            aria-hidden="true"
            className="watermark-num pointer-events-none select-none text-[42px] sm:text-[64px] lg:text-[78px] opacity-40"
          >
            CORE CAPABILITIES.
          </div>
          <h2 className="relative -mt-8 sm:-mt-12 lg:-mt-14 inline-flex flex-wrap items-center justify-center gap-2 sm:gap-3 font-display text-[28px] sm:text-[38px] lg:text-[46px] font-black text-[var(--text-primary)]">
            <StarburstSpark size={24} spin className="text-[var(--accent-primary)] mr-1" />
            <span>CORE</span>
            <span className="inline-block -rotate-6 rounded-xl bg-[var(--accent-clay)] px-2.5 py-0.5 text-[0.72em] font-black text-[#FAF8F4]">
              OF
            </span>
            <span className="font-editorial italic font-normal text-[1.18em] normal-case tracking-normal">
              Skills<span className="font-display font-black text-[var(--accent-primary)]">.</span>
            </span>
            <FourPointSpark size={18} className="text-[var(--text-primary)]/50 ml-1" />
          </h2>
        </div>

        {/* 4 Vibrant Animated Rounded Amber-Yellow Icon Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SKILLS_DATA.map((skill, idx) => {
            const Icon = SKILL_ICONS[idx % SKILL_ICONS.length];
            return (
              <motion.div
                key={skill.title}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: prefersReducedMotion ? 0 : idx * 0.09,
                  ease: EDITORIAL_EASE,
                }}
              >
                <motion.article
                  animate={prefersReducedMotion ? undefined : { y: [0, -5, 0] }}
                  transition={{
                    duration: 4.2,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: idx * 0.45,
                  }}
                  whileHover={prefersReducedMotion ? undefined : { y: -9, scale: 1.02 }}
                  className="group flex h-full flex-col justify-between rounded-[28px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 transition-all duration-300 hover:border-[var(--accent-primary)] hover:shadow-md"
                >
                  <div className="w-full">
                    {/* Earth-Tone Rounded Icon Tile with shimmer & living icon */}
                    <div
                      className={`relative flex h-28 sm:h-32 w-full items-center justify-center overflow-hidden rounded-[22px] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02] ${
                        SKILL_EARTH_TILES[idx % SKILL_EARTH_TILES.length]
                      }`}
                    >
                      {!prefersReducedMotion && (
                        <motion.span
                          aria-hidden="true"
                          animate={{ x: ['-140%', '280%'] }}
                          transition={{
                            duration: 2.3,
                            repeat: Infinity,
                            repeatDelay: 4.2 + idx * 0.7,
                            ease: 'easeInOut',
                          }}
                          className="pointer-events-none absolute inset-y-0 -left-12 w-16 skew-x-[-22deg] bg-white/20"
                        />
                      )}
                      <span className="absolute top-3 left-3.5 rounded-full bg-black/15 px-2.5 py-0.5 font-display text-[11px] font-extrabold text-[#FAF8F4]">
                        0{idx + 1}
                      </span>
                      <motion.div
                        animate={
                          prefersReducedMotion
                            ? undefined
                            : { y: [0, -4, 0], rotate: [0, -4, 3, 0] }
                        }
                        transition={{
                          duration: 3.6 + idx * 0.35,
                          repeat: Infinity,
                          ease: 'easeInOut',
                          delay: idx * 0.3,
                        }}
                      >
                        <Icon
                          size={46}
                          strokeWidth={2}
                          className="transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6"
                        />
                      </motion.div>
                    </div>

                    {/* Pill Title Bar directly beneath the Yellow Tile */}
                    <div className="-mt-4 mx-3 relative z-10 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2 text-center shadow-xs">
                      <h3 className="font-display text-[14px] sm:text-[15px] font-extrabold tracking-[0.01em] text-[var(--text-primary)]">
                        {skill.title}
                      </h3>
                    </div>

                    <p className="mt-4 px-1 text-center font-serif-body text-[14px] leading-[1.55] text-[var(--text-muted)]">
                      {skill.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 w-full border-t border-[var(--border-hairline)]/80 flex items-center justify-center gap-1.5 font-ui text-[10px] font-semibold uppercase tracking-[0.1em] text-[var(--text-primary)]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)]" />
                    <span>{skill.proof}</span>
                  </div>
                </motion.article>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Rounded Deep Forest Pine + Clay Marquee Strip (Paused on Hover) */}
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 mt-12 sm:mt-14">
        <div
          aria-label="Core analytics competencies"
          className="marquee-container relative w-full overflow-hidden rounded-full bg-[var(--dark-card-bg)] border border-[var(--border-hairline)] py-3.5"
        >
          <div className="marquee-track">
            {[0, 1, 2, 3].map((groupIdx) => (
              <div
                key={groupIdx}
                aria-hidden={groupIdx > 0}
                className="flex shrink-0 items-center"
              >
                {MARQUEE_PHRASES.map((phrase) => (
                  <span
                    key={`${groupIdx}-${phrase}`}
                    className="inline-flex items-center font-ui text-[11px] sm:text-[12px] font-bold uppercase tracking-[0.2em] text-[#ECF1EC]"
                  >
                    <span className="px-5 sm:px-7 transition-colors duration-200 hover:text-[var(--accent-clay)]">
                      {phrase}
                    </span>
                    <span aria-hidden="true" className="text-[12px] text-[var(--accent-clay)]">
                      •
                    </span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
