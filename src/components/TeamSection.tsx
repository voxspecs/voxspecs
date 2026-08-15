export default function TeamSection() {
  const team = [
    {
      name: 'Shreya V',
      role: 'Team Lead & ML Engineer',
      bio: 'Led the team and trained models for real-time sign language recognition.',
      initials: 'SV',
    },
    {
      name: 'Nithya Sree GV',
      role: 'ML Engineer',
      bio: 'Trained and fine-tuned models on curated datasets to improve gesture recognition accuracy.',
      initials: 'NS',
    },
    {
      name: 'Amardeep Velamala',
      role: 'Full-Stack Developer',
      bio: 'Built the VoxSpecs website and integrated the speech-to-text and text-to-speech pipelines into the platform.',
      initials: 'AV',
    },
    {
      name: 'Ashwin Jayanand',
      role: 'ML Engineer',
      bio: 'Trained models on different datasets to improve detection across varied signing conditions.',
      initials: 'AJ',
    },
  ]

  return (
    <div className="space-y-16 max-w-7xl mx-auto px-4">
      {/* ── Header ── */}
      <div className="text-center max-w-3xl mx-auto">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#FAECE7] text-[#993C1D] border border-[#fbcabb] text-xs font-bold uppercase tracking-wider mb-4 shadow-2xs">
          The Builders
        </span>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight mb-4">
          Meet the team behind VoxSpecs
        </h2>
        <p className="text-slate-600 text-lg leading-relaxed">
          Engineers, accessibility advocates, and optical designers united to build the future of frictionless human communication.
        </p>
      </div>

      {/* ── Team Grid ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
        {team.map((member) => (
          <div
            key={member.name}
            className="bg-white/80 backdrop-blur-md border border-slate-200/80 rounded-3xl p-8 shadow-sm hover:shadow-md hover:border-[var(--accent-soft-border)] transition-all flex flex-col justify-between"
          >
            <div>
              <div className="w-16 h-16 rounded-2xl bg-[var(--accent-soft-bg)] border border-[var(--accent-soft-border)] text-[var(--accent)] font-extrabold text-xl flex items-center justify-center mb-6 shadow-xs">
                {member.initials}
              </div>
              <h3 className="text-xl font-bold text-slate-900 tracking-tight mb-1">
                {member.name}
              </h3>
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--accent)] mb-4">
                {member.role}
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                {member.bio}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

