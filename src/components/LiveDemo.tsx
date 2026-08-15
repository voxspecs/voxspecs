import { useState, useEffect, useCallback, useRef } from 'react'
import type { AppMode } from '../App'

interface LiveDemoProps {
  mode: AppMode
}

// Simulated recognition sequences
const SIGN_WORDS = ['HELLO', 'WORLD', 'NAMASTE', 'THANK', 'YOU', 'INDIA', 'SIGN']
const SPEECH_LINES = [
  'Welcome to VoxSpecs demonstration.',
  'This system converts speech to visual text.',
  'Real-time subtitle generation in progress.',
  'Accessibility for everyone, everywhere.',
  'Indian Sign Language bridge, powered by AI.',
]

export default function LiveDemo({ mode }: LiveDemoProps) {
  const [cameraActive, setCameraActive] = useState(false)
  const [recognizedChars, setRecognizedChars] = useState<string[]>([])
  const [currentWord, setCurrentWord] = useState('')
  const [completedWords, setCompletedWords] = useState<string[]>([])
  const [micActive, setMicActive] = useState(false)
  const [subtitleLines, setSubtitleLines] = useState<string[]>([])
  const [currentSubtitle, setCurrentSubtitle] = useState('')
  const [confidence, setConfidence] = useState(97.2)
  const signInterval = useRef<ReturnType<typeof setInterval> | null>(null)
  const speechInterval = useRef<ReturnType<typeof setInterval> | null>(null)
  const wordIndex = useRef(0)
  const charIndex = useRef(0)
  const lineIndex = useRef(0)
  const charInLineIndex = useRef(0)

  // ── Sign Recognition Simulation ──
  const startSignRecognition = useCallback(() => {
    wordIndex.current = 0
    charIndex.current = 0
    setRecognizedChars([])
    setCompletedWords([])
    setCurrentWord(SIGN_WORDS[0])

    signInterval.current = setInterval(() => {
      const word = SIGN_WORDS[wordIndex.current]
      if (charIndex.current < word.length) {
        setRecognizedChars((prev) => [...prev, word[charIndex.current]])
        setConfidence(95 + Math.random() * 4.5)
        charIndex.current++
      } else {
        // Word complete — move to next
        setCompletedWords((prev) => [...prev, word])
        setRecognizedChars([])
        charIndex.current = 0
        wordIndex.current = (wordIndex.current + 1) % SIGN_WORDS.length
        setCurrentWord(SIGN_WORDS[wordIndex.current])
      }
    }, 400)
  }, [])

  const stopSignRecognition = useCallback(() => {
    if (signInterval.current) clearInterval(signInterval.current)
    signInterval.current = null
  }, [])

  // ── Speech Subtitle Simulation ──
  const startSpeechRecognition = useCallback(() => {
    lineIndex.current = 0
    charInLineIndex.current = 0
    setSubtitleLines([])
    setCurrentSubtitle('')

    speechInterval.current = setInterval(() => {
      const line = SPEECH_LINES[lineIndex.current]
      if (charInLineIndex.current < line.length) {
        setCurrentSubtitle(line.slice(0, charInLineIndex.current + 1))
        charInLineIndex.current++
      } else {
        setSubtitleLines((prev) => [...prev.slice(-3), line])
        setCurrentSubtitle('')
        charInLineIndex.current = 0
        lineIndex.current = (lineIndex.current + 1) % SPEECH_LINES.length
      }
    }, 60)
  }, [])

  const stopSpeechRecognition = useCallback(() => {
    if (speechInterval.current) clearInterval(speechInterval.current)
    speechInterval.current = null
  }, [])

  // Toggle handlers
  const toggleCamera = () => {
    if (cameraActive) {
      setCameraActive(false)
      stopSignRecognition()
    } else {
      setCameraActive(true)
      startSignRecognition()
    }
  }

  const toggleMic = () => {
    if (micActive) {
      setMicActive(false)
      stopSpeechRecognition()
    } else {
      setMicActive(true)
      startSpeechRecognition()
    }
  }

  useEffect(() => {
    return () => {
      stopSignRecognition()
      stopSpeechRecognition()
    }
  }, [stopSignRecognition, stopSpeechRecognition])

  return (
    <section
      id="live-demo"
      className="relative py-16 sm:py-24 px-4"
      aria-labelledby="demo-heading"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-12">
          <h2
            id="demo-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mb-4"
          >
            <span className="text-slate-900">Live Testing </span>
            <span className="text-[var(--accent)]">Playground</span>
          </h2>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto font-normal">
            Experience real-time sign language recognition and speech-to-text in action.
          </p>
        </div>

        {/* Split-screen dashboard */}
        <div className={`grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 transition-all duration-500 ${
          mode === 'visual' ? 'lg:grid-cols-[1.2fr_0.8fr]' : 'lg:grid-cols-[0.8fr_1.2fr]'
        }`}>

          {/* ════════════ LEFT: Sign Input / Visual Mode ════════════ */}
          <div
            className={`relative rounded-3xl overflow-hidden transition-all duration-500 bg-white/70 backdrop-blur-md border border-gray-200/60 ${
              mode === 'visual' ? 'ring-2 ring-[var(--accent)]/40 shadow-[0_10px_30px_rgba(240,86,58,0.12)]' : 'ring-1 ring-gray-200/40 shadow-sm'
            }`}
            role="region"
            aria-label="Sign language recognition panel"
          >
            <div className="p-6">
              {/* Panel header */}
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-[var(--accent-soft-bg)] flex items-center justify-center text-[var(--accent)]" aria-hidden="true">
                  <span className="text-xl">👁️</span>
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-lg">Sign Language Input</h3>
                  <p className="text-xs text-slate-500">MediaPipe Hand Landmark Detection</p>
                </div>
              </div>

              {/* Webcam container simulation */}
              <div className={`relative aspect-video rounded-2xl overflow-hidden border-2 transition-all duration-500 mb-5 ${
                cameraActive
                  ? 'border-[var(--accent)]/60 animate-border-glow shadow-sm'
                  : 'border-slate-200'
              }`}>
                {/* Camera feed simulation */}
                <div className="absolute inset-0 bg-gradient-to-br from-slate-100 to-slate-200/80">
                  {cameraActive ? (
                    <>
                      {/* Scan line effect */}
                      <div className="scan-line absolute inset-0 z-10" aria-hidden="true" />
                      {/* Grid overlay */}
                      <div className="absolute inset-0 opacity-30" aria-hidden="true" style={{
                        backgroundImage: 'linear-gradient(rgba(240,86,58,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(240,86,58,0.1) 1px, transparent 1px)',
                        backgroundSize: '40px 40px'
                      }} />
                      {/* Hand landmark visualization */}
                      <div className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
                        <div className="relative">
                          <svg width="180" height="200" viewBox="0 0 180 200" className="opacity-90">
                            {/* Palm */}
                            <ellipse cx="90" cy="120" rx="40" ry="50" fill="none" stroke="#f0563a" strokeWidth="1.5" opacity="0.6" />
                            {/* Fingers as connected dots */}
                            {[[90,70,90,40,90,15],[60,85,45,55,35,30],[70,75,55,45,45,20],[110,80,120,50,130,25],[125,95,145,80,155,65]].map((points, i) => (
                              <g key={i}>
                                <line x1={points[0]} y1={points[1]} x2={points[2]} y2={points[3]} stroke="#f0563a" strokeWidth="1.5" opacity="0.7" />
                                <line x1={points[2]} y1={points[3]} x2={points[4]} y2={points[5]} stroke="#fbcabb" strokeWidth="1.5" opacity="0.7" />
                                <circle cx={points[0]} cy={points[1]} r="3" fill="#f0563a" />
                                <circle cx={points[2]} cy={points[3]} r="3" fill="#fbcabb" />
                                <circle cx={points[4]} cy={points[5]} r="4" fill="#f0563a">
                                  <animate attributeName="r" values="3;5;3" dur="2s" repeatCount="indefinite" begin={`${i * 0.3}s`} />
                                </circle>
                              </g>
                            ))}
                            {/* Wrist */}
                            <circle cx="90" cy="170" r="4" fill="#fbcabb" />
                            <line x1="90" y1="120" x2="90" y2="170" stroke="#fbcabb" strokeWidth="1.5" opacity="0.5" />
                          </svg>
                        </div>
                      </div>
                      {/* Corner markers */}
                      <div className="absolute top-3 left-3 w-6 h-6 border-l-2 border-t-2 border-[var(--accent)] rounded-tl" aria-hidden="true" />
                      <div className="absolute top-3 right-3 w-6 h-6 border-r-2 border-t-2 border-[var(--accent)] rounded-tr" aria-hidden="true" />
                      <div className="absolute bottom-3 left-3 w-6 h-6 border-l-2 border-b-2 border-[var(--accent)] rounded-bl" aria-hidden="true" />
                      <div className="absolute bottom-3 right-3 w-6 h-6 border-r-2 border-b-2 border-[var(--accent)] rounded-br" aria-hidden="true" />
                    </>
                  ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-slate-400">
                      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                        <path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z" />
                        <circle cx="12" cy="13" r="4" />
                      </svg>
                      <span className="text-sm font-medium">Camera feed preview</span>
                    </div>
                  )}
                </div>

                {/* Phase badge overlay */}
                <div className="absolute top-3 left-1/2 -translate-x-1/2 z-20">
                  <div className="px-3 py-1.5 rounded-lg bg-white/90 backdrop-blur border border-[var(--accent-soft-border)] text-xs font-semibold text-[var(--accent)] shadow-sm whitespace-nowrap">
                    Phase 1: Alphabet & Numeric Engine Active
                  </div>
                </div>

                {/* Confidence overlay */}
                {cameraActive && (
                  <div className="absolute bottom-3 right-3 z-20 px-3 py-1.5 rounded-lg bg-white/90 backdrop-blur border border-emerald-200 text-xs font-mono text-emerald-700 shadow-sm">
                    Confidence: {confidence.toFixed(1)}%
                  </div>
                )}
              </div>

              {/* Recognition text ticker */}
              <div className="mb-5">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Recognized</span>
                  {cameraActive && (
                    <span className="text-xs text-[var(--accent)] font-mono font-bold">({currentWord})</span>
                  )}
                </div>
                <div className="min-h-[52px] flex flex-wrap items-center gap-2 p-3 rounded-xl bg-slate-50/90 border border-slate-200/80">
                  {/* Completed words */}
                  {completedWords.map((word, i) => (
                    <span
                      key={`word-${i}`}
                      className="px-3 py-1 rounded-lg bg-[var(--accent-soft-bg)] text-[var(--accent)] font-mono font-semibold text-sm border border-[var(--accent-soft-border)] shadow-sm"
                    >
                      {word}
                    </span>
                  ))}
                  {/* Current character chips */}
                  {recognizedChars.map((char, i) => (
                    <span
                      key={`char-${i}-${char}`}
                      className="chip-enter inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[var(--accent-soft-bg)] text-[var(--accent)] font-mono font-bold text-lg border border-[var(--accent-soft-border)] shadow-sm"
                    >
                      {char}
                    </span>
                  ))}
                  {recognizedChars.length === 0 && completedWords.length === 0 && (
                    <span className="text-sm text-slate-400 italic">
                      {cameraActive ? 'Detecting hand landmarks...' : 'Start camera to begin recognition'}
                    </span>
                  )}
                </div>
              </div>

              {/* Start/Stop Camera Button */}
              <button
                id="btn-toggle-camera"
                onClick={toggleCamera}
                className={`w-full py-3.5 rounded-2xl font-bold text-base transition-all duration-300 flex items-center justify-center gap-3 shadow-sm ${
                  cameraActive
                    ? 'bg-rose-50 text-rose-600 border border-rose-200 hover:bg-rose-100'
                    : 'bg-[var(--accent)] text-white hover:opacity-90 hover:shadow-[0_4px_20px_rgba(240,86,58,0.25)]'
                }`}
                aria-label={cameraActive ? 'Stop camera and sign recognition' : 'Start camera for sign recognition'}
              >
                {cameraActive ? (
                  <>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <rect x="6" y="6" width="12" height="12" rx="2" />
                    </svg>
                    Stop Camera
                  </>
                ) : (
                  <>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                      <path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z" />
                      <circle cx="12" cy="13" r="4" />
                    </svg>
                    Start Camera
                  </>
                )}
              </button>
            </div>
          </div>

          {/* ════════════ RIGHT: Speech Input / Hearing Mode ════════════ */}
          <div
            className={`relative rounded-3xl overflow-hidden transition-all duration-500 bg-white/70 backdrop-blur-md border border-gray-200/60 ${
              mode === 'hearing' ? 'ring-2 ring-[var(--accent)]/40 shadow-[0_10px_30px_rgba(240,86,58,0.12)]' : 'ring-1 ring-gray-200/40 shadow-sm'
            }`}
            role="region"
            aria-label="Speech to text panel"
          >
            <div className="p-6 h-full flex flex-col">
              {/* Panel header */}
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-[var(--accent-soft-bg)] flex items-center justify-center text-[var(--accent)]" aria-hidden="true">
                  <span className="text-xl">🎙️</span>
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-lg">Speech to Text</h3>
                  <p className="text-xs text-slate-500">Real-Time Audio Transcription</p>
                </div>
              </div>

              {/* Microphone pulse visualization */}
              <div className="flex items-center justify-center py-8 mb-5">
                <div className="relative">
                  {/* Pulse rings */}
                  {micActive && (
                    <>
                      <div className="absolute inset-0 -m-6 rounded-full border-2 border-[var(--accent)]/25 animate-ping" style={{ animationDuration: '2s' }} aria-hidden="true" />
                      <div className="absolute inset-0 -m-12 rounded-full border border-[var(--accent)]/15 animate-ping" style={{ animationDuration: '2.5s' }} aria-hidden="true" />
                      <div className="absolute inset-0 -m-20 rounded-full border border-[var(--accent)]/10 animate-ping" style={{ animationDuration: '3s' }} aria-hidden="true" />
                    </>
                  )}
                  {/* Mic icon */}
                  <div className={`relative w-20 h-20 rounded-full flex items-center justify-center transition-all duration-500 ${
                    micActive
                      ? 'bg-[var(--accent-soft-bg)] text-[var(--accent)] shadow-[0_0_30px_rgba(240,86,58,0.2)] animate-mic-pulse'
                      : 'bg-slate-100 border border-slate-200 text-slate-400'
                  }`}>
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke={micActive ? '#f0563a' : '#94a3b8'} strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                      <path d="M12 1a3 3 0 00-3 3v8a3 3 0 006 0V4a3 3 0 00-3-3z" />
                      <path d="M19 10v2a7 7 0 01-14 0v-2" />
                      <line x1="12" y1="19" x2="12" y2="23" />
                      <line x1="8" y1="23" x2="16" y2="23" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Audio waveform visualization */}
              {micActive && (
                <div className="flex items-end justify-center gap-1 h-12 mb-5" aria-hidden="true">
                  {Array.from({ length: 32 }).map((_, i) => (
                    <div
                      key={i}
                      className="w-1.5 rounded-full bg-gradient-to-t from-[var(--accent-soft-border)] to-[var(--accent)]"
                      style={{
                        height: `${15 + Math.random() * 85}%`,
                        animation: `mic-pulse ${0.5 + Math.random() * 0.5}s ease-in-out infinite`,
                        animationDelay: `${i * 0.05}s`,
                      }}
                    />
                  ))}
                </div>
              )}

              {/* Subtitle / Transcript box */}
              <div className="flex-1 min-h-[180px] rounded-2xl bg-slate-50/90 border border-slate-200/80 p-5 flex flex-col justify-end mb-5">
                <div className="space-y-3" aria-live="polite" aria-atomic="false">
                  {subtitleLines.map((line, i) => (
                    <p
                      key={`line-${i}`}
                      className="text-slate-500 text-base leading-relaxed animate-fade-in font-normal"
                    >
                      {line}
                    </p>
                  ))}
                  {currentSubtitle && (
                    <p className="text-slate-900 text-xl sm:text-2xl font-semibold leading-relaxed">
                      {currentSubtitle}
                      <span className="inline-block w-0.5 h-6 bg-[var(--accent)] ml-1 animate-pulse" aria-hidden="true" />
                    </p>
                  )}
                  {!micActive && subtitleLines.length === 0 && !currentSubtitle && (
                    <p className="text-slate-400 italic text-center py-8">
                      Enable microphone to see live subtitles
                    </p>
                  )}
                </div>
              </div>

              {/* Start/Stop Microphone Button */}
              <button
                id="btn-toggle-mic"
                onClick={toggleMic}
                className={`w-full py-3.5 rounded-2xl font-bold text-base transition-all duration-300 flex items-center justify-center gap-3 mt-auto shadow-sm ${
                  micActive
                    ? 'bg-rose-50 text-rose-600 border border-rose-200 hover:bg-rose-100'
                    : 'bg-[var(--accent)] text-white hover:opacity-90 hover:shadow-[0_4px_20px_rgba(240,86,58,0.25)]'
                }`}
                aria-label={micActive ? 'Stop microphone recording' : 'Start microphone for speech recognition'}
              >
                {micActive ? (
                  <>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <rect x="6" y="6" width="12" height="12" rx="2" />
                    </svg>
                    Stop Microphone
                  </>
                ) : (
                  <>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                      <path d="M12 1a3 3 0 00-3 3v8a3 3 0 006 0V4a3 3 0 00-3-3z" />
                      <path d="M19 10v2a7 7 0 01-14 0v-2" />
                      <line x1="12" y1="19" x2="12" y2="23" />
                      <line x1="8" y1="23" x2="16" y2="23" />
                    </svg>
                    Start Microphone
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
