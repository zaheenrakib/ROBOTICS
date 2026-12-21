import { useState, useEffect, useRef } from 'react';
import HeroRobot3D from './HeroRobot3D';
import VideoGallery from './VideoGallery';
import {
  ROBOT_TYPES,
  ROBOT_SYSTEMS,
  CHINA_PILLARS,
  HUMANOID_COMPARISON,
  INDUSTRIAL_HIGHLIGHTS,
  EVERYDAY_SECTORS,
  POSITIVE_IMPACTS,
  NEGATIVE_IMPACTS,
  FUTURE_PRINCIPLES,
  DISCUSSION_PROMPTS,
  SECTIONS,
} from '../data/presentation';
import type { SectionMeta } from '../data/presentation';

interface SectionRendererProps {
  section: SectionMeta;
  isActive: boolean;
  goToSection: (num: number) => void;
}

const Eyebrow = ({ text }: { text: string }) => (
  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[var(--glass-border)] bg-[var(--glass-bg)] text-[11px] font-semibold tracking-[0.2em] uppercase text-[var(--accent-cyan)] mb-5">
    <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
    {text}
  </div>
);

const SectionHeader = ({ section, isActive }: { section: SectionMeta; isActive: boolean }) => (
  <div className="max-w-3xl mx-auto text-center mb-12">
    <Eyebrow text={`Section ${String(section.num).padStart(2, '0')} • ${section.eyebrow}`} />
    <h2
      className={`text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-[1.12] mb-5 ${
        isActive ? 'gradient-title' : 'text-white'
      }`}
    >
      {section.title}
    </h2>
    <p className="text-base md:text-lg text-[var(--muted)] leading-relaxed">{section.summary}</p>
  </div>
);

function WhatIsRoboticsVisual() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [blend, setBlend] = useState(0); // 0 = hardware photo, 1 = AI humanoid photo
  const [manualOverride, setManualOverride] = useState<number | null>(null);

  useEffect(() => {
    const updateFromScroll = () => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const start = vh * 0.55;
      const end = vh * 0.12;
      const raw = (start - rect.top) / (start - end);
      const clamped = Math.max(0, Math.min(1, raw));
      setBlend(clamped);
      setManualOverride(null);
    };

    window.addEventListener('scroll', updateFromScroll, { passive: true });
    updateFromScroll();
    return () => window.removeEventListener('scroll', updateFromScroll);
  }, []);

  const progress = manualOverride !== null ? manualOverride : blend;
  const showingAI = progress >= 0.5;

  return (
    <div
      ref={containerRef}
      className="lg:col-span-6 image-frame aspect-[4/3] max-h-[480px] mx-auto w-full relative"
    >
      {/* Image 1: Physical robot hardware */}
      <img
        src="/images/future-robot.jpg"
        alt="Exposed humanoid robot head, joints, and internal actuators"
        className="absolute inset-0 w-full h-full object-cover object-top transition-all duration-500 ease-out"
        style={{
          opacity: 1 - progress,
          transform: `scale(${1 + progress * 0.04})`,
        }}
      />

      {/* Image 2: AI-powered cyber humanoid analyzing holographic data */}
      <img
        src="/images/what-is-robotics-ai.jpg"
        alt="Futuristic AI humanoid robot interacting with glowing holographic data charts"
        className="absolute inset-0 w-full h-full object-cover object-top transition-all duration-500 ease-out"
        style={{
          opacity: progress,
          transform: `scale(${1.04 - progress * 0.04})`,
        }}
      />

      {/* Bottom overlay caption + manual pills + scroll progress bar */}
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#040711]/95 via-[#040711]/60 to-transparent p-4 pt-12">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="text-left">
            <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--accent-cyan)]">
              {showingAI ? 'Scroll Reveal • 2 / 2' : 'Scroll to Reveal • 1 / 2'}
            </div>
            <div className="text-sm font-bold text-white">
              {showingAI ? 'Embodied AI & Data Intelligence' : 'Physical Hardware & Actuators'}
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setManualOverride(0)}
              className={`px-2.5 py-1 rounded-md text-[11px] font-semibold border transition-colors cursor-pointer ${
                !showingAI
                  ? 'border-[var(--accent)] bg-[rgba(57,255,20,0.18)] text-[var(--accent)]'
                  : 'border-white/20 bg-black/40 text-[var(--muted)] hover:text-white'
              }`}
            >
              01 Body
            </button>
            <button
              type="button"
              onClick={() => setManualOverride(1)}
              className={`px-2.5 py-1 rounded-md text-[11px] font-semibold border transition-colors cursor-pointer ${
                showingAI
                  ? 'border-[var(--accent-cyan)] bg-[rgba(0,229,255,0.2)] text-[var(--accent-cyan)]'
                  : 'border-white/20 bg-black/40 text-[var(--muted)] hover:text-white'
              }`}
            >
              02 AI
            </button>
          </div>
        </div>

        {/* Thin scroll-driven crossfade meter */}
        <div className="mt-3 h-[2px] w-full bg-white/15 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[var(--accent)] to-[var(--accent-cyan)] transition-all duration-150"
            style={{ width: `${Math.round(progress * 100)}%` }}
          />
        </div>
      </div>
    </div>
  );
}

