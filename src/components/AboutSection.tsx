import { motion, useReducedMotion } from 'framer-motion';
import { ABOUT_DATA } from '../data/portfolioData';
import { EDITORIAL_EASE, MaskedLine, ParallaxImage, SectionDividerBar } from './EditorialMotion';
import { DotGridCluster, FourPointSpark, StickerBadge, WavyUnderline } from './GraphicAccents';

export function AboutSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="relative z-10 overflow-hidden bg-[var(--bg-band)]/70 py-16 sm:py-22 lg:py-26"
    >
      {/* Giant outlined 04 watermark */}
      <div
        aria-hidden="true"
        className="watermark-num hidden md:block absolute -right-4 bottom-4 text-[170px] lg:text-[210px] opacity-55"
      >
        04
      </div>

      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 relative">
        <SectionDividerBar label="About" meta="04 / Profile & Story" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column (5/12): Portrait with Signature Horizontal Rounded Amber Backdrop (Reference Slide 2) */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto lg:mx-0 max-w-[460px]">
              {/* Subtle Dot Grid Cluster top-left */}
              <DotGridCluster className="absolute -left-6 -top-5 text-[var(--text-primary)]/20" />
              {/* Signature soft rounded botanical sage/sand backdrop smoothly gliding in */}
              <motion.div
                aria-hidden="true"
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.8, ease: EDITORIAL_EASE }}
                className="pointer-events-none absolute -left-4 -right-4 bottom-6 h-[50%] rounded-[30px] bg-[var(--accent-secondary-soft)] border border-[var(--accent-primary)]/25 dark:bg-[var(--accent-primary)]/20"
              />
              {/* Tilted floating sticker badge with gentle idle bob */}
              <motion.div
                animate={prefersReducedMotion ? undefined : { y: [0, -4, 0], rotate: [0, 2, -1, 0] }}
                transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute -right-3 -top-3 z-20"
              >
                <StickerBadge variant="dark" rotate="rotate-3">
                  <span className="text-[var(--accent-primary)]">★</span>
                  UIN JAKARTA
                </StickerBadge>
              </motion.div>
              <div className="relative z-10 px-2">
                <ParallaxImage
                  src={ABOUT_DATA.image}
                  alt={ABOUT_DATA.imageAlt}
                  aspectClass="aspect-[4/3]"
                  containerClass="rounded-[30px] border-2 border-[var(--bg-surface)] shadow-sm"
                  imgClass="object-[50%_62%]"
                />
              </div>
            </div>
            <p className="mt-4 text-center lg:text-left font-ui text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
              {ABOUT_DATA.imageCaption}
            </p>
          </div>

          {/* Right Column (7/12): Tilted "HELLO." Graphic Heading + Bio + Education Cards */}
          <div className="lg:col-span-7">
            {/* Playful Tilted "HELLO." Badge like Reference Slide 2 */}
            <div className="mb-3 inline-flex items-center gap-2 -rotate-2">
              <span className="font-display text-3xl font-black text-[var(--accent-primary)]">
                &ldquo;
              </span>
              <span className="font-display text-[36px] sm:text-[42px] font-black leading-none text-[var(--text-primary)]">
                HELLO<span className="text-[var(--accent-primary)]">.</span>
              </span>
              <FourPointSpark size={18} className="text-[var(--accent-primary)]" />
            </div>

            <h2 className="font-display text-[clamp(26px,3.6vw,42px)] font-black leading-[1.06] text-[var(--text-primary)]">
              <MaskedLine>TURNING RAW DATA</MaskedLine>
              <MaskedLine delay={0.08} className="flex flex-wrap items-baseline gap-2.5">
                <span>INTO</span>
                <span className="relative inline-block font-editorial italic font-normal text-[1.22em] normal-case tracking-normal text-[var(--text-primary)]">
                  Meaningful
                  <WavyUnderline className="absolute -bottom-1 left-0 w-full h-2.5 text-[var(--accent-primary)]" />
                </span>
              </MaskedLine>
              <MaskedLine delay={0.16}>INSIGHTS &amp; DECISIONS</MaskedLine>
            </h2>

            <motion.p
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
              className="mt-5 font-serif-body text-[clamp(17px,2vw,20px)] font-medium leading-[1.52] text-[var(--text-primary)]"
            >
              {ABOUT_DATA.leadParagraph}
            </motion.p>

            <motion.p
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, delay: 0.1, ease: EDITORIAL_EASE }}
              className="mt-4 font-serif-body text-[15.5px] sm:text-[16.5px] leading-[1.68] text-[var(--text-muted)]"
            >
              {ABOUT_DATA.bodyParagraph}
            </motion.p>

            {/* Clean Rounded Education & Focus Cards with staggered pop & hover lift */}
            <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { label: 'INSTITUTION', value: 'UIN Syarif Hidayatullah Jakarta' },
                { label: 'DISCIPLINE', value: 'Information Systems' },
                { label: 'FOCUS', value: 'Data Analytics & Management' },
              ].map((card, idx) => (
                <motion.div
                  key={card.label}
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16, scale: 0.96 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.55,
                    delay: prefersReducedMotion ? 0 : idx * 0.09,
                    ease: EDITORIAL_EASE,
                  }}
                  whileHover={prefersReducedMotion ? undefined : { y: -4, scale: 1.02 }}
                  className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 transition-colors hover:border-[var(--accent-primary)]"
                >
                  <div className="inline-flex items-center gap-1.5 font-ui text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--text-primary)]">
                    <span className="h-2 w-2 rounded-full bg-[var(--accent-primary)]" />
                    {card.label}
                  </div>
                  <div className="mt-1.5 font-serif-body text-[14.5px] font-medium text-[var(--text-primary)]">
                    {card.value}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Bold Deep Forest Pine + Warm Clay Pull-Quote Card */}
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, delay: 0.24, ease: EDITORIAL_EASE }}
              whileHover={prefersReducedMotion ? undefined : { scale: 1.01 }}
              className="mt-4 flex items-center gap-4 rounded-2xl bg-[var(--dark-card-bg)] px-5 py-4 text-[#ECF1EC]"
            >
              <motion.span
                animate={prefersReducedMotion ? undefined : { rotate: [0, -6, 4, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-clay)] font-display text-2xl font-black text-[#FAF8F4]"
              >
                &ldquo;
              </motion.span>
              <p className="font-editorial italic text-[20px] sm:text-[22px] leading-snug text-[#FAF8F4]">
                Exploring Data, Sharing Knowledge, Growing Together.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
