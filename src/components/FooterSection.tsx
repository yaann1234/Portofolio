import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUp, ArrowUpRight, Check, Copy, Mail, Send } from 'lucide-react';
import { CONTACT_DATA } from '../data/portfolioData';
import { EDITORIAL_EASE, MaskedLine, SectionDividerBar } from './EditorialMotion';
import { CurvedArrowDoodle, OrganicRibbonWave, StarburstSpark } from './GraphicAccents';

const QUICK_TOPICS = [
  'Data Project',
  'Internship / Role',
  'Workshop / Mentoring',
  'Just Saying Hi',
] as const;

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-[18px] w-[18px]" aria-hidden="true">
      <path d="M4.98 3.5a2.48 2.48 0 1 0 0 4.96 2.48 2.48 0 0 0 0-4.96ZM3 9h4v12H3V9Zm7 0h3.8v1.64h.05c.53-1 1.82-2.06 3.75-2.06 4.01 0 4.75 2.64 4.75 6.08V21h-4v-5.6c0-1.34-.02-3.06-1.86-3.06-1.87 0-2.15 1.46-2.15 2.96V21h-4V9Z" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-[18px] w-[18px]" aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.59 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.09.68-.22.68-.49 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.08 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.3.1-2.72 0 0 .84-.28 2.75 1.05A9.35 9.35 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.42.2 2.46.1 2.72.64.72 1.03 1.64 1.03 2.76 0 3.95-2.34 4.82-4.57 5.07.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.59.69.49A10.02 10.02 0 0 0 22 12.25C22 6.59 17.52 2 12 2Z" />
    </svg>
  );
}

