import { useEffect, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'framer-motion';
import { Moon, Sun, X, ArrowUpRight } from 'lucide-react';
import { CONTACT_DATA, HERO_DATA, NAV_ITEMS } from '../data/portfolioData';
import { EDITORIAL_EASE } from './EditorialMotion';

const QUICK_NAV = [
  { id: 'skills', label: 'Skills' },
  { id: 'tools', label: 'Tools' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Portfolio' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'contact', label: 'Contact' },
];

interface NavbarProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('cover');
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    let rafId = 0;

    const updateActiveSection = () => {
      const scrollY = window.scrollY;
      setScrolled(scrollY > 36);

      // If near the very bottom of the page, always highlight Contact
      const nearBottom =
        window.innerHeight + scrollY >= document.documentElement.scrollHeight - 80;
      if (nearBottom) {
        setActiveSection('contact');
        return;
      }

      // Trigger line ~220px below top of viewport (reliably handles very tall sections like #projects)
      const triggerY = 220;
      let current = 'cover';

      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY) {
          current = item.id;
        }
      }

      setActiveSection(current);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  const handleNavigate = (id: string) => {
    setMenuOpen(false);
    requestAnimationFrame(() => {
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      }
    });
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-colors duration-300 ${
          scrolled
            ? 'bg-[var(--bg-primary)]/92 backdrop-blur-md border-b border-[var(--border-hairline)]'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="mx-auto flex h-[68px] md:h-[76px] max-w-[1360px] items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Left: Brand Signature */}
          <a
            href="#cover"
            className="group inline-flex items-center gap-2.5 font-display text-[17px] sm:text-[18px] font-bold tracking-[0.02em] text-[var(--text-primary)]"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent-primary)] transition-transform duration-300 group-hover:scale-125" />
            <span>{HERO_DATA.brand}</span>
          </a>

          {/* Center (Scrolled Desktop Only): Interactive Quick-Jump Navigation Pill */}
          <nav
            aria-label="Quick navigation"
            className={`hidden lg:flex items-center gap-1 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-primary)]/90 px-2 py-1 transition-all duration-300 ${
              scrolled
                ? 'opacity-100 translate-y-0 pointer-events-auto'
                : 'opacity-0 -translate-y-2 pointer-events-none'
            }`}
          >
            {QUICK_NAV.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setActiveSection(item.id)}
                  className={`relative isolate rounded-full px-3 py-1.5 font-ui text-[10px] font-semibold uppercase tracking-[0.11em] transition-colors duration-200 ${
                    isActive
                      ? 'text-[var(--accent-primary-ink)]'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 z-0 rounded-full bg-[var(--accent-primary)]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Right: Animated Theme Toggle + Dark Pill MENU */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
              className="relative flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-primary)]/80 text-[var(--text-primary)] transition-colors duration-200 hover:bg-[var(--bg-surface)] cursor-pointer overflow-hidden"
            >
              <AnimatePresence mode="wait" initial={false}>
                {theme === 'light' ? (
                  <motion.span
                    key="moon"
                    initial={prefersReducedMotion ? { opacity: 0 } : { rotate: -180, opacity: 0, scale: 0.6 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={prefersReducedMotion ? { opacity: 0 } : { rotate: 180, opacity: 0, scale: 0.6 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                    className="flex items-center justify-center"
                  >
                    <Moon size={15} strokeWidth={1.8} />
                  </motion.span>
                ) : (
                  <motion.span
                    key="sun"
                    initial={prefersReducedMotion ? { opacity: 0 } : { rotate: -180, opacity: 0, scale: 0.6 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={prefersReducedMotion ? { opacity: 0 } : { rotate: 180, opacity: 0, scale: 0.6 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                    className="flex items-center justify-center"
                  >
                    <Sun size={15} strokeWidth={1.8} />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="editorial-menu-overlay"
              className="group inline-flex h-9 sm:h-10 items-center gap-3 rounded-full bg-[var(--btn-bg)] px-4 sm:px-5 text-[11px] font-ui font-medium uppercase tracking-[0.16em] text-[var(--btn-text)] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.03] active:scale-[0.98] cursor-pointer"
            >
              <span>MENU</span>
              <span className="flex flex-col gap-[3.5px]" aria-hidden="true">
                <span className="block h-[1.5px] w-3.5 bg-current transition-transform duration-300 group-hover:translate-x-0.5" />
                <span className="block h-[1.5px] w-3.5 bg-current transition-transform duration-300 group-hover:-translate-x-0.5" />
              </span>
            </button>
          </div>
        </div>

        {/* Crisp 2.5px Amber Reading Progress Bar */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX: prefersReducedMotion ? scrollYProgress : smoothProgress }}
          className="h-[2.5px] w-full origin-left bg-[var(--accent-primary)]"
        />
      </header>

      {/* Full-Screen Editorial Overlay Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="editorial-menu-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { clipPath: 'inset(0% 0% 100% 0%)', opacity: 0.95 }
            }
            animate={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { clipPath: 'inset(0% 0% 100% 0%)', opacity: 0.95 }
            }
            transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
            className="fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-[var(--bg-primary)] text-[var(--text-primary)]"
          >
            {/* Top Bar inside Overlay */}
            <div className="mx-auto flex h-[68px] md:h-[76px] w-full max-w-[1360px] shrink-0 items-center justify-between border-b border-[var(--border-hairline)] px-5 sm:px-8 lg:px-12">
              <div className="inline-flex items-center gap-2.5 font-display text-[17px] sm:text-[18px] font-bold tracking-[0.02em]">
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent-primary)]" />
                <span>{HERO_DATA.brand}</span>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={onToggleTheme}
                  aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
                  className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-[var(--border-hairline)] text-[var(--text-primary)] hover:bg-[var(--bg-surface)] cursor-pointer"
                >
                  {theme === 'light' ? <Moon size={15} /> : <Sun size={15} />}
                </button>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex h-9 sm:h-10 items-center gap-2.5 rounded-full bg-[var(--btn-bg)] px-4 sm:px-5 text-[11px] font-ui font-medium uppercase tracking-[0.16em] text-[var(--btn-text)] cursor-pointer"
                >
                  <span>CLOSE</span>
                  <X size={14} strokeWidth={2} />
                </button>
              </div>
            </div>

            {/* Editorial Index Links */}
            <nav className="mx-auto w-full max-w-[1360px] flex-1 px-5 py-8 sm:px-8 sm:py-12 lg:px-12">
              <div className="grid grid-cols-1 md:grid-cols-2 border-t border-[var(--border-hairline)]">
                {NAV_ITEMS.map((item, idx) => (
                  <motion.button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavigate(item.id)}
                    initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: prefersReducedMotion ? 0 : 0.08 + idx * 0.04,
                      duration: 0.45,
                      ease: EDITORIAL_EASE,
                    }}
                    className={`group flex items-baseline justify-between border-b border-[var(--border-hairline)] py-5 sm:py-6 text-left transition-colors duration-200 hover:bg-[var(--bg-surface)]/55 px-2 sm:px-4 cursor-pointer ${
                      idx % 2 === 0 ? 'md:border-r md:pr-8' : 'md:pl-8'
                    }`}
                  >
                    <div className="flex items-baseline gap-4 sm:gap-6">
                      <span className="font-ui text-[11px] tracking-[0.16em] text-[var(--accent-primary)] font-medium">
                        {item.index}
                      </span>
                      <div>
                        <span className="block font-display text-3xl sm:text-4xl lg:text-[44px] font-bold leading-none transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2">
                          {item.label}
                        </span>
                        <span className="mt-1.5 block font-serif-body text-sm text-[var(--text-muted)]">
                          {item.subtitle}
                        </span>
                      </div>
                    </div>
                    <ArrowUpRight
                      size={18}
                      strokeWidth={1.6}
                      className="text-[var(--text-muted)] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[var(--text-primary)]"
                    />
                  </motion.button>
                ))}
              </div>
            </nav>

            {/* Overlay Footer */}
            <div className="mx-auto flex w-full max-w-[1360px] shrink-0 flex-col gap-3 border-t border-[var(--border-hairline)] px-5 py-6 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
              <span className="font-ui uppercase tracking-[0.14em]">
                {CONTACT_DATA.fullName} • Data Analyst
              </span>
              <a
                href={`mailto:${CONTACT_DATA.email}`}
                className="font-ui tracking-[0.06em] text-[var(--text-primary)] hover:underline"
              >
                {CONTACT_DATA.email}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
