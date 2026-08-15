export default function Footer() {
  return (
    <footer className="border-t border-slate-200/80 bg-white/60 backdrop-blur-md py-12 px-4" role="contentinfo">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <span className="text-xl font-extrabold tracking-tight">
            <span className="text-[var(--accent)]">Vox</span>
            <span className="text-slate-900">Specs</span>
          </span>
          <span className="text-xs text-slate-400">· Accessible Two-Way Communication</span>
        </div>

        <p className="text-xs text-slate-500 text-center sm:text-right">
          Designed for accessibility & equality across India · Built with React & MediaPipe
        </p>
      </div>
    </footer>
  )
}
