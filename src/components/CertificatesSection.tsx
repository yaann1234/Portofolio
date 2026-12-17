import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Award, Maximize2, X } from 'lucide-react';
import { CERTIFICATES_DATA, type CertificateEntry } from '../data/portfolioData';
import {
  AnimatedCredentialLink,
  EDITORIAL_EASE,
  EditorialPillButton,
  MaskedLine,
  SectionDividerBar,
} from './EditorialMotion';
import { WavyUnderline } from './GraphicAccents';

function CertificatePhotoFrame({
  cert,
  onOpen,
}: {
  cert: CertificateEntry;
  onOpen: () => void;
}) {
  const [imgError, setImgError] = useState(false);

  return (
    <div
      onClick={imgError ? undefined : onOpen}
      role={imgError ? undefined : 'button'}
      tabIndex={imgError ? undefined : 0}
      onKeyDown={
        imgError
          ? undefined
          : (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onOpen();
              }
            }
      }
      aria-label={imgError ? undefined : `Enlarge ${cert.title}`}
      className={`group relative overflow-hidden rounded-xl sm:rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]/70 aspect-[16/11] flex items-center justify-center ${
        imgError ? '' : 'cursor-pointer'
      }`}
    >
      {!imgError ? (
        <>
          <img
            src={cert.image}
            alt={cert.imageAlt}
            onError={() => setImgError(true)}
            className="h-full w-full object-contain p-3 sm:p-5 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.025]"
          />
          <motion.div
            animate={{ scale: [1, 1.06, 1] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute right-3.5 bottom-3.5 inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-primary)] px-3.5 py-1.5 font-ui text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--accent-primary-ink)] opacity-90 transition-opacity duration-200 group-hover:opacity-100"
          >
            <Maximize2 size={11} strokeWidth={2.2} />
            <span>ZOOM</span>
          </motion.div>
        </>
      ) : (
        <div className="flex flex-col items-center justify-center px-6 text-center">
          <Award size={28} strokeWidth={1.4} className="text-[var(--text-muted)]" />
          <p className="mt-3 font-display text-lg font-bold tracking-wide text-[var(--text-primary)]">
            CERTIFICATE IMAGE PLACEHOLDER
          </p>
          <p className="mt-1.5 max-w-[340px] font-serif-body text-sm text-[var(--text-muted)]">
            Place your certificate image at{' '}
            <code className="font-ui text-xs text-[var(--text-primary)]">
              public/images/certificate-1.jpg
            </code>{' '}
            to display it here.
          </p>
        </div>
      )}
    </div>
  );
}

export function CertificatesSection() {
  const [activeCert, setActiveCert] = useState<CertificateEntry | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveCert(null);
    };
    if (activeCert) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeCert]);

  return (
    <section
      id="certificates"
      className="relative z-10 overflow-hidden py-16 sm:py-22 lg:py-26"
    >
      {/* Giant outlined 07 watermark */}
      <div
        aria-hidden="true"
        className="watermark-num hidden md:block absolute -left-4 bottom-4 text-[170px] lg:text-[210px] opacity-55"
      >
        07
      </div>

      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 relative">
        <SectionDividerBar label="Certificates" meta="07 / Verified Credentials" />

        {/* Header */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between mb-10 sm:mb-12">
          <h2 className="font-display text-[clamp(32px,4.5vw,48px)] font-black leading-none text-[var(--text-primary)]">
            <MaskedLine className="flex flex-wrap items-baseline gap-3">
              <span>VERIFIED</span>
              <span className="relative inline-block font-editorial italic font-normal text-[1.18em] normal-case tracking-normal">
                Certificates<span className="font-display font-black text-[var(--accent-primary)]">.</span>
                <WavyUnderline className="absolute -bottom-1.5 left-0 w-full h-2.5 text-[var(--accent-primary)]" />
              </span>
            </MaskedLine>
          </h2>
          <p className="font-serif-body text-[15px] text-[var(--text-muted)] sm:text-right">
            Verified credentials &amp; continuous learning
          </p>
        </div>

        {/* Featured Editorial Certificate Showcase (Photo + Details) */}
        <div className="space-y-10">
          {CERTIFICATES_DATA.map((cert, idx) => (
            <motion.article
              key={cert.id}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.7,
                delay: prefersReducedMotion ? 0 : idx * 0.08,
                ease: EDITORIAL_EASE,
              }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center rounded-[30px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-8 lg:p-10"
            >
              {/* Left (7/12): Certificate Photo */}
              <div className="lg:col-span-7">
                <CertificatePhotoFrame cert={cert} onOpen={() => setActiveCert(cert)} />
              </div>

              {/* Right (5/12): Certificate Details & Actions */}
              <div className="lg:col-span-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-3 font-ui text-[11px] font-medium uppercase tracking-[0.18em]">
                    <span className="text-[var(--accent-secondary)]">CREDENTIAL {cert.index}</span>
                    <span className="text-[var(--text-muted)]">{cert.year}</span>
                  </div>

                  <h3 className="mt-5 font-display text-[clamp(26px,3.2vw,36px)] font-bold leading-[1.04] text-[var(--text-primary)]">
                    {cert.title}
                  </h3>

                  <p className="mt-2.5 font-editorial italic text-[22px] text-[var(--text-muted)]">
                    {cert.issuer}
                  </p>

                  {cert.description && (
                    <p className="mt-5 font-serif-body text-[16px] leading-[1.6] text-[var(--text-muted)]">
                      {cert.description}
                    </p>
                  )}

                  {cert.credentialId && (
                    <div className="mt-6 border-y border-[var(--border-hairline)] py-3.5 flex items-center justify-between font-ui text-[10.5px] uppercase tracking-[0.14em]">
                      <span className="text-[var(--text-muted)]">CREDENTIAL ID</span>
                      <span className="text-[var(--text-primary)] font-medium">
                        {cert.credentialId}
                      </span>
                    </div>
                  )}
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <EditorialPillButton
                    label="VIEW FULL CERTIFICATE"
                    size="sm"
                    onClick={() => setActiveCert(cert)}
                  />
                  {cert.url && (
                    <AnimatedCredentialLink
                      label="VERIFY CREDENTIAL"
                      href={cert.url}
                      external
                    />
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Lightbox Modal to View Certificate Photo Full Size */}
      <AnimatePresence>
        {activeCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setActiveCert(null)}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/75 p-4 sm:p-8 backdrop-blur-[2px]"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={activeCert.title}
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[1040px] max-h-[92vh] overflow-y-auto rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-primary)] p-4 sm:p-6 text-[var(--text-primary)]"
            >
              <div className="flex items-center justify-between gap-4 border-b border-[var(--border-hairline)] pb-3.5 mb-4">
                <div>
                  <span className="font-ui text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                    {activeCert.issuer} • {activeCert.year}
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl font-bold leading-tight">
                    {activeCert.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveCert(null)}
                  aria-label="Close certificate preview"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border-hairline)] text-[var(--text-primary)] hover:bg-[var(--bg-surface)] cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="flex items-center justify-center rounded-2xl bg-[var(--bg-surface)]/60 p-2 sm:p-4">
                <img
                  src={activeCert.image}
                  alt={activeCert.imageAlt}
                  className="max-h-[72vh] w-auto max-w-full object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
