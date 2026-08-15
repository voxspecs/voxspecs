import Navbar from './components/Navbar'
import ComingSoonTeaser from './components/ComingSoonTeaser'
import TrustBar from './components/TrustBar'
import FeaturesPage from './components/FeaturesPage'
import AboutSection from './components/AboutSection'
import TeamSection from './components/TeamSection'
import DemoSection from './components/DemoSection'
import Footer from './components/Footer'

export type AppMode = 'visual' | 'hearing'

export default function App() {
  return (
    <div className="min-h-screen bg-white relative overflow-x-hidden text-slate-900 flex flex-col scroll-smooth">
      {/* Skip navigation link for accessibility */}
      <a
        href="#home"
        className="skip-nav bg-[var(--accent)] text-white px-6 py-3 rounded-lg font-bold text-lg shadow-lg"
      >
        Skip to main content
      </a>

      {/* Decorative ambient diffused background color splashes (mesh gradient effect) */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10" aria-hidden="true">
        {/* Soft coral/peach splash near top right */}
        <div className="absolute -top-20 right-0 w-[500px] h-[500px] bg-orange-100/70 rounded-full blur-[120px] opacity-40" />
        {/* Soft warm splash near top left */}
        <div className="absolute top-1/4 -left-20 w-[450px] h-[450px] bg-rose-50/80 rounded-full blur-[120px] opacity-40" />
        {/* Soft amber splash near center right */}
        <div className="absolute top-1/2 right-10 w-[400px] h-[400px] bg-amber-50/80 rounded-full blur-[100px] opacity-35" />
        {/* Soft warm beige splash near bottom left */}
        <div className="absolute -bottom-20 -left-10 w-[500px] h-[500px] bg-orange-50/90 rounded-full blur-[120px] opacity-50" />
        {/* Soft coral splash near bottom right */}
        <div className="absolute bottom-10 right-1/4 w-[450px] h-[450px] bg-rose-100/50 rounded-full blur-[110px] opacity-35" />
      </div>

      {/* Main Single Continuous Scrolling Page Layout */}
      <div className="relative z-10 flex flex-col flex-1">
        {/* Fixed Floating Header */}
        <Navbar />

        <main className="pt-20 sm:pt-24 flex-1">
          {/* ═══════════════ 1. HOME SECTION (id="home") ═══════════════ */}
          <section id="home" className="scroll-mt-24 pb-8 sm:pb-12">
            <ComingSoonTeaser />
            <TrustBar />
          </section>

          {/* ═══════════════ 2. FEATURES SECTION (id="features") ═══════════════ */}
          <section id="features" className="scroll-mt-24 border-t border-slate-200/80 bg-slate-50/40 py-16 sm:py-24">
            <FeaturesPage />
          </section>

          {/* ═══════════════ 3. ABOUT SECTION (id="about") ═══════════════ */}
          <section id="about" className="scroll-mt-24 border-t border-slate-200/80 bg-white py-16 sm:py-24">
            <AboutSection />
          </section>

          {/* ═══════════════ 4. TEAM SECTION (id="team") ═══════════════ */}
          <section id="team" className="scroll-mt-24 border-t border-slate-200/80 bg-[#FDF3EE]/40 py-16 sm:py-24">
            <TeamSection />
          </section>

          {/* ═══════════════ 5. TRY DEMO SECTION (id="demo") ═══════════════ */}
          <DemoSection />
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </div>
  )
}
