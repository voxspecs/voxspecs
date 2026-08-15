export default function ComingSoonTeaser() {
  return (
    <section className="pt-2 sm:pt-4 pb-8 sm:pb-12 px-4" aria-labelledby="coming-soon-heading">
      <div className="max-w-7xl mx-auto">
        <div className="bg-[#FDF3EE] border border-[#fbcabb] rounded-3xl p-8 sm:p-12 lg:p-16 shadow-sm relative overflow-hidden">
          {/* Subtle background glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-[var(--accent)]/5 rounded-full blur-3xl pointer-events-none" aria-hidden="true" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
            {/* Left Column: Info */}
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white text-[var(--accent)] border border-[#fbcabb] text-xs font-bold uppercase tracking-wider shadow-2xs">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] animate-pulse" aria-hidden="true" />
                What's next
              </span>

              <h2
                id="coming-soon-heading"
                className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight"
              >
                VoxSpecs smart glasses
              </h2>

              <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-xl">
                We're building real-time Indian Sign Language recognition and live speech subtitles directly into lightweight, all-day wearable AR smart glasses.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-2.5">
                <span className="px-3.5 py-1.5 rounded-xl bg-white border border-[#fbcabb] text-xs font-semibold text-slate-700 shadow-2xs">
                  🕶️ AR Heads-Up Optical Prism
                </span>
                <span className="px-3.5 py-1.5 rounded-xl bg-white border border-[#fbcabb] text-xs font-semibold text-slate-700 shadow-2xs">
                  ⚡ Low-Latency Edge Inference
                </span>
                <span className="px-3.5 py-1.5 rounded-xl bg-white border border-[#fbcabb] text-xs font-semibold text-slate-700 shadow-2xs">
                  🔒 On-Device Privacy
                </span>
              </div>
            </div>

            {/* Right Column: Smart Glasses Product Photo Card */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="w-full max-w-[340px] sm:max-w-[380px] rounded-3xl bg-white shadow-md border border-[#fbcabb]/70 p-6 sm:p-7 relative group transition-transform duration-300 hover:scale-[1.02] flex flex-col items-center justify-between">
                {/* Floating AR HUD Badge */}
                <div className="absolute top-4 right-4 px-2.5 py-1 rounded-lg bg-[var(--accent-soft-bg)] border border-[var(--accent-soft-border)] text-[10px] font-mono font-bold text-[var(--accent)] z-10 shadow-2xs">
                  HUD v1.0
                </div>

                {/* Product Photo */}
                <div className="w-full h-[220px] sm:h-[260px] flex items-center justify-center pt-2">
                  <img
                    src="/assets/smart-glasses.png"
                    alt="VoxSpecs AR Smart Glasses Product Render"
                    className="w-full h-full object-contain drop-shadow-xs"
                    loading="lazy"
                  />
                </div>

                {/* Caption */}
                <p className="text-xs font-semibold text-slate-500 tracking-wide text-center mt-3">
                  AR HUD · Edge AI · Bone Conduction
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
