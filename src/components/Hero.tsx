export default function Hero() {
  return (
    <section
      className="relative pt-36 sm:pt-44 pb-12 sm:pb-16 px-4"
      aria-labelledby="hero-heading"
    >
      <div className="max-w-5xl mx-auto text-center">

        {/* Headline */}
        <h2
          id="hero-heading"
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-[1.1] tracking-tight mb-6 animate-slide-up"
        >
          <span className="text-slate-900">Two-Way Communication</span>
          <br />
          <span className="text-slate-900">Without </span>
          <span className="text-[var(--accent)]">Barriers.</span>
        </h2>

        {/* Subheadline */}
        <p className="text-lg sm:text-xl md:text-2xl text-slate-600 max-w-3xl mx-auto leading-relaxed animate-slide-up font-normal">
          Translating <strong className="text-slate-900 font-semibold">Indian Sign Language</strong> into voice,
          and spoken words into <strong className="text-slate-900 font-semibold">instant visual text</strong>.
        </p>

        {/* Hero CTA Buttons */}
        <div className="mt-8 sm:mt-10 flex flex-wrap items-center justify-center gap-4 animate-slide-up">
          <a
            href="#live-demo"
            className="px-7 py-3.5 rounded-2xl bg-[var(--accent)] text-white font-semibold text-base shadow-sm hover:opacity-90 transition-all hover:shadow-[0_4px_20px_rgba(240,86,58,0.25)] flex items-center gap-2"
          >
            <span>Try Live Demo</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </a>
          <a
            href="#about"
            className="px-7 py-3.5 rounded-2xl bg-slate-100 hover:bg-slate-200/80 text-slate-800 font-semibold text-base border border-slate-200/80 transition-all"
          >
            Learn More
          </a>
        </div>
      </div>
    </section>
  )
}