export function FooterSection() {
  const [copied, setCopied] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState<(typeof QUICK_TOPICS)[number]>('Data Project');
  const [senderName, setSenderName] = useState('');
  const [quickMessage, setQuickMessage] = useState('');
  const prefersReducedMotion = useReducedMotion();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_DATA.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback gracefully if clipboard API is unavailable
    }
  };

  const handleQuickSend = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `[${selectedTopic}] Hello Hayyan${senderName.trim() ? ` from ${senderName.trim()}` : ''}`
    );
    const body = encodeURIComponent(
      quickMessage.trim() ||
        `Hi Hayyan,\n\nI saw your Data Analytics portfolio and would love to discuss a ${selectedTopic.toLowerCase()} opportunity.\n\nBest regards,\n${senderName.trim() || ''}`
    );
    window.location.href = `mailto:${CONTACT_DATA.email}?subject=${subject}&body=${body}`;
  };

  return (
    <footer
      id="contact"
      className="relative z-10 overflow-hidden bg-[var(--bg-band)]/75 pt-16 sm:pt-22 lg:pt-24 pb-10 sm:pb-12"
    >
      <OrganicRibbonWave className="hidden lg:block absolute -left-24 bottom-10 w-[340px] text-[var(--accent-primary)]/[0.06] -z-10" />
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 relative">
        <SectionDividerBar label="Let's Work Together" meta="08 / Contact" />

        {/* Top Split: Headline Left + Interactive Quick-Message Card Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-6 relative">
            <h2 className="font-display text-[clamp(38px,6.5vw,76px)] font-black leading-[0.96] text-[var(--text-primary)]">
              <MaskedLine className="flex flex-wrap items-center gap-3">
                <span>LET&apos;S CONNECT</span>
                <motion.span
                  animate={prefersReducedMotion ? undefined : { rotate: [-6, -1, -9, -6] }}
                  transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
                  className="inline-block rounded-2xl bg-[var(--accent-clay)] px-3.5 py-0.5 text-[0.72em] text-[#FAF8F4]"
                >
                  &amp;
                </motion.span>
                <StarburstSpark size={30} spin className="hidden sm:inline-block text-[var(--accent-primary)]" />
              </MaskedLine>
              <MaskedLine delay={0.1} className="mt-1">
                <span>LEARN </span>
                <span className="font-editorial italic font-normal text-[1.12em] normal-case tracking-normal">
                  Together<span className="font-display font-black text-[var(--accent-primary)]">.</span>
                </span>
              </MaskedLine>
            </h2>

            <div className="mt-4 inline-flex items-center gap-1.5">
              <span className="font-hand text-[22px] font-bold -rotate-2 text-[var(--text-muted)]">
                pick a topic &amp; say hello!
              </span>
              <CurvedArrowDoodle className="w-9 h-7 text-[var(--accent-primary)]" />
            </div>
          </div>

          {/* Interactive Quick-Connect Message Composer */}
          <motion.form
            onSubmit={handleQuickSend}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
            className="lg:col-span-6 rounded-[28px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6"
          >
            <div className="font-ui text-[10.5px] font-bold uppercase tracking-[0.14em] text-[var(--text-muted)] mb-3">
              QUICK MESSAGE COMPOSER
            </div>

            {/* Topic Pills */}
            <div className="flex flex-wrap gap-2 mb-4">
              {QUICK_TOPICS.map((topic) => {
                const isSelected = selectedTopic === topic;
                return (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => setSelectedTopic(topic)}
                    className={`rounded-full px-3.5 py-1.5 font-ui text-[11px] font-semibold transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? 'bg-[var(--accent-primary)] text-[var(--accent-primary-ink)]'
                        : 'border border-[var(--border-hairline)] bg-[var(--bg-primary)]/70 text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {topic}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
              <input
                type="text"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                placeholder="Your name (optional)"
                aria-label="Your name"
                className="sm:col-span-5 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-primary)]/70 px-4 py-2.5 font-ui text-[13px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/75"
              />
              <input
                type="text"
                value={quickMessage}
                onChange={(e) => setQuickMessage(e.target.value)}
                placeholder={`Write a quick note about ${selectedTopic.toLowerCase()}...`}
                aria-label="Quick message"
                className="sm:col-span-7 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-primary)]/70 px-4 py-2.5 font-ui text-[13px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/75"
              />
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <span className="font-ui text-[11px] text-[var(--text-muted)]">
                Opens your email app pre-filled to Hayyan
              </span>
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--btn-bg)] px-5 py-2.5 font-ui text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--btn-text)] transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98] cursor-pointer"
              >
                <span>SEND EMAIL</span>
                <Send size={13} />
              </button>
            </div>
          </motion.form>
        </div>

        {/* Vibrant Soft-Rounded Contact Cards */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, delay: 0.12, ease: EDITORIAL_EASE }}
          className="mt-8 sm:mt-10"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5">
            {/* Email: Full unclipped email display */}
            <motion.div
              whileHover={prefersReducedMotion ? undefined : { y: -4 }}
              transition={{ duration: 0.2 }}
              className="lg:col-span-6 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-5 py-5 sm:px-6 transition-colors hover:border-[var(--accent-primary)] hover:shadow-md"
            >
              <a href={`mailto:${CONTACT_DATA.email}`} className="group flex items-center gap-3.5 min-w-0">
                <motion.span
                  animate={prefersReducedMotion ? undefined : { scale: [1, 1.06, 1] }}
                  transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[var(--accent-clay)] text-[#FAF8F4]"
                >
                  <Mail size={19} strokeWidth={2.2} />
                </motion.span>
                <div className="min-w-0">
                  <span className="block font-ui text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--text-muted)]">
                    EMAIL
                  </span>
                  <span className="mt-0.5 block break-all sm:break-normal font-serif-body text-[14.5px] sm:text-[15.5px] font-semibold text-[var(--text-primary)] group-hover:underline">
                    {CONTACT_DATA.email}
                  </span>
                </div>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full border border-[var(--border-hairline)] px-3 text-[10px] font-ui font-semibold uppercase tracking-[0.1em] text-[var(--text-muted)] transition-colors hover:bg-[var(--accent-primary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary-ink)] cursor-pointer"
              >
                {copied ? <Check size={13} /> : <Copy size={13} />}
                <span>{copied ? 'COPIED' : 'COPY'}</span>
              </button>
            </motion.div>

            {/* LinkedIn */}
            <a
              href={CONTACT_DATA.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group lg:col-span-3 flex items-center justify-between rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-5 py-5 sm:px-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-primary)]"
            >
              <div className="flex items-center gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[var(--accent-primary)] text-[var(--accent-primary-ink)]">
                  <LinkedInIcon />
                </span>
                <div>
                  <span className="block font-ui text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--text-muted)]">
                    NETWORK
                  </span>
                  <span className="mt-0.5 block font-serif-body text-[16px] font-semibold text-[var(--text-primary)]">
                    LinkedIn
                  </span>
                </div>
              </div>
              <span className="relative flex h-5 w-5 items-center justify-center overflow-hidden text-[var(--text-primary)]">
                <ArrowUpRight
                  size={17}
                  strokeWidth={2}
                  className="transition-transform duration-300 group-hover:translate-x-5 group-hover:-translate-y-5"
                />
                <ArrowUpRight
                  size={17}
                  strokeWidth={2}
                  aria-hidden="true"
                  className="absolute -translate-x-5 translate-y-5 transition-transform duration-300 group-hover:translate-x-0 group-hover:translate-y-0"
                />
              </span>
            </a>

            {/* GitHub */}
            <a
              href={CONTACT_DATA.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group lg:col-span-3 flex items-center justify-between rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-5 py-5 sm:px-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-primary)]"
            >
              <div className="flex items-center gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[var(--accent-teal)] text-[#FAF8F4]">
                  <GitHubIcon />
                </span>
                <div>
                  <span className="block font-ui text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--text-muted)]">
                    CODE
                  </span>
                  <span className="mt-0.5 block font-serif-body text-[16px] font-semibold text-[var(--text-primary)]">
                    GitHub
                  </span>
                </div>
              </div>
              <span className="relative flex h-5 w-5 items-center justify-center overflow-hidden text-[var(--text-primary)]">
                <ArrowUpRight
                  size={17}
                  strokeWidth={2}
                  className="transition-transform duration-300 group-hover:translate-x-5 group-hover:-translate-y-5"
                />
                <ArrowUpRight
                  size={17}
                  strokeWidth={2}
                  aria-hidden="true"
                  className="absolute -translate-x-5 translate-y-5 transition-transform duration-300 group-hover:translate-x-0 group-hover:translate-y-0"
                />
              </span>
            </a>
          </div>
        </motion.div>

        {/* Minimalist Copyright Line */}
        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-t border-[var(--border-hairline)] pt-6 font-ui text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">
          <p>
            © {CONTACT_DATA.year} {CONTACT_DATA.fullName}. All rights reserved.
          </p>
          <a
            href="#cover"
            className="group inline-flex items-center gap-2 rounded-full bg-[var(--bg-surface)] border border-[var(--border-hairline)] px-4 py-1.5 text-[var(--text-primary)] self-start sm:self-auto transition-colors hover:border-[var(--accent-primary)]"
          >
            <span>BACK TO TOP</span>
            <ArrowUp
              size={13}
              className="transition-transform duration-300 group-hover:-translate-y-0.5"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}
