import { useState } from 'react'

export default function FeaturesPage() {
  const [activeTab, setActiveTab] = useState<'all' | 'sign' | 'speech'>('all')

  const supportingFeatures = [
    {
      title: 'Real-time confidence scoring',
      description: 'Shows live accuracy percentages for every recognized gesture and spoken phrase as you communicate.',
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      ),
    },
    {
      title: 'On-device processing',
      description: 'Operates fully offline without requiring a constant cloud connection, keeping your conversations completely private.',
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="4" y="4" width="16" height="16" rx="2" />
          <rect x="9" y="9" width="6" height="6" />
          <path d="M15 2v2M9 2v2M15 20v2M9 20v2M2 15h2M2 9h2M20 15h2M20 9h2" />
        </svg>
      ),
    },
    {
      title: 'Adjustable caption display',
      description: 'Customize font size, high-contrast color palettes, background opacity, and positioning for optimal readability.',
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="4 7 4 4 20 4 20 7" />
          <line x1="9" y1="20" x2="15" y2="20" />
          <line x1="12" y1="4" x2="12" y2="20" />
        </svg>
      ),
    },
    {
      title: 'Conversation history',
      description: 'Automatically save, review, and export past translated exchanges for study, workplace notes, and personal reference.',
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 14 14" />
          <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
          <path d="M3 3v5h5" />
        </svg>
      ),
    },
    {
      title: 'Multi-speaker awareness',
      description: 'Smart directional microphone beamforming distinguishes and labels separate voices in a busy room.',
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      ),
    },
    {
      title: 'Lightweight and portable',
      description: 'Engineered for energy-efficient, all-day wearable AR hardware without overheating or bulky accessories.',
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z" />
          <line x1="16" y1="8" x2="2" y2="22" />
          <line x1="17.5" y1="15" x2="9" y2="15" />
        </svg>
      ),
    },
  ]

  return (
    <div className="py-8 sm:py-12 px-4 max-w-7xl mx-auto space-y-24 sm:space-y-32">
      {/* ═══════════════ 1. FEATURES HERO ═══════════════ */}
      <section className="text-center max-w-4xl mx-auto pt-6 sm:pt-10">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#FAECE7] text-[#993C1D] border border-[#fbcabb] text-xs font-bold uppercase tracking-wider mb-5 shadow-2xs">
          What We Do
        </span>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight mb-6">
          Everything <span className="text-[var(--accent)]">VoxSpecs</span> does
        </h1>
        <p className="text-lg sm:text-xl text-slate-600 leading-relaxed max-w-3xl mx-auto">
          Translating Indian Sign Language into clear voice, and spoken words into instant live captions — designed for fluid, two-way communication without barriers.
        </p>
      </section>

      {/* ═══════════════ 2. TWO-MODE SHOWCASE ═══════════════ */}
      <section className="space-y-20 sm:space-y-28" aria-label="Core Dual-Mode Translation">
        {/* ── Mode 1: Sign to Speech (Visual / Signer Mode) ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Text Content (Left) */}
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-[var(--accent-soft-bg)] border border-[var(--accent-soft-border)] text-[var(--accent)] text-xs font-bold uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-[var(--accent)]" />
              Mode 01 · Signer Mode
            </span>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Sign to speech
            </h2>

            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              VoxSpecs captures Indian Sign Language (ISL) hand gestures in real time using edge computer vision. It tracks 21 skeletal landmarks across each hand to recognize precise motions, configurations, and spatial orientations.
            </p>

            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              Gestures are instantly processed through an on-device classification model and converted into natural, synthesized vocal audio alongside high-visibility on-screen text.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <div className="px-3.5 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-700 shadow-2xs">
                ⚡ 21 Hand Landmarks
              </div>
              <div className="px-3.5 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-700 shadow-2xs">
                🎯 98%+ Classification Accuracy
              </div>
              <div className="px-3.5 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-700 shadow-2xs">
                🔊 Audio Speech Synthesis
              </div>
            </div>
          </div>

          {/* Visual Showcase (Right) */}
          <div className="lg:col-span-6">
            <div className="bg-white/80 backdrop-blur-md rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-md relative overflow-hidden group">
              {/* Top Bar Status */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-6">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-xs font-bold text-slate-800 uppercase tracking-wide">Vision Feed · Active</span>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold">
                  98.4% Confidence
                </span>
              </div>

              {/* Hand Detection Simulation Canvas */}
              <div className="relative w-full h-64 sm:h-72 rounded-2xl bg-gradient-to-b from-slate-900 to-slate-950 p-6 flex flex-col justify-between overflow-hidden shadow-inner">
                {/* Grid Overlay */}
                <div className="absolute inset-0 bg-[radial-gradient(#ffffff15_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

                {/* Hand Landmark Overlay Graphic */}
                <div className="relative z-10 flex items-center justify-center h-full">
                  <svg className="w-44 h-44 text-[var(--accent)] drop-shadow-[0_0_12px_rgba(240,86,58,0.5)]" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2">
                    {/* Palm base */}
                    <circle cx="50" cy="75" r="3" fill="currentColor" />
                    <line x1="50" y1="75" x2="30" y2="60" stroke="#fbcabb" />
                    <line x1="50" y1="75" x2="42" y2="50" stroke="#fbcabb" />
                    <line x1="50" y1="75" x2="52" y2="48" stroke="#fbcabb" />
                    <line x1="50" y1="75" x2="62" y2="52" stroke="#fbcabb" />
                    <line x1="50" y1="75" x2="72" y2="60" stroke="#fbcabb" />
                    {/* Thumb */}
                    <circle cx="30" cy="60" r="2.5" fill="#f0563a" />
                    <circle cx="22" cy="50" r="2.5" fill="#f0563a" />
                    <line x1="30" y1="60" x2="22" y2="50" stroke="#fbcabb" />
                    {/* Index */}
                    <circle cx="42" cy="50" r="2.5" fill="#f0563a" />
                    <circle cx="40" cy="35" r="2.5" fill="#f0563a" />
                    <circle cx="38" cy="22" r="2.5" fill="#f0563a" />
                    <line x1="42" y1="50" x2="40" y2="35" stroke="#fbcabb" />
                    <line x1="40" y1="35" x2="38" y2="22" stroke="#fbcabb" />
                    {/* Middle */}
                    <circle cx="52" cy="48" r="2.5" fill="#f0563a" />
                    <circle cx="52" cy="32" r="2.5" fill="#f0563a" />
                    <circle cx="52" cy="18" r="2.5" fill="#f0563a" />
                    <line x1="52" y1="48" x2="52" y2="32" stroke="#fbcabb" />
                    <line x1="52" y1="32" x2="52" y2="18" stroke="#fbcabb" />
                    {/* Ring */}
                    <circle cx="62" cy="52" r="2.5" fill="#f0563a" />
                    <circle cx="64" cy="38" r="2.5" fill="#f0563a" />
                    <line x1="62" y1="52" x2="64" y2="38" stroke="#fbcabb" />
                    {/* Pinky */}
                    <circle cx="72" cy="60" r="2.5" fill="#f0563a" />
                    <circle cx="76" cy="48" r="2.5" fill="#f0563a" />
                    <line x1="72" y1="60" x2="76" y2="48" stroke="#fbcabb" />
                  </svg>
                </div>

                {/* Detected Sign Output Pill */}
                <div className="relative z-10 bg-black/70 backdrop-blur-md border border-white/20 rounded-xl p-3 flex items-center justify-between text-white">
                  <div className="flex items-center gap-2.5">
                    <span className="text-xs text-slate-400 font-mono">DETECTED:</span>
                    <span className="font-extrabold text-sm sm:text-base text-white tracking-wide">"Namaste / Hello"</span>
                  </div>
                  <span className="text-xs text-[var(--accent)] font-semibold flex items-center gap-1">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                      <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                    </svg>
                    Spoken Output
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── Mode 2: Speech to Text (Hearing / Speech Mode) ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Visual Showcase (Left on desktop) */}
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="bg-white/80 backdrop-blur-md rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-md relative overflow-hidden group">
              {/* Top Bar Status */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-6">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[var(--accent)] animate-ping" />
                  <span className="text-xs font-bold text-slate-800 uppercase tracking-wide">Microphone · Live Captions</span>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-[var(--accent-soft-bg)] text-[var(--accent)] border border-[var(--accent-soft-border)] text-xs font-bold">
                  Latency: 38ms
                </span>
              </div>

              {/* Speech Caption Simulation Canvas */}
              <div className="w-full rounded-2xl bg-slate-900 p-6 flex flex-col justify-between space-y-6 shadow-inner text-white">
                {/* Audio Waveform Oscillating Bar */}
                <div className="flex items-center justify-center gap-1.5 h-12 py-2">
                  {[40, 65, 30, 85, 95, 60, 45, 80, 100, 70, 50, 90, 65, 35, 75, 55, 30].map((height, i) => (
                    <span
                      key={i}
                      className="w-1.5 rounded-full bg-[var(--accent)] opacity-80"
                      style={{ height: `${height}%` }}
                    />
                  ))}
                </div>

                {/* Real-time Subtitles Stream */}
                <div className="space-y-3">
                  <div className="p-3.5 rounded-xl bg-white/10 border border-white/10 text-left">
                    <p className="text-xs font-semibold text-slate-400 mb-1">Speaker · Voice Input</p>
                    <p className="text-sm sm:text-base font-medium text-white leading-relaxed">
                      "Good morning! We are ready to begin today's discussion on accessibility."
                    </p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[var(--accent)]/20 border border-[var(--accent)]/30 text-left">
                    <p className="text-xs font-semibold text-[var(--accent-soft-border)] mb-1">Live AR HUD Projection</p>
                    <p className="text-sm sm:text-base font-bold text-white leading-relaxed">
                      [ Instant Captions Displayed on Glasses ]
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Text Content (Right on desktop) */}
          <div className="lg:col-span-6 space-y-5 order-1 lg:order-2">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-[var(--accent-soft-bg)] border border-[var(--accent-soft-border)] text-[var(--accent)] text-xs font-bold uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-[var(--accent)]" />
              Mode 02 · Speech Mode
            </span>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Speech to text
            </h2>

            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              VoxSpecs listens to spoken conversations with active background noise filtering. It transcribes conversations at under 50ms latency, ensuring you never fall behind in conversations, lectures, or meetings.
            </p>

            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              Captions are projected as crisp, high-contrast visual subtitles directly into the wearable AR heads-up display or companion mobile screen with speaker attribution.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <div className="px-3.5 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-700 shadow-2xs">
                ⚡ &lt;50ms Edge Latency
              </div>
              <div className="px-3.5 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-700 shadow-2xs">
                👓 High-Contrast AR HUD
              </div>
              <div className="px-3.5 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-700 shadow-2xs">
                👥 Multi-Speaker Separation
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════ 3. SUPPORTING FEATURES GRID ═══════════════ */}
      <section className="space-y-12" aria-labelledby="supporting-features-heading">
        <div className="text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200 text-xs font-bold uppercase tracking-wider mb-3">
            Core Capabilities
          </span>
          <h2 id="supporting-features-heading" className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Engineered for reliability & precision
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {supportingFeatures.map((feat) => (
            <div
              key={feat.title}
              className="bg-white/80 backdrop-blur-md rounded-3xl border border-slate-200/80 p-8 shadow-sm hover:shadow-md hover:border-[var(--accent-soft-border)] transition-all flex flex-col justify-between"
            >
              <div>
                <div
                  className="w-12 h-12 rounded-2xl bg-[#FAECE7] text-[#993C1D] flex items-center justify-center mb-6 shadow-xs"
                  aria-hidden="true"
                >
                  {feat.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2.5 tracking-tight">
                  {feat.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {feat.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ═══════════════ 4. HOW IT WORKS ═══════════════ */}
      <section className="space-y-12" aria-labelledby="how-it-works-heading">
        <div className="text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAECE7] text-[#993C1D] border border-[#fbcabb] text-xs font-bold uppercase tracking-wider mb-3">
            Architecture
          </span>
          <h2 id="how-it-works-heading" className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            How it works
          </h2>
          <p className="text-slate-600 text-base sm:text-lg mt-3">
            Two synchronized edge pipelines translating between gestures and speech in milliseconds.
          </p>
        </div>

        <div className="space-y-8 max-w-5xl mx-auto">
          {/* Pipeline 1: Sign-to-Speech */}
          <div className="bg-white/80 backdrop-blur-md border border-slate-200/80 rounded-3xl p-6 sm:p-8 shadow-sm">
            <div className="flex items-center gap-2 mb-6">
              <span className="w-2.5 h-2.5 rounded-full bg-[var(--accent)]" />
              <h3 className="text-base font-bold text-slate-900 uppercase tracking-wide">
                Pipeline 1 · Sign to Speech
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 items-center">
              {[
                { step: '01', title: 'Camera', desc: 'RGB optical input' },
                { step: '02', title: 'Hand Landmarks', desc: '21 skeletal nodes' },
                { step: '03', title: 'Gesture Classifier', desc: 'Neural spatial inference' },
                { step: '04', title: 'Speech Output', desc: 'Audio voice synthesis' },
              ].map((item, idx) => (
                <div key={item.step} className="relative">
                  <div className="bg-[#FDF3EE] border border-[#fbcabb] rounded-2xl p-4 text-center">
                    <span className="text-[10px] font-mono font-bold text-[var(--accent)] uppercase">
                      Step {item.step}
                    </span>
                    <p className="font-bold text-slate-900 text-sm mt-1">{item.title}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{item.desc}</p>
                  </div>
                  {idx < 3 && (
                    <div className="hidden sm:block absolute -right-3 top-1/2 -translate-y-1/2 z-10 text-[var(--accent)] font-bold">
                      →
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Pipeline 2: Speech-to-Text */}
          <div className="bg-white/80 backdrop-blur-md border border-slate-200/80 rounded-3xl p-6 sm:p-8 shadow-sm">
            <div className="flex items-center gap-2 mb-6">
              <span className="w-2.5 h-2.5 rounded-full bg-slate-700" />
              <h3 className="text-base font-bold text-slate-900 uppercase tracking-wide">
                Pipeline 2 · Speech to Text
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 items-center">
              {[
                { step: '01', title: 'Microphone', desc: 'Beamforming audio' },
                { step: '02', title: 'Speech Recognition', desc: 'Acoustic feature model' },
                { step: '03', title: 'Intent Processing', desc: 'Punctuation & clarity' },
                { step: '04', title: 'Live Captions', desc: 'AR HUD visual stream' },
              ].map((item, idx) => (
                <div key={item.step} className="relative">
                  <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 text-center">
                    <span className="text-[10px] font-mono font-bold text-slate-500 uppercase">
                      Step {item.step}
                    </span>
                    <p className="font-bold text-slate-900 text-sm mt-1">{item.title}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{item.desc}</p>
                  </div>
                  {idx < 3 && (
                    <div className="hidden sm:block absolute -right-3 top-1/2 -translate-y-1/2 z-10 text-slate-400 font-bold">
                      →
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════ 5. BEFORE/AFTER COMPARISON ═══════════════ */}
      <section className="space-y-12 pb-12" aria-labelledby="difference-heading">
        <div className="text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200 text-xs font-bold uppercase tracking-wider mb-3">
            Impact
          </span>
          <h2 id="difference-heading" className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            The difference VoxSpecs makes
          </h2>
          <p className="text-slate-600 text-base sm:text-lg mt-3">
            Transforming fragmented workarounds into direct, effortless conversations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Without VoxSpecs */}
          <div className="bg-slate-50 border border-slate-200/90 rounded-3xl p-8 sm:p-10 shadow-xs flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <span className="w-3 h-3 rounded-full bg-slate-400" />
                <h3 className="text-xl font-bold text-slate-800">Without VoxSpecs</h3>
              </div>

              <ul className="space-y-4 text-slate-600 text-sm sm:text-base">
                <li className="flex items-start gap-3">
                  <span className="text-rose-500 font-bold shrink-0 mt-0.5">✕</span>
                  <span>Relying on tedious notepad notes or phone typing that interrupts natural conversational flow.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-rose-500 font-bold shrink-0 mt-0.5">✕</span>
                  <span>Long waiting times and high hourly costs for scarce certified sign language interpreters.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-rose-500 font-bold shrink-0 mt-0.5">✕</span>
                  <span>Missed parts of lectures, meetings, and casual jokes during rapid multi-person conversations.</span>
                </li>
              </ul>
            </div>
          </div>

          {/* With VoxSpecs */}
          <div className="bg-[#FDF3EE] border border-[#fbcabb] rounded-3xl p-8 sm:p-10 shadow-md flex flex-col justify-between relative overflow-hidden">
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-6">
                <span className="w-3 h-3 rounded-full bg-[var(--accent)]" />
                <h3 className="text-xl font-bold text-slate-900">With VoxSpecs</h3>
              </div>

              <ul className="space-y-4 text-slate-800 text-sm sm:text-base">
                <li className="flex items-start gap-3">
                  <span className="text-[var(--accent)] font-bold shrink-0 mt-0.5">✓</span>
                  <span>Instant, hands-free two-way translation between sign language gestures and clear speech audio.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[var(--accent)] font-bold shrink-0 mt-0.5">✓</span>
                  <span>Complete independence in classrooms, doctor visits, job interviews, and everyday social outings.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[var(--accent)] font-bold shrink-0 mt-0.5">✓</span>
                  <span>Natural eye contact with low-latency heads-up AR subtitles and instant vocal feedback.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
