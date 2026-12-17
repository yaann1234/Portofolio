import type { ToolKey } from '../data/portfolioData';

interface ToolIconProps {
  id: ToolKey;
  className?: string;
}

export function ToolIcon({ id, className = 'h-7 w-7' }: ToolIconProps) {
  switch (id) {
    case 'python':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M15.8 4.5C11.2 4.5 11.5 6.5 11.5 6.5V9.8H16.2V10.8H9.2C9.2 10.8 5.5 10.4 5.5 15.8C5.5 21.2 8.7 21 8.7 21H10.7V18.3C10.7 18.3 10.6 15.1 13.8 15.1H18.4C18.4 15.1 21 15.1 21 12.6V7.5C21 7.5 21.4 4.5 15.8 4.5Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <circle cx="13.5" cy="7.5" r="1" fill="currentColor" />
          <path
            d="M16.2 27.5C20.8 27.5 20.5 25.5 20.5 25.5V22.2H15.8V21.2H22.8C22.8 21.2 26.5 21.6 26.5 16.2C26.5 10.8 23.3 11 23.3 11H21.3V13.7C21.3 13.7 21.4 16.9 18.2 16.9H13.6C13.6 16.9 11 16.9 11 19.4V24.5C11 24.5 10.6 27.5 16.2 27.5Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <circle cx="18.5" cy="24.5" r="1" fill="currentColor" />
        </svg>
      );
    case 'excel':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <rect x="6" y="5" width="20" height="22" rx="2" stroke="currentColor" strokeWidth="1.5" />
          <line x1="15" y1="5" x2="15" y2="27" stroke="currentColor" strokeWidth="1.3" opacity="0.45" />
          <line x1="15" y1="12" x2="26" y2="12" stroke="currentColor" strokeWidth="1.3" opacity="0.45" />
          <line x1="15" y1="19" x2="26" y2="19" stroke="currentColor" strokeWidth="1.3" opacity="0.45" />
          <path d="M8.7 12.2L12.7 19.8M12.7 12.2L8.7 19.8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case 'sheets':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M8 5H19L24 10V27H8V5Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M19 5V10H24" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <rect x="11.5" y="14" width="9" height="9" stroke="currentColor" strokeWidth="1.4" />
          <line x1="11.5" y1="18.5" x2="20.5" y2="18.5" stroke="currentColor" strokeWidth="1.3" />
          <line x1="16" y1="14" x2="16" y2="23" stroke="currentColor" strokeWidth="1.3" />
        </svg>
      );
    case 'powerbi':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <rect x="6" y="18" width="4.5" height="9" rx="1" stroke="currentColor" strokeWidth="1.5" />
          <rect x="13.75" y="12" width="4.5" height="15" rx="1" stroke="currentColor" strokeWidth="1.5" />
          <rect x="21.5" y="6" width="4.5" height="21" rx="1" fill="currentColor" />
        </svg>
      );
    case 'looker':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <circle cx="17.5" cy="18.5" r="7" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="17.5" cy="18.5" r="2.3" fill="currentColor" />
          <circle cx="11.5" cy="10.5" r="3.5" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="20.5" cy="7.5" r="2" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case 'tableau':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          {/* Central cross */}
          <path d="M16 11V21M11 16H21" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          {/* Cardinal crosses */}
          <path d="M16 4V8M14 6H18" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M16 24V28M14 26H18" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M4 16H8M6 14V18" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M24 16H28M26 14V18" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          {/* Corner marks */}
          <path d="M9.5 8V11M8 9.5H11" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" opacity="0.65" />
          <path d="M22.5 8V11M21 9.5H24" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" opacity="0.65" />
          <path d="M9.5 21V24M8 22.5H11" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" opacity="0.65" />
          <path d="M22.5 21V24M21 22.5H24" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" opacity="0.65" />
        </svg>
      );
  }
}
