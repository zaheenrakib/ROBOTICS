import { useState, useEffect, useRef } from 'react';
import { SECTIONS } from '../data/presentation';

interface NavigationBarProps {
  currentSection: number;
  goToSection: (sectionNum: number) => void;
  isMenuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
  showNotes: boolean;
  setShowNotes: (show: boolean) => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
}

export default function NavigationBar({
  currentSection,
  goToSection,
  isMenuOpen,
  setMenuOpen,
  showNotes,
  setShowNotes,
  isFullscreen,
  onToggleFullscreen,
}: NavigationBarProps) {
  const [hidden, setHidden] = useState(false);
  const lastScrollY = useRef(0);
  const progressPercent = (currentSection / SECTIONS.length) * 100;

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      const delta = y - lastScrollY.current;

      if (y < 80) {
        setHidden(false);
      } else if (delta > 6) {
        setHidden(true);
      } else if (delta < -6) {
        setHidden(false);
      }

      lastScrollY.current = y;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isVisible = !hidden || isMenuOpen;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-[rgba(4,7,17,0.82)] border-b border-[var(--glass-border)] transition-transform duration-300 ease-out ${
        isVisible ? 'translate-y-0' : '-translate-y-full'
      }`}
    >
      {/* Top laser progress line */}
      <div className="h-[2px] w-full bg-white/5">
        <div
          className="h-full bg-gradient-to-r from-[var(--accent-cyan)] to-[var(--accent)] transition-all duration-300"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between gap-3">
        {/* Brand */}
        <button
          type="button"
          onClick={() => goToSection(1)}
          className="flex items-center gap-3 shrink-0 cursor-pointer group"
        >
          <div className="w-9 h-9 rounded-lg bg-[rgba(10,16,38,0.9)] border border-[var(--glass-border)] group-hover:border-[var(--accent)] transition-colors flex items-center justify-center">
            <svg className="w-5 h-5 text-[var(--accent)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <rect x="4" y="8" width="16" height="12" rx="3" />
              <path d="M12 4v4" />
              <circle cx="9" cy="14" r="1.5" fill="currentColor" />
              <circle cx="15" cy="14" r="1.5" fill="currentColor" />
            </svg>
          </div>
          <div className="text-left">
            <div className="text-sm md:text-base font-bold leading-none neon-text whitespace-nowrap">
              Robotics China
            </div>
            <div className="text-[10px] text-[var(--muted)] tracking-wider uppercase mt-0.5 hidden sm:block">
              Slide {currentSection} of {SECTIONS.length}
            </div>
          </div>
        </button>

        {/* Compact desktop section strip */}
        <nav aria-label="Slide numbers" className="hidden xl:flex items-center gap-1">
          {SECTIONS.map((sec) => {
            const active = sec.num === currentSection;
            return (
              <button
                key={sec.num}
                type="button"
                title={`${sec.num}. ${sec.title}`}
                onClick={() => goToSection(sec.num)}
                className={`w-7 h-7 rounded-md text-[11px] font-semibold transition-all cursor-pointer ${
                  active
                    ? 'bg-[var(--accent)] text-[#050813] shadow-[0_0_12px_rgba(57,255,20,0.45)]'
                    : 'text-[var(--muted)] hover:text-white hover:bg-white/10'
                }`}
              >
                {sec.num}
              </button>
            );
          })}
        </nav>

        {/* Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            title="Toggle Speaker Notes (N)"
            onClick={() => setShowNotes(!showNotes)}
            className={`px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer hidden sm:inline-flex items-center gap-1.5 ${
              showNotes
                ? 'border-[var(--accent-cyan)] bg-[rgba(0,229,255,0.12)] text-[var(--accent-cyan)]'
                : 'border-[var(--glass-border)] bg-[var(--glass-bg)] text-[var(--muted)] hover:text-white'
            }`}
          >
            Notes
          </button>

          <button
            type="button"
            title="Toggle Fullscreen (F)"
            onClick={onToggleFullscreen}
            className="px-2.5 py-1.5 rounded-lg border border-[var(--glass-border)] bg-[var(--glass-bg)] text-xs text-[var(--muted)] hover:text-white hover:border-[var(--accent-cyan)] transition-colors cursor-pointer hidden md:inline-flex items-center"
            aria-label="Toggle fullscreen"
          >
            {isFullscreen ? 'Exit' : 'Full'}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen(!isMenuOpen)}
            className="px-3.5 py-1.5 rounded-lg border border-[var(--glass-border)] bg-[var(--glass-bg)] text-xs font-semibold text-[var(--accent)] hover:border-[var(--accent)] transition-colors cursor-pointer"
          >
            {isMenuOpen ? 'Close' : 'Sections'}
          </button>
        </div>
      </div>
    </header>
  );
}