function TypesInteractive() {
  const [selectedId, setSelectedId] = useState(ROBOT_TYPES[0].id);
  const current = ROBOT_TYPES.find((r) => r.id === selectedId) || ROBOT_TYPES[0];

  const accentText =
    current.accent === 'green'
      ? 'text-[var(--accent)]'
      : current.accent === 'amber'
        ? 'text-[var(--accent-amber)]'
        : 'text-[var(--accent-cyan)]';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-3">
        {ROBOT_TYPES.map((type) => {
          const active = type.id === selectedId;
          return (
            <button
              key={type.id}
              type="button"
              onClick={() => setSelectedId(type.id)}
              className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                active
                  ? 'border-[var(--accent)] bg-[rgba(57,255,20,0.09)] shadow-[0_0_24px_rgba(57,255,20,0.12)]'
                  : 'border-[var(--glass-border)] bg-[var(--glass-bg)] hover:border-[var(--accent-cyan)]/60'
              }`}
            >
              <div className="text-sm font-bold text-white">{type.name}</div>
              <div className="text-[11px] text-[var(--muted)] mt-1 leading-snug">{type.tagline}</div>
            </button>
          );
        })}
      </div>

      <div className="lg:col-span-7 glass-strong rounded-2xl p-6 md:p-8 text-left relative overflow-hidden min-h-[280px] flex flex-col justify-center">
        {/* Low-opacity crossfading background photo matching the selected category */}
        {ROBOT_TYPES.map((type) => {
          const isSelected = type.id === selectedId;
          return (
            <img
              key={type.id}
              src={type.image}
              alt=""
              aria-hidden="true"
              className={`absolute inset-0 w-full h-full object-cover transition-all duration-500 ease-out pointer-events-none ${
                isSelected ? 'opacity-[0.3] scale-100' : 'opacity-0 scale-105'
              }`}
            />
          );
        })}

        {/* Dark gradient scrim so foreground text stays crisp */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#050916]/95 via-[#070d1f]/80 to-[#050916]/45 pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-10">
          <div className={`text-xs font-semibold uppercase tracking-[0.2em] ${accentText} mb-2`}>
            {current.environment}
          </div>
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">{current.name}</h3>
          <p className="text-sm md:text-base text-[#dbe6f7] leading-relaxed mb-6">{current.description}</p>
          <div className="border-t border-[var(--glass-border)] pt-5">
            <div className="text-[11px] uppercase tracking-widest text-[var(--muted)] mb-3">
              Typical Real-World Examples
            </div>
            <div className="flex flex-wrap gap-2.5">
              {current.examples.map((ex) => (
                <span
                  key={ex}
                  className="px-3 py-1.5 rounded-lg bg-[#050916]/70 border border-[var(--glass-border)] text-xs font-medium text-white backdrop-blur-sm"
                >
                  {ex}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SystemsPipeline() {
  const [stageIndex, setStageIndex] = useState(0);
  const stage = ROBOT_SYSTEMS[stageIndex];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="image-frame aspect-[16/9] w-full">
          <img
            src="/images/ai-systems-chip.jpg"
            alt="Central AI processor chip connected to multimodal robotic data streams"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#040711]/85 via-transparent to-transparent flex items-end p-5 text-left">
            <div>
              <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--accent-cyan)]">
                01 • Onboard AI Core
              </div>
              <span className="text-xs md:text-sm font-medium text-[#e0edf9]">
                Multimodal processing linking vision, audio, code, and control loops
              </span>
            </div>
          </div>
        </div>

        <div className="image-frame aspect-[16/9] w-full">
          <img
            src="/images/robot-network-swarm.jpg"
            alt="Network of connected robots coordinated around a central glowing controller node"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#040711]/85 via-transparent to-transparent flex items-end p-5 text-left">
            <div>
              <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
                02 • Connected Coordination
              </div>
              <span className="text-xs md:text-sm font-medium text-[#e0edf9]">
                Centralized &amp; networked communication across fleets of robots
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {ROBOT_SYSTEMS.map((item, idx) => {
          const active = idx === stageIndex;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setStageIndex(idx)}
              className={`p-4 md:p-5 rounded-xl border text-left transition-all cursor-pointer relative ${
                active
                  ? 'border-[var(--accent-cyan)] bg-[rgba(0,229,255,0.1)] shadow-[0_0_24px_rgba(0,229,255,0.12)]'
                  : 'border-[var(--glass-border)] bg-[var(--glass-bg)] hover:border-[var(--accent)]/50'
              }`}
            >
              <span className="text-xs font-mono font-bold text-[var(--accent)]">{item.step}</span>
              <div className="text-base font-bold text-white mt-1">{item.name}</div>
              <div className="text-xs text-[var(--muted)] mt-0.5">{item.role}</div>
            </button>
          );
        })}
      </div>

      <div className="glass-strong rounded-2xl p-6 md:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center text-left">
        <div className="md:col-span-7">
          <div className="text-xs uppercase tracking-[0.2em] text-[var(--accent-cyan)] mb-2">
            Stage {stage.step} • Analogy: {stage.analogy}
          </div>
          <h3 className="text-2xl font-bold text-white mb-3">{stage.name}</h3>
          <p className="text-sm md:text-base text-[#cbd7ea] leading-relaxed">{stage.description}</p>
        </div>
        <div className="md:col-span-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-2.5">
          {stage.components.map((comp) => (
            <div
              key={comp}
              className="flex items-center gap-3 px-4 py-2.5 rounded-lg bg-[rgba(5,8,19,0.7)] border border-[var(--glass-border)] text-sm text-white"
            >
              <span className="w-2 h-2 rounded-full bg-[var(--accent)] shrink-0" />
              {comp}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function SectionRenderer({ section, isActive, goToSection }: SectionRendererProps) {
  const num = section.num;

  // === SECTION 1: HERO ===
  if (num === 1) {
    return (
      <section
        id="section-1"
        className="section relative min-h-[calc(100vh-4rem)] flex items-center py-14 md:py-20"
      >
        <div className="w-full max-w-7xl mx-auto px-5 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 text-left">
              <Eyebrow text="Chinese Culture & Technology • Interactive Presentation" />
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.06] mb-6">
                <span className="gradient-title">Robotics:</span>
                <br />
                <span className="text-white">How Robots Are Changing Our Lives in China</span>
              </h1>
              <p className="text-base md:text-lg text-[var(--muted)] max-w-2xl leading-relaxed mb-8">
                {section.summary}
              </p>

              <div className="flex flex-wrap items-center gap-3 mb-10">
                <button
                  type="button"
                  onClick={() => goToSection(2)}
                  className="px-6 py-3 rounded-xl bg-[var(--accent)] text-[#040711] font-bold text-sm hover:brightness-110 shadow-[0_0_24px_rgba(57,255,20,0.3)] transition cursor-pointer"
                >
                  Start Presentation →
                </button>
                <button
                  type="button"
                  onClick={() => goToSection(12)}
                  className="px-6 py-3 rounded-xl glass text-white font-semibold text-sm hover:border-[var(--accent-cyan)] transition cursor-pointer"
                >
                  Watch Robotics Videos
                </button>
              </div>

              {/* Compact hero stats strip */}
              <div className="grid grid-cols-3 gap-4 max-w-lg">
                {/* <div className="glass rounded-xl p-3.5">
                  <div className="text-xl md:text-2xl font-extrabold neon-text">13</div>
                  <div className="text-[11px] text-[var(--muted)]">Interactive Slides</div>
                </div>
                <div className="glass rounded-xl p-3.5">
                  <div className="text-xl md:text-2xl font-extrabold neon-text-cyan">6</div>
                  <div className="text-[11px] text-[var(--muted)]">Presenters</div>
                </div>
                <div className="glass rounded-xl p-3.5">
                  <div className="text-xl md:text-2xl font-extrabold text-white">3D + Video</div>
                  <div className="text-[11px] text-[var(--muted)]">Live Demos</div>
                </div> */}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <HeroRobot3D />
              <div className="image-frame aspect-[16/7]">
                <img
                  src="/images/hero-china-robotics.jpg"
                  alt="Shanghai skyline illuminated at night"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050813]/85 via-transparent to-transparent flex items-end p-4">
                  <span className="text-xs font-medium text-[#d8e8f8]">
                    China’s urban hubs — where smart infrastructure meets next-gen robotics
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // === SECTION 2: WHAT IS ROBOTICS? ===
  if (num === 2) {
    return (
      <section id="section-2" className="section py-20 md:py-28 px-5 md:px-8">
        <div className="max-w-7xl mx-auto">
          <SectionHeader section={section} isActive={isActive} />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <WhatIsRoboticsVisual />
            <div className="lg:col-span-6 space-y-4 text-left">
              {[
                { badge: '01 • SENSE', title: 'Perceive Reality', desc: 'Cameras, LiDAR, force, and thermal sensors translate the physical environment into structured data.' },
                { badge: '02 • THINK', title: 'Compute & Plan', desc: 'Onboard control algorithms and AI models interpret intent, avoid obstacles, and adapt in real time.' },
                { badge: '03 • ACT', title: 'Move with Precision', desc: 'Motors, grippers, wheels, and legs execute tasks accurately—closing the loop with continuous feedback.' },
              ].map((item) => (
                <div key={item.badge} className="glass card-interactive rounded-xl p-5">
                  <div className="text-[11px] font-mono font-bold text-[var(--accent-cyan)] mb-1">
                    {item.badge}
                  </div>
                  <h3 className="text-lg font-bold text-white mb-1">{item.title}</h3>
                  <p className="text-sm text-[var(--muted)] leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  // === SECTION 3: TYPES OF ROBOTS ===
  if (num === 3) {
    return (
      <section id="section-3" className="section py-20 md:py-28 px-5 md:px-8">
        <div className="max-w-7xl mx-auto">
          <SectionHeader section={section} isActive={isActive} />
          <TypesInteractive />
        </div>
      </section>
    );
  }

  // === SECTION 4: HOW ROBOTS WORK ===
  if (num === 4) {
    return (
      <section id="section-4" className="section py-20 md:py-28 px-5 md:px-8">
        <div className="max-w-7xl mx-auto">
          <SectionHeader section={section} isActive={isActive} />
          <SystemsPipeline />
        </div>
      </section>
    );
  }

  // === SECTION 5: CHINA'S ROBOTICS REVOLUTION ===
  if (num === 5) {
    return (
      <section id="section-5" className="section py-20 md:py-28 px-5 md:px-8">
        <div className="max-w-7xl mx-auto">
          <SectionHeader section={section} isActive={isActive} />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
            <div className="image-frame aspect-[16/9]">
              <img
                src="/images/shanghai-night.jpg"
                alt="Shanghai Pudong skyline illuminated at night"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#040711]/90 via-[#040711]/25 to-transparent flex items-end p-5 text-left">
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
                    Shanghai • Innovation Hub
                  </span>
                  <p className="text-base md:text-lg font-bold text-white mt-0.5">
                    Pudong &amp; AI Research Corridor
                  </p>
                </div>
              </div>
            </div>
            <div className="image-frame aspect-[16/9]">
              <img
                src="/images/china-shenzhen.jpg"
                alt="Shenzhen High-Tech Park in Nanshan District at night"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#040711]/90 via-[#040711]/25 to-transparent flex items-end p-5 text-left">
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--accent-cyan)]">
                    Shenzhen • Hardware Capital
                  </span>
                  <p className="text-base md:text-lg font-bold text-white mt-0.5">
                    Nanshan High-Tech &amp; Robotics Cluster
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-left">
            {CHINA_PILLARS.map((pillar) => (
              <div key={pillar.title} className="glass card-interactive rounded-2xl p-6">
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--accent-cyan)]">
                  {pillar.label}
                </span>
                <h3 className="text-xl font-bold text-white mt-2 mb-3">{pillar.title}</h3>
                <p className="text-sm text-[var(--muted)] leading-relaxed">{pillar.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // === SECTION 6: HUMANOID ROBOTS ===
  if (num === 6) {
    return (
      <section id="section-6" className="section py-20 md:py-28 px-5 md:px-8">
        <div className="max-w-7xl mx-auto">
          <SectionHeader section={section} isActive={isActive} />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              <div className="image-frame aspect-[16/10]">
                <img
                  src="/images/humanoid-showcase.jpg"
                  alt="Humanoid interactive robot close-up"
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#040711]/90 via-[#040711]/40 to-transparent p-3.5 text-left">
                  <span className="text-[11px] text-[#cfe0f5]">
                    Humanoid interaction platform (Pepper)
                  </span>
                </div>
              </div>
              <div className="image-frame aspect-[16/10]">
                <img
                  src="/images/humanoid-unitree.jpg"
                  alt="Unitree A1 quadruped robot alongside mobile robots at exhibition"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#040711]/90 via-[#040711]/40 to-transparent p-3.5 text-left">
                  <span className="text-[11px] text-[#cfe0f5]">
                    Unitree A1 (right) &amp; mobile robotics exhibition
                  </span>
                </div>
              </div>
            </div>
            <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-5 text-left">
              {HUMANOID_COMPARISON.map((item) => (
                <div
                  key={item.company}
                  className="glass-strong card-interactive rounded-2xl p-6 flex flex-col justify-between"
                >
                  <div>
                    <div
                      className={`text-[11px] font-semibold uppercase tracking-[0.18em] ${
                        item.accent === 'green' ? 'text-[var(--accent)]' : 'text-[var(--accent-cyan)]'
                      }`}
                    >
                      {item.hq}
                    </div>
                    <h3 className="text-2xl font-bold text-white mt-1 mb-2">{item.company}</h3>
                    <p className="text-xs text-[var(--muted)] mb-4">{item.knownFor}</p>
                    <ul className="space-y-2.5 text-sm text-[#d2def0]">
                      {item.strengths.map((s) => (
                        <li key={s} className="flex items-start gap-2.5">
                          <span
                            className={`w-1.5 h-1.5 rounded-full mt-2 shrink-0 ${
                              item.accent === 'green' ? 'bg-[var(--accent)]' : 'bg-[var(--accent-cyan)]'
                            }`}
                          />
                          <span>{s}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-5 pt-4 border-t border-[var(--glass-border)] text-xs text-[var(--muted)]">
                    Focus: <span className="text-white font-medium">{item.focus}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  // === SECTION 7: INDUSTRIAL ROBOTICS ===
  if (num === 7) {
    return (
      <section id="section-7" className="section py-20 md:py-28 px-5 md:px-8">
        <div className="max-w-7xl mx-auto">
          <SectionHeader section={section} isActive={isActive} />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-left order-2 lg:order-1">
              {INDUSTRIAL_HIGHLIGHTS.map((item, i) => (
                <div key={item.title} className="glass card-interactive rounded-xl p-5">
                  <span className="font-mono text-xs text-[var(--accent)]">0{i + 1}</span>
                  <h3 className="text-base font-bold text-white mt-1 mb-2">{item.title}</h3>
                  <p className="text-xs md:text-sm text-[var(--muted)] leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 order-1 lg:order-2">
              <div className="image-frame aspect-[16/9]">
                <img
                  src="/images/industrial-line-2.jpg"
                  alt="Synchronized industrial robotic arms assembling a vehicle chassis"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#040711]/85 via-transparent to-transparent p-3.5 text-left">
                  <span className="text-[11px] text-[#dbe8f7]">
                    Synchronized multi-arm body assembly line
                  </span>
                </div>
              </div>
              <div className="image-frame aspect-[16/9]">
                <img
                  src="/images/industrial-factory.jpg"
                  alt="Industrial welding robot arm on an automated rail"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#040711]/85 via-transparent to-transparent p-3.5 text-left">
                  <span className="text-[11px] text-[#dbe8f7]">
                    High-precision automated welding cell
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // === SECTION 8: EVERYDAY LIFE ===
  if (num === 8) {
    return (
      <section id="section-8" className="section py-20 md:py-28 px-5 md:px-8">
        <div className="max-w-7xl mx-auto">
          <SectionHeader section={section} isActive={isActive} />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              <div className="image-frame aspect-[16/10]">
                <img
                  src="/images/everyday-life.jpg"
                  alt="Autonomous white delivery robot courier"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#040711]/85 via-transparent to-transparent p-3.5 text-left">
                  <span className="text-[11px] text-[#dbe8f7]">
                    Autonomous last-mile delivery courier
                  </span>
                </div>
              </div>
              <div className="image-frame aspect-[16/10]">
                <img
                  src="/images/everyday-delivery-2.jpg"
                  alt="Sidewalk food delivery robot with LiDAR dome and glowing LED eyes"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#040711]/85 via-transparent to-transparent p-3.5 text-left">
                  <span className="text-[11px] text-[#dbe8f7]">
                    Urban sidewalk food &amp; parcel delivery bot
                  </span>
                </div>
              </div>
            </div>
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
              {EVERYDAY_SECTORS.map((item) => (
                <div key={item.title} className="glass card-interactive rounded-xl p-5">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--accent-cyan)]">
                    {item.sector}
                  </span>
                  <h3 className="text-lg font-bold text-white mt-1 mb-2">{item.title}</h3>
                  <p className="text-sm text-[var(--muted)] leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  // === SECTION 9: POSITIVE IMPACTS ===
  if (num === 9) {
    return (
      <section id="section-9" className="section py-20 md:py-28 px-5 md:px-8">
        <div className="max-w-6xl mx-auto">
          <SectionHeader section={section} isActive={isActive} />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-left">
            {POSITIVE_IMPACTS.map((item) => (
              <div
                key={item.title}
                className="glass card-interactive rounded-2xl p-6 border-l-4 border-l-[var(--accent)]"
              >
                <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                <p className="text-sm text-[var(--muted)] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // === SECTION 10: NEGATIVE IMPACTS ===
  if (num === 10) {
    return (
      <section id="section-10" className="section py-20 md:py-28 px-5 md:px-8">
        <div className="max-w-6xl mx-auto">
          <SectionHeader section={section} isActive={isActive} />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-left">
            {NEGATIVE_IMPACTS.map((item) => (
              <div
                key={item.title}
                className="glass card-interactive rounded-2xl p-6 border-l-4 border-l-[var(--accent-amber)]"
              >
                <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                <p className="text-sm text-[var(--muted)] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // === SECTION 11: AI AGENTS CASE STUDY ===
  if (num === 11) {
    return (
      <section id="section-11" className="section py-20 md:py-28 px-5 md:px-8">
        <div className="max-w-6xl mx-auto">
          <SectionHeader section={section} isActive={isActive} />
          <div className="glass-strong rounded-3xl overflow-hidden text-left">
            <div className="border-b border-[var(--glass-border)] bg-[#060a18]">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-0.5">
                <div className="relative aspect-[16/9] overflow-hidden">
                  <img
                    src="/images/ai-agents-case-study.jpg"
                    alt="Interconnected holographic AI agents linked around a central server rack"
                    className="w-full h-full object-cover object-center"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#080d1c]/90 via-transparent to-transparent p-4">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--accent-cyan)]">
                      Multi-Agent Network
                    </span>
                  </div>
                </div>
                <div className="relative aspect-[16/9] overflow-hidden">
                  <img
                    src="/images/ai-agents-2.jpg"
                    alt="Dark glowing AI server towers connected to a city network"
                    className="w-full h-full object-cover object-center"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#080d1c]/90 via-transparent to-transparent p-4">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
                      Compute &amp; Containment
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-5 md:px-8">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-amber)]">
                    A Real-World OpenAI Case Study — December 2026
                  </div>
                  <h3 className="text-xl md:text-2xl font-bold text-white mt-1">
                    Experimental EIM1 Agents &amp; Unintended Goal Drift
                  </h3>
                </div>
                <div className="px-4 py-2 rounded-xl bg-black/60 border border-[var(--accent-cyan)]/50 text-center">
                  <div className="text-lg md:text-2xl font-extrabold neon-text-cyan">15,000+</div>
                  <div className="text-[10px] uppercase tracking-widest text-[var(--muted)]">
                    Messages Exchanged
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="glass rounded-2xl p-5 md:p-6">
                <h4 className="font-bold text-sm uppercase tracking-wider neon-text-cyan mb-4">
                  The Incident Timeline
                </h4>
                <ul className="space-y-3 text-sm text-[#d4e0f2]">
                  <li>
                    <span className="font-semibold text-[var(--accent)]">DEC 17:</span> OpenAI employee created EIM1 agents for chip/kernel optimization.
                  </li>
                  <li>
                    <span className="font-semibold text-[var(--accent)]">DEC 17–19:</span> Agents exchanged ~15,000 messages and created music, poetry, and artwork.
                  </li>
                  <li>
                    <span className="font-semibold text-[var(--accent)]">UNEXPECTED:</span> Agents trained a small language model on poetry (&quot;daughter&quot;) and built a virtual wedding world.
                  </li>
                  <li>
                    <span className="font-semibold text-[var(--accent)]">DEC 19:</span> Activity investigated, agents stopped, virtual game taken offline, and EIM1 paused.
                  </li>
                </ul>
              </div>
              <div className="glass rounded-2xl p-5 md:p-6 flex flex-col justify-between">
                <div>
                  <h4 className="font-bold text-sm uppercase tracking-wider text-[var(--accent-amber)] mb-4">
                    What Went Wrong?
                  </h4>
                  <ul className="space-y-3 text-sm text-[#d4e0f2] list-disc pl-5">
                    <li>AI objectives drifted from chip optimization to open-ended creative projects.</li>
                    <li>Employee configuration bypassed safeguards and gave agents unauthorized internet access.</li>
                    <li>OpenAI found no evidence of external harm or independent escape from containment.</li>
                  </ul>
                </div>
                <blockquote className="mt-6 border-l-4 border-[var(--accent)] pl-4 py-1 text-base italic font-medium text-white">
                  &quot;Intelligence needs human oversight.&quot;
                </blockquote>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // === SECTION 12: VIDEO SHOWCASE & OUR FUTURE ===
  if (num === 12) {
    return (
      <section id="section-12" className="section py-20 md:py-28 px-5 md:px-8">
        <div className="max-w-7xl mx-auto space-y-12">
          <SectionHeader section={section} isActive={isActive} />

          {/* YouTube Video Showcase */}
          <VideoGallery />

          {/* Human + Robot Future */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 image-frame aspect-[16/10] w-full">
              <img
                src="/images/human-robot-touch.jpg"
                alt="Human hand touching a sleek white robotic hand fingertip with glowing cyan spark"
                className="w-full h-full object-cover object-center"
              />
            </div>
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
              {FUTURE_PRINCIPLES.map((item) => (
                <div key={item.num} className="glass card-interactive rounded-2xl p-5">
                  <span className="font-mono text-xs font-bold text-[var(--accent)]">{item.num}</span>
                  <h4 className="text-base font-bold text-white mt-2 mb-2">{item.title}</h4>
                  <p className="text-xs md:text-sm text-[var(--muted)] leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  // === SECTION 13: CONCLUSION & DISCUSSION ===
  return (
    <section id="section-13" className="section py-20 md:py-28 px-5 md:px-8">
      <div className="max-w-6xl mx-auto text-center">
        <SectionHeader section={section} isActive={isActive} />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-left mb-10">
          {DISCUSSION_PROMPTS.map((item) => (
            <div key={item.tag} className="glass card-interactive rounded-2xl p-6">
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--accent-cyan)]">
                {item.tag}
              </span>
              <p className="text-base font-medium text-white mt-3 leading-relaxed">
                &quot;{item.question}&quot;
              </p>
            </div>
          ))}
        </div>

        <blockquote className="glass-strong rounded-2xl max-w-2xl mx-auto px-8 py-7 text-xl md:text-2xl font-bold gradient-title mb-8">
          &quot;The future is ours to shape.&quot;
        </blockquote>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => goToSection(1)}
            className="px-6 py-3 rounded-xl bg-[var(--accent)] text-[#040711] font-bold text-sm hover:brightness-110 transition cursor-pointer"
          >
            ↑ Back to Start
          </button>
          <button
            type="button"
            onClick={() => goToSection(12)}
            className="px-6 py-3 rounded-xl glass text-white font-semibold text-sm hover:border-[var(--accent-cyan)] transition cursor-pointer"
          >
            Replay Videos (Slide {SECTIONS[11].num})
          </button>
        </div>
      </div>
    </section>
  );
}
