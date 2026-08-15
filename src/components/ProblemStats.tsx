export default function ProblemStats() {
  const cards = [
    {
      stat: '63M+',
      label: 'Deaf and hard-of-hearing individuals in India',
      highlight: 'A community navigating everyday communication barriers.',
    },
    {
      stat: '1 : 300K',
      label: 'Ratio of certified ISL interpreters to Deaf citizens',
      highlight: 'An overwhelming shortage of professional human assistance.',
    },
    {
      stat: '< 50ms',
      label: 'Target on-device recognition latency',
      highlight: 'Instant edge processing for real-time conversation flow.',
    },
  ]

  return (
    <section className="py-16 sm:py-20 px-4" aria-labelledby="problem-stats-heading">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <p className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[var(--accent)] mb-2">
            The Communication Gap
          </p>
          <h2
            id="problem-stats-heading"
            className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight"
          >
            Why Real-Time Translation Matters
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {cards.map((card) => (
            <div
              key={card.stat}
              className="bg-white/70 backdrop-blur-md border border-slate-200/80 rounded-3xl p-8 sm:p-10 shadow-sm hover:shadow-md hover:border-[var(--accent-soft-border)] transition-all flex flex-col justify-between text-center"
            >
              <div>
                <p className="text-4xl sm:text-5xl lg:text-6xl font-black text-[var(--accent)] tracking-tight mb-4 leading-none">
                  {card.stat}
                </p>
                <p className="text-base sm:text-lg font-semibold text-slate-800 mb-2">
                  {card.label}
                </p>
              </div>
              <p className="text-xs sm:text-sm text-slate-500 font-normal mt-4 pt-4 border-t border-slate-100">
                {card.highlight}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
