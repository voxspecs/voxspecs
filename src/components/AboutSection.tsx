export default function AboutSection() {
  const blocks = [
    {
      heading: 'Bridging the Gap',
      text: 'At VoxSpecs, we believe effortless communication is a fundamental human right. Our mission is to dismantle the barriers between the Deaf, hard-of-hearing, and hearing communities through next-generation assistive tech.',
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 11V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v0" />
          <path d="M14 10V4a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v2" />
          <path d="M10 10.5V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v8" />
          <path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" />
        </svg>
      ),
    },
    {
      heading: 'Two-Way Translation',
      text: 'We enable true two-way conversations. VoxSpecs translates Indian Sign Language (ISL) into spoken audio in real-time, while simultaneously projecting spoken words into instant visual text.',
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="17 1 21 5 17 9" />
          <path d="M3 11V9a4 4 0 0 1 4-4h14" />
          <polyline points="7 23 3 19 7 15" />
          <path d="M21 13v2a4 4 0 0 1-4 4H3" />
        </svg>
      ),
    },
    {
      heading: 'Edge-Powered AI',
      text: 'Built on a lightning-fast WebSocket architecture, VoxSpecs processes computer vision locally using MediaPipe. This ensures a rapid 1.5s response time and complete user privacy.',
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="4" y="4" width="16" height="16" rx="2" />
          <rect x="9" y="9" width="6" height="6" />
          <path d="M15 2v2M9 2v2M15 20v2M9 20v2M2 15h2M2 9h2M20 15h2M20 9h2" />
        </svg>
      ),
    },
  ]

  return (
    <div className="max-w-7xl mx-auto px-4">
      {/* ── Section Header ── */}
      <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-16">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200 text-xs font-bold uppercase tracking-wider mb-4 shadow-2xs">
          About VoxSpecs
        </span>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight mb-4">
          Empowering effortless communication
        </h2>
        <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
          Pioneering intelligent, wearable assistive systems designed for equality, independence, and seamless conversations.
        </p>
      </div>

      {/* ── 3-Column Responsive Grid ── */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
        {blocks.map((block) => (
          <div
            key={block.heading}
            className="bg-white/90 backdrop-blur-md border border-slate-200/80 rounded-3xl p-8 shadow-sm hover:shadow-md hover:border-blue-300 transition-all flex flex-col justify-between group"
          >
            <div>
              {/* Blue Icon Container */}
              <div
                className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 border border-blue-100 flex items-center justify-center mb-6 shadow-2xs group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300"
                aria-hidden="true"
              >
                {block.icon}
              </div>

              {/* Heading */}
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight mb-2">
                {block.heading}
              </h3>

              {/* Subtle Blue Accent Line */}
              <div className="w-10 h-1 rounded-full bg-blue-600/80 mb-4 transition-all duration-300 group-hover:w-16" />

              {/* Body Text */}
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                {block.text}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
