import { useState, useEffect, useCallback } from 'react';
import Head from 'next/head';
import NavigationBar from '../components/NavigationBar';
import SpeakerHud from '../components/SpeakerHud';
import SectionRenderer from '../components/SectionCards';
import { SECTIONS } from '../data/presentation';

const TOTAL_SECTIONS = SECTIONS.length;

export default function Presentation() {
  const [currentSection, setCurrentSection] = useState(1);
  const [isMenuOpen, setMenuOpen] = useState(false);
  const [showNotes, setShowNotes] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const goToSection = useCallback((sectionNum: number) => {
    const clamped = Math.max(1, Math.min(TOTAL_SECTIONS, sectionNum));
    setCurrentSection(clamped);
    const element = document.getElementById(`section-${clamped}`);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 64,
        behavior: 'smooth',
      });
    }
  }, []);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }, []);

  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore shortcuts while typing in an input (e.g. YouTube URL box)
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

      switch (e.key) {
        case 'ArrowDown':
        case 'ArrowRight':
        case 'PageDown':
          e.preventDefault();
          goToSection(currentSection < TOTAL_SECTIONS ? currentSection + 1 : 1);
          break;
        case 'ArrowUp':
        case 'ArrowLeft':
        case 'PageUp':
          e.preventDefault();
          goToSection(currentSection > 1 ? currentSection - 1 : TOTAL_SECTIONS);
          break;
        case 'Home':
          e.preventDefault();
          goToSection(1);
          break;
        case 'End':
          e.preventDefault();
          goToSection(TOTAL_SECTIONS);
          break;
        case 'n':
        case 'N':
          setShowNotes((prev) => !prev);
          break;
        case 'f':
        case 'F':
          toggleFullscreen();
          break;
        case 'Escape':
          setMenuOpen(false);
          break;
        default:
          return;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSection, goToSection, toggleFullscreen]);

  // Scroll sync + smooth section reveals
  useEffect(() => {
    const sectionEls = Array.from(document.querySelectorAll<HTMLElement>('.section'));
    const handleScroll = () => {
      const marker = window.scrollY + window.innerHeight * 0.35;
      let closest = 1;
      sectionEls.forEach((el, idx) => {
        if (marker >= el.offsetTop) {
          closest = idx + 1;
        }
      });
      setCurrentSection(closest);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      { threshold: 0.12 }
    );

    sectionEls.forEach((el) => {
      el.classList.add('reveal');
      observer.observe(el);
    });
    // Ensure hero is immediately visible on mount
    if (sectionEls[0]) sectionEls[0].classList.add('is-visible');

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  const radius = 20;
  const circumference = 2 * Math.PI * radius;

  return (
    <>
      <Head>
        <title>Robotics China — Interactive Presentation</title>
        <meta
          name="description"
          content="Interactive university presentation on how robots are transforming life, manufacturing, and AI safety in China."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div className="min-h-screen text-[var(--fg)] relative overflow-x-hidden">
        {/* Subtle cyber-grid backdrop */}
        <div className="fixed inset-0 cyber-grid pointer-events-none z-0" aria-hidden="true" />

        {/* Sticky top navigation */}
        <NavigationBar
          currentSection={currentSection}
          goToSection={goToSection}
          isMenuOpen={isMenuOpen}
          setMenuOpen={setMenuOpen}
          showNotes={showNotes}
          setShowNotes={setShowNotes}
          isFullscreen={isFullscreen}
          onToggleFullscreen={toggleFullscreen}
        />

        {/* Sections drawer overlay */}
        {isMenuOpen && (
          <div className="fixed inset-0 z-40 pt-20 pb-10 px-5 bg-[rgba(4,7,17,0.96)] backdrop-blur-xl overflow-y-auto">
            <div className="max-w-3xl mx-auto">
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent-cyan)]">
                  All {TOTAL_SECTIONS} Slides — Jump to Section
                </h2>
                <span className="text-xs text-[var(--muted)]">
                  Shortcuts: ← / → • N notes • F fullscreen
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {SECTIONS.map((sec) => {
                  const active = sec.num === currentSection;
                  return (
                    <button
                      key={sec.num}
                      type="button"
                      onClick={() => {
                        goToSection(sec.num);
                        setMenuOpen(false);
                      }}
                      className={`text-left px-4 py-3 rounded-xl border transition-all cursor-pointer ${
                        active
                          ? 'border-[var(--accent)] bg-[rgba(57,255,20,0.08)] text-white'
                          : 'border-[var(--glass-border)] bg-[var(--glass-bg)] text-[#cfdbee] hover:border-[var(--accent-cyan)]'
                      }`}
                    >
                      <div className="text-[10px] font-mono uppercase tracking-wider text-[var(--accent-cyan)]">
                        Slide {String(sec.num).padStart(2, '0')} • {sec.eyebrow}
                      </div>
                      <div className="text-sm font-semibold mt-0.5">{sec.title}</div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Main slides */}
        <main className="relative z-10 pt-16">
          {SECTIONS.map((sec) => (
            <SectionRenderer
              key={sec.num}
              section={sec}
              isActive={sec.num === currentSection}
              goToSection={goToSection}
            />
          ))}
        </main>

        {/* Speaker notes HUD (toggleable, default closed so view stays clean) */}
        <SpeakerHud
          currentSection={currentSection}
          visible={showNotes}
          onClose={() => setShowNotes(false)}
        />

        {/* Floating slide stepper + compact progress ring (bottom-right) */}
        <div className="fixed bottom-5 right-5 z-40 glass-strong rounded-full px-2.5 py-2 flex items-center gap-2">
          <button
            type="button"
            onClick={() => goToSection(currentSection - 1)}
            disabled={currentSection <= 1}
            className="w-8 h-8 rounded-full border border-[var(--glass-border)] text-sm text-white hover:border-[var(--accent-cyan)] disabled:opacity-30 cursor-pointer"
            title="Previous slide (←)"
            aria-label="Previous slide"
          >
            ‹
          </button>

          <div className="relative w-11 h-11 flex items-center justify-center">
            <svg className="w-11 h-11 -rotate-90" viewBox="0 0 48 48">
              <circle
                cx="24"
                cy="24"
                r={radius}
                stroke="rgba(57,255,20,0.18)"
                strokeWidth="3.5"
                fill="none"
              />
              <circle
                cx="24"
                cy="24"
                r={radius}
                stroke="var(--accent)"
                strokeWidth="3.5"
                strokeLinecap="round"
                fill="none"
                strokeDasharray={circumference}
                strokeDashoffset={circumference * ((TOTAL_SECTIONS - currentSection) / TOTAL_SECTIONS)}
              />
            </svg>
            <span className="absolute text-[10px] font-bold text-white">
              {currentSection}/{TOTAL_SECTIONS}
            </span>
          </div>

          <button
            type="button"
            onClick={() => goToSection(currentSection + 1)}
            disabled={currentSection >= TOTAL_SECTIONS}
            className="w-8 h-8 rounded-full border border-[var(--glass-border)] text-sm text-white hover:border-[var(--accent)] disabled:opacity-30 cursor-pointer"
            title="Next slide (→)"
            aria-label="Next slide"
          >
            ›
          </button>
        </div>

        {/* Clean footer */}
        <footer className="relative z-10 border-t border-[var(--glass-border)] bg-[rgba(4,7,17,0.9)] py-10">
          <div className="max-w-7xl mx-auto px-5 md:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--muted)]">
            <p>Robotics: How Robots Are Changing Our Lives in China • University Presentation</p>
            <p>
              Press <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-white">N</kbd> for notes •{' '}
              <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-white">F</kbd> for fullscreen •{' '}
              <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-white">←</kbd>{' '}
              <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-white">→</kbd> to navigate
            </p>
          </div>
        </footer>
      </div>
    </>
  );
}
