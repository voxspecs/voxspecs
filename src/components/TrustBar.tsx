export default function TrustBar() {
  const stats = [
    {
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <circle cx="12" cy="12" r="6" />
          <circle cx="12" cy="12" r="2" />
        </svg>
      ),
      value: '98%',
      label: 'Accuracy',
    },
    {
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
        </svg>
      ),
      value: '1.5s',
      label: 'Response time',
    },
    {
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
      ),
      value: '24/7',
      label: 'Always ready',
    },
  ]

  return (
    <section className="border-y border-slate-200/80 bg-white/40 backdrop-blur-xs py-8 px-4" aria-label="Key Performance Statistics">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="flex items-center justify-center gap-3.5 text-left">
              <div
                className="w-10 h-10 rounded-xl bg-[#FAECE7] text-[#993C1D] flex items-center justify-center shrink-0 shadow-xs"
                aria-hidden="true"
              >
                {stat.icon}
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-none">
                  {stat.value}
                </p>
                <p className="text-xs sm:text-sm text-slate-500 font-medium mt-1">
                  {stat.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
