export default function TechStackBadges() {
  const stack = [
    {
      name: 'React 19',
      icon: (
        <svg width="18" height="18" viewBox="-11.5 -10.23174 23 20.46348" fill="#f0563a" aria-hidden="true">
          <circle cx="0" cy="0" r="2.05" fill="#f0563a" />
          <g stroke="#f0563a" strokeWidth="1" fill="none">
            <ellipse rx="11" ry="4.2" />
            <ellipse rx="11" ry="4.2" transform="rotate(60)" />
            <ellipse rx="11" ry="4.2" transform="rotate(120)" />
          </g>
        </svg>
      ),
    },
    {
      name: 'TypeScript',
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="2" width="20" height="20" rx="4" />
          <path d="M7 8h6M10 8v8" />
          <path d="M14 13.5a1.5 1.5 0 0 0 3 0c0-1.5-3-1.5-3-3a1.5 1.5 0 0 1 3 0" />
        </svg>
      ),
    },
    {
      name: 'MediaPipe',
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      ),
    },
    {
      name: 'Web Speech API',
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
          <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
          <line x1="12" y1="19" x2="12" y2="23" />
        </svg>
      ),
    },
    {
      name: 'Vite',
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
        </svg>
      ),
    },
    {
      name: 'Tailwind CSS',
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 12c.5-2.5 2.5-4 5-4s3.5 1.5 4 4c.5 2.5 2.5 4 5 4s3.5-1.5 4-4" />
          <path d="M2 18c.5-2.5 2.5-4 5-4s3.5 1.5 4 4c.5 2.5 2.5 4 5 4s3.5-1.5 4-4" />
        </svg>
      ),
    },
  ]

  return (
    <section className="py-8 px-4" aria-label="Built with Modern Technology">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Powered By
          </span>
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {stack.map((tech) => (
              <div
                key={tech.name}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 border border-slate-200/80 text-slate-700 text-xs font-semibold shadow-2xs hover:border-[var(--accent-soft-border)] hover:bg-[#FAECE7]/30 transition-all"
              >
                <span className="text-[var(--accent)] flex items-center justify-center" aria-hidden="true">
                  {tech.icon}
                </span>
                <span>{tech.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
