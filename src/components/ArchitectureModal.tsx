import { useEffect, useRef } from 'react'

interface ArchitectureModalProps {
  isOpen: boolean
  onClose: () => void
}

export default function ArchitectureModal({ isOpen, onClose }: ArchitectureModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null)

  // Trap focus and handle Escape
  useEffect(() => {
    if (!isOpen) return

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'

    // Focus close button when modal opens
    setTimeout(() => closeRef.current?.focus(), 100)

    return () => {
      document.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  const phases = [
    {
      phase: 'Phase 1',
      label: 'Current',
      title: 'Alphabets, Numbers & Basic Words',
      description: 'Real-time ISL alphabet (A-Z) and numeric (0-9) recognition using MediaPipe hand landmarks with static gesture classification.',
      color: 'coral',
      status: 'active',
    },
    {
      phase: 'Phase 2',
      label: 'Next',
      title: 'Full ISL Sentences & Grammar',
      description: 'Dynamic gesture recognition for full sentence construction with ISL grammar rules, temporal modeling, and context-aware prediction.',
      color: 'coral',
      status: 'upcoming',
    },
    {
      phase: 'Phase 3',
      label: 'Future',
      title: 'Smart Glasses Hardware Integration',
      description: 'Edge deployment on AR smart glasses for hands-free, always-on ISL translation with HUD display and bone-conduction audio output.',
      color: 'coral',
      status: 'future',
    },
  ]

  const techStack = [
    {
      category: 'Frontend',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#f0563a" strokeWidth="2" aria-hidden="true">
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
      ),
      items: ['React 19', 'TypeScript', 'Tailwind CSS', 'Vite'],
    },
    {
      category: 'Edge AI / CV',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#f0563a" strokeWidth="2" aria-hidden="true">
          <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      ),
      items: ['MediaPipe Hands', 'TensorFlow.js', 'Hand Landmark Detection', 'Gesture Classification'],
    },
    {
      category: 'Speech / Audio',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#f0563a" strokeWidth="2" aria-hidden="true">
          <path d="M12 1a3 3 0 00-3 3v8a3 3 0 006 0V4a3 3 0 00-3-3z" />
          <path d="M19 10v2a7 7 0 01-14 0v-2" />
        </svg>
      ),
      items: ['Web Speech API', 'Speech Synthesis', 'Real-time STT', 'Audio Visualization'],
    },
    {
      category: 'Accessibility',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#f0563a" strokeWidth="2" aria-hidden="true">
          <circle cx="12" cy="12" r="10" />
          <circle cx="12" cy="10" r="3" />
          <path d="M7 20.662V19a2 2 0 012-2h6a2 2 0 012 2v1.662" />
        </svg>
      ),
      items: ['WCAG AAA Compliant', 'Screen Reader Ready', 'Keyboard Navigation', 'High Contrast'],
    },
  ]

  return (
    <div
      className="fixed inset-0 z-[100] modal-overlay flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="arch-modal-title"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="relative w-full max-w-3xl max-h-[85vh] overflow-y-auto rounded-3xl bg-white/95 backdrop-blur-xl border border-gray-200 shadow-2xl">
        {/* Header */}
        <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-xl border-b border-gray-100 px-6 sm:px-8 py-5 flex items-center justify-between rounded-t-3xl">
          <div>
            <h2 id="arch-modal-title" className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              System <span className="text-[var(--accent)]">Architecture</span>
            </h2>
            <p className="text-sm text-slate-500 mt-1">VoxSpecs Technical Overview & Roadmap</p>
          </div>
          <button
            ref={closeRef}
            id="btn-close-arch-modal"
            onClick={onClose}
            className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-500 hover:text-slate-900 hover:bg-slate-200 transition-all"
            aria-label="Close architecture modal"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <div className="px-6 sm:px-8 py-6 space-y-8">
          {/* ── Tech Stack Grid ── */}
          <div>
            <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg bg-[var(--accent-soft-bg)] flex items-center justify-center text-[var(--accent)]" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18M9 3v18" /></svg>
              </span>
              Technology Stack
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {techStack.map((stack) => (
                <div
                  key={stack.category}
                  className="rounded-2xl bg-slate-50/80 border border-slate-200/80 p-4 hover:border-[var(--accent-soft-border)] transition-all duration-300 shadow-sm"
                >
                  <div className="flex items-center gap-2.5 mb-3">
                    {stack.icon}
                    <h4 className="font-semibold text-slate-900 text-sm">{stack.category}</h4>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {stack.items.map((item) => (
                      <span
                        key={item}
                        className="px-2.5 py-1 rounded-lg bg-white text-xs font-medium text-slate-700 border border-slate-200 shadow-xs"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Architecture Diagram ── */}
          <div>
            <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg bg-[var(--accent-soft-bg)] flex items-center justify-center text-[var(--accent)]" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2L2 7l10 5 10-5-10-5z" /><path d="M2 17l10 5 10-5" /><path d="M2 12l10 5 10-5" /></svg>
              </span>
              Data Flow
            </h3>
            <div className="rounded-2xl bg-slate-50/80 border border-slate-200/80 p-5 overflow-x-auto shadow-sm">
              <div className="flex items-center gap-3 min-w-[500px] justify-center text-xs sm:text-sm">
                {[
                  { label: 'Camera / Mic', icon: '📷' },
                  { label: 'MediaPipe', icon: '🤖' },
                  { label: 'Classifier', icon: '🧠' },
                  { label: 'Text Output', icon: '📝' },
                  { label: 'Speech / Display', icon: '🔊' },
                ].map((step, i, arr) => (
                  <div key={step.label} className="flex items-center gap-3">
                    <div className="flex flex-col items-center gap-1.5 px-3 py-2.5 rounded-xl border bg-[var(--accent-soft-bg)] border-[var(--accent-soft-border)] text-slate-900 shadow-xs">
                      <span className="text-lg" aria-hidden="true">{step.icon}</span>
                      <span className="font-semibold text-slate-900 whitespace-nowrap">{step.label}</span>
                    </div>
                    {i < arr.length - 1 && (
                      <svg width="20" height="12" viewBox="0 0 20 12" className="shrink-0 text-slate-400" aria-hidden="true">
                        <path d="M0 6h16M13 2l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" />
                      </svg>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ── Phase Roadmap ── */}
          <div>
            <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg bg-[var(--accent-soft-bg)] flex items-center justify-center text-[var(--accent)]" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
              </span>
              Development Roadmap
            </h3>
            <div className="space-y-4">
              {phases.map((phase) => (
                <div
                  key={phase.phase}
                  className={`relative rounded-2xl border p-5 transition-all duration-300 ${
                    phase.status === 'active'
                      ? 'bg-[var(--accent-soft-bg)] border-[var(--accent-soft-border)] shadow-sm'
                      : 'bg-slate-50/70 border-slate-200/80 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    {/* Phase indicator */}
                    <div className={`shrink-0 w-12 h-12 rounded-xl flex items-center justify-center font-bold text-sm ${
                      phase.status === 'active'
                        ? 'bg-[var(--accent)] text-white shadow-sm'
                        : 'bg-slate-200 text-slate-600'
                    }`}>
                      {phase.phase.split(' ')[1]}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-bold text-slate-900">{phase.title}</h4>
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                          phase.status === 'active'
                            ? 'bg-white text-[var(--accent)] border border-[var(--accent-soft-border)]'
                            : 'bg-slate-200 text-slate-600'
                        }`}>
                          {phase.label}
                        </span>
                      </div>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {phase.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Team / Hackathon Note ── */}
          <div className="rounded-2xl bg-[var(--accent-soft-bg)] border border-[var(--accent-soft-border)] p-5 text-center shadow-xs">
            <p className="text-sm text-slate-700">
              Built for <span className="text-slate-900 font-semibold">Hackathon Demonstration</span> — showcasing the future of accessible communication in India.
            </p>
            <p className="text-xs text-slate-500 mt-2">
              VoxSpecs · React + TypeScript + Tailwind CSS + MediaPipe
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
