import { ReactNode, useRef } from 'react';
import { motion, useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ArrowUpRight, ChevronRight } from 'lucide-react';

export const EDITORIAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface MaskedLineProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  immediate?: boolean;
}

export function MaskedLine({
  children,
  delay = 0,
  className = '',
  immediate = false,
}: MaskedLineProps) {
  const wrapperRef = useRef<HTMLSpanElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const inView = useInView(wrapperRef, { once: true, amount: 0.05 });

  if (prefersReducedMotion) {
    return <span className={`block ${className}`}>{children}</span>;
  }

  const isVisible = immediate || inView;

  return (
    <span
      ref={wrapperRef}
      className="block overflow-y-clip overflow-x-visible pb-[0.08em] -mb-[0.08em]"
    >
      <motion.span
        className={`block will-change-transform ${className}`}
        initial={{ y: '105%', opacity: 0.01 }}
        animate={isVisible ? { y: '0%', opacity: 1 } : { y: '105%', opacity: 0.01 }}
        transition={{
          duration: 0.85,
          delay,
          ease: EDITORIAL_EASE,
        }}
      >
        {children}
      </motion.span>
    </span>
  );
}

interface ParallaxImageProps {
  src: string;
  alt: string;
  aspectClass?: string;
  containerClass?: string;
  imgClass?: string;
  fit?: 'cover' | 'contain';
}

export function ParallaxImage({
  src,
  alt,
  aspectClass = 'aspect-[16/10]',
  containerClass = '',
  imgClass = '',
  fit = 'cover',
}: ParallaxImageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const parallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion
      ? ['0%', '0%']
      : fit === 'contain'
        ? ['-2%', '2%']
        : ['-5%', '5%']
  );

  return (
    <motion.div
      ref={containerRef}
      initial={
        prefersReducedMotion
          ? { opacity: 1 }
          : { clipPath: 'inset(10% 0% 0% 0%)', opacity: 0.65 }
      }
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.95, ease: EDITORIAL_EASE }}
      className={`group relative overflow-hidden bg-[var(--bg-secondary)] ${aspectClass} ${containerClass}`}
    >
      <motion.div
        style={{ y: parallaxY }}
        className={`${
          fit === 'contain' ? 'h-full w-full' : 'h-[112%] w-full -mt-[6%]'
        } will-change-transform`}
      >
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className={`h-full w-full ${
            fit === 'contain' ? 'object-contain' : 'object-cover'
          } transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04] ${imgClass}`}
        />
      </motion.div>
    </motion.div>
  );
}

interface EditorialPillButtonProps {
  label: string;
  href?: string;
  onClick?: () => void;
  fullWidthMobile?: boolean;
  size?: 'md' | 'sm';
  className?: string;
  ariaLabel?: string;
}

export function EditorialPillButton({
  label,
  href,
  onClick,
  fullWidthMobile = false,
  size = 'md',
  className = '',
  ariaLabel,
}: EditorialPillButtonProps) {
  const paddingClass =
    size === 'sm' ? 'pl-4 pr-1.5 py-1.5 gap-3 text-[10px]' : 'pl-5 pr-1.5 py-1.5 gap-4 text-[11px]';
  const badgeSize = size === 'sm' ? 'h-6 w-6' : 'h-7 w-7';
  const iconSize = size === 'sm' ? 12 : 13;

  const baseClass = `group inline-flex items-center justify-between rounded-full bg-[var(--btn-bg)] text-[var(--btn-text)] font-ui font-medium uppercase tracking-[0.14em] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.02] active:scale-[0.98] cursor-pointer ${paddingClass} ${
    fullWidthMobile ? 'w-full sm:w-auto' : ''
  } ${className}`;

  const innerContent = (
    <>
      <span className="whitespace-nowrap">{label}</span>
      <span
        className={`relative flex items-center justify-center overflow-hidden rounded-full bg-[var(--btn-badge-bg)] text-[var(--btn-badge-icon)] transition-transform duration-300 group-hover:scale-105 ${badgeSize}`}
      >
        <ArrowRight
          size={iconSize}
          strokeWidth={2}
          className="transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-5"
        />
        <ArrowRight
          size={iconSize}
          strokeWidth={2}
          aria-hidden="true"
          className="absolute -translate-x-5 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0"
        />
      </span>
    </>
  );

  if (href) {
    return (
      <a href={href} onClick={onClick} aria-label={ariaLabel ?? label} className={baseClass}>
        {innerContent}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel ?? label}
      className={baseClass}
    >
      {innerContent}
    </button>
  );
}

interface AnimatedCredentialLinkProps {
  label: string;
  href: string;
  external?: boolean;
  className?: string;
}

export function AnimatedCredentialLink({
  label,
  href,
  external = false,
  className = '',
}: AnimatedCredentialLinkProps) {
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={`group inline-flex items-center gap-2 font-ui text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--text-primary)] transition-colors duration-200 hover:text-[var(--accent-primary)] ${className}`}
    >
      <span className="relative after:absolute after:left-0 after:-bottom-0.5 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:rounded-full after:bg-[var(--accent-primary)] after:transition-transform after:duration-300 group-hover:after:scale-x-100">
        {label}
      </span>
      <span className="relative flex h-4 w-4 items-center justify-center overflow-hidden">
        <ArrowUpRight
          size={14}
          strokeWidth={2}
          className="transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-4 group-hover:-translate-y-4"
        />
        <ArrowUpRight
          size={14}
          strokeWidth={2}
          aria-hidden="true"
          className="absolute -translate-x-4 translate-y-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0 group-hover:translate-y-0"
        />
      </span>
    </a>
  );
}

export function SectionDividerBar({
  label,
  meta,
}: {
  label: string;
  meta?: string;
}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="mb-8 sm:mb-10 flex items-center gap-3.5">
      <motion.span
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: -10 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
        className="font-ui text-[12px] sm:text-[13px] font-bold tracking-[0.02em] text-[var(--text-primary)] shrink-0"
      >
        {label}
      </motion.span>
      <motion.div
        initial={prefersReducedMotion ? { scaleX: 1 } : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.8, delay: 0.1, ease: EDITORIAL_EASE }}
        className="h-[1.5px] flex-1 max-w-[260px] origin-left bg-[var(--text-primary)]/25 rounded-full"
      />
      <motion.span
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.6, rotate: -45 }}
        whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.5, delay: 0.35, ease: EDITORIAL_EASE }}
        className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[var(--text-primary)]/40 text-[var(--text-primary)]"
      >
        <ChevronRight size={13} strokeWidth={2.2} />
      </motion.span>
      {meta && (
        <span className="ml-auto hidden sm:inline-block font-ui text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--text-muted)]">
          {meta}
        </span>
      )}
    </div>
  );
}
