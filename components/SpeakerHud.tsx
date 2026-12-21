import { useState, useEffect } from 'react';
import { SPEAKERS, SECTIONS } from '../data/presentation';

interface SpeakerHudProps {
  currentSection: number;
  visible: boolean;
  onClose: () => void;
}

export default function SpeakerHud({ currentSection, visible, onClose }: SpeakerHudProps) {
  const sectionMeta = SECTIONS[currentSection - 1] || SECTIONS[0];
  const [speakerIndex, setSpeakerIndex] = useState(sectionMeta.speakerIndex);
  const [running, setRunning] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(SPEAKERS[sectionMeta.speakerIndex].minutes * 60);

  // Sync suggested speaker when slide changes
  useEffect(() => {
    const nextIdx = sectionMeta.speakerIndex;
    setSpeakerIndex(nextIdx);
    if (!running) {
      setSecondsLeft(SPEAKERS[nextIdx].minutes * 60);
    }
  }, [sectionMeta.speakerIndex, running]);

  // Countdown tick
  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [running]);

  if (!visible) return null;

  const speaker = SPEAKERS[speakerIndex];
  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;
  const formatted = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

  return (
    <aside className="fixed bottom-5 left-5 z-40 glass-strong rounded-2xl p-4 w-[calc(100vw-2.5rem)] max-w-sm text-left">
      <div className="flex items-start justify-between gap-2 mb-2">
        <div>
          <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--accent-cyan)]">
            Speaker {speakerIndex + 1}/{SPEAKERS.length} • Slides {speaker.sections}
          </div>
          <h3 className="text-sm font-bold text-white mt-0.5">{speaker.name}</h3>
          <p className="text-[11px] text-[var(--muted)]">{speaker.expertise}</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="text-xs text-[var(--muted)] hover:text-white px-2 py-0.5 rounded cursor-pointer"
          aria-label="Hide speaker notes"
        >
          ✕
        </button>
      </div>

      {/* Talking point */}
      <p className="text-xs leading-relaxed text-[#d7e2f2] border-l-2 border-[var(--accent)] pl-3 my-3">
        {sectionMeta.speakerNotes}
      </p>

      {/* Timer & speaker controls */}
      <div className="flex items-center justify-between gap-2 pt-2.5 border-t border-[var(--glass-border)]">
        <div className="flex items-center gap-2">
          <span
            className={`font-mono text-sm font-bold ${
              secondsLeft <= 30 && running ? 'text-[var(--accent-amber)]' : 'neon-text'
            }`}
          >
            {formatted}
          </span>
          <button
            type="button"
            onClick={() => setRunning((r) => !r)}
            className="px-2 py-1 rounded border border-[var(--glass-border)] text-[11px] text-white hover:border-[var(--accent)] cursor-pointer"
          >
            {running ? 'Pause' : 'Start'}
          </button>
          <button
            type="button"
            onClick={() => {
              setRunning(false);
              setSecondsLeft(speaker.minutes * 60);
            }}
            className="px-2 py-1 rounded border border-[var(--glass-border)] text-[11px] text-[var(--muted)] hover:text-white cursor-pointer"
          >
            Reset
          </button>
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => {
              const prev = speakerIndex === 0 ? SPEAKERS.length - 1 : speakerIndex - 1;
              setSpeakerIndex(prev);
              setRunning(false);
              setSecondsLeft(SPEAKERS[prev].minutes * 60);
            }}
            className="w-6 h-6 rounded border border-[var(--glass-border)] text-xs text-[var(--muted)] hover:text-white cursor-pointer"
            title="Previous speaker"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={() => {
              const next = (speakerIndex + 1) % SPEAKERS.length;
              setSpeakerIndex(next);
              setRunning(false);
              setSecondsLeft(SPEAKERS[next].minutes * 60);
            }}
            className="w-6 h-6 rounded border border-[var(--glass-border)] text-xs text-[var(--muted)] hover:text-white cursor-pointer"
            title="Next speaker"
          >
            ›
          </button>
        </div>
      </div>
    </aside>
  );
}
