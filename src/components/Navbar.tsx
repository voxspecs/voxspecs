import { useState, useEffect } from 'react'
import type { AppMode } from '../App'

interface NavbarProps {
  mode?: AppMode
  onModeChange?: (mode: AppMode) => void
}

const iconClass = 'w-5 h-5'

const menuItems: { label: string; icon: React.ReactNode; badge?: string; sectionId?: string }[] = [
  {
    label: 'Home',
    sectionId: 'home',
    icon: (
      <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="3" width="7" height="7" rx="1.5" />
        <rect x="3" y="14" width="7" height="7" rx="1.5" />
        <rect x="14" y="14" width="7" height="7" rx="1.5" />
      </svg>
    ),
  },
  {
    label: 'Conversations',
    icon: (
      <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z" />
      </svg>
    ),
  },
  {
    label: 'Accessibility',
    icon: (
      <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="4.5" r="2" />
        <path d="M7 8h10" />
        <path d="M12 8v5" />
        <path d="M9 20l3-7 3 7" />
        <path d="M8 14l4-1 4 1" />
      </svg>
    ),
  },
  {
    label: 'Saved',
    icon: (
      <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z" />
      </svg>
    ),
  },
  {
    label: 'Device',
    icon: (
      <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="6.5" cy="11" r="3.5" />
        <circle cx="17.5" cy="11" r="3.5" />
        <path d="M10 11h4" />
        <path d="M3 11c0-1.5.5-2.5 2-3" />
        <path d="M21 11c0-1.5-.5-2.5-2-3" />
        <path d="M3 11H2" />
        <path d="M22 11h-1" />
      </svg>
    ),
    badge: 'Currently Unavailable',
  },
  {
    label: 'Settings',
    icon: (
      <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 11-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z" />
      </svg>
    ),
  },
  {
    label: 'Help and Support',
    icon: (
      <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="12" r="4" />
        <line x1="4.93" y1="4.93" x2="9.17" y2="9.17" />
        <line x1="14.83" y1="14.83" x2="19.07" y2="19.07" />
        <line x1="14.83" y1="9.17" x2="19.07" y2="4.93" />
        <line x1="4.93" y1="19.07" x2="9.17" y2="14.83" />
      </svg>
    ),
    badge: 'Currently Unavailable',
  },
]

export default function Navbar({ mode: _mode, onModeChange: _onModeChange }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [activeSection, setActiveSection] = useState<'home' | 'features' | 'about' | 'team' | 'demo'>('home')

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)

      // Active section detection based on scroll position
      const sections = ['home', 'features', 'about', 'team', 'demo'] as const
      const scrollPos = window.scrollY + 200

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i])
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sections[i])
          break
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Lock body scroll when sidebar is open
  useEffect(() => {
    if (sidebarOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [sidebarOpen])

  return (
    <>
      {/* ═══════════════ Fixed Outer Wrapper ═══════════════ */}
      <div className="fixed top-0 left-0 w-full z-50 flex justify-center transition-all duration-500 pointer-events-none">
        {/* ── Morphing Container ── */}
        <div
          className={`flex items-center justify-between transition-all duration-500 ease-in-out pointer-events-auto ${
            isScrolled
              ? 'w-full max-w-4xl bg-white/80 backdrop-blur-md rounded-full shadow-lg border border-gray-200/50 py-3 px-8 mt-4'
              : 'w-full max-w-7xl bg-transparent py-6 px-4 mt-0'
          }`}
          role="navigation"
          aria-label="Main navigation"
        >
          {/* ── Left: Hamburger + Logo Wordmark ── */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            {/* Hamburger button */}
            <button
              onClick={() => setSidebarOpen((prev) => !prev)}
              className="flex flex-col items-start justify-center gap-[4px] p-1.5 -ml-1 rounded-lg hover:bg-slate-100/80 transition-colors duration-200"
              aria-label={sidebarOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={sidebarOpen}
            >
              <span className="block w-5 h-[2px] rounded-full bg-[var(--accent)] transition-all duration-300" />
              <span className="block w-3.5 h-[2px] rounded-full bg-slate-700 transition-all duration-300" />
              <span className="block w-2 h-[2px] rounded-full bg-slate-400 transition-all duration-300" />
            </button>

            {/* Logo wordmark */}
            <a
              href="#home"
              className="text-lg sm:text-xl font-extrabold tracking-tight select-none leading-none cursor-pointer text-left"
              aria-label="VoxSpecs Home"
            >
              <span className="text-[var(--accent)]">Vox</span>
              <span className="text-slate-900">Specs</span>
            </a>
          </div>

          {/* ── Navigation Links (Standard HTML Anchor Tags) ── */}
          <div className="hidden md:flex items-center gap-8 lg:gap-10">
            <a
              href="#home"
              className={`text-sm font-medium transition-colors cursor-pointer ${
                activeSection === 'home'
                  ? 'text-[var(--accent)] font-semibold'
                  : 'text-slate-600 hover:text-[var(--accent)]'
              }`}
            >
              Home
            </a>
            <a
              href="#features"
              className={`text-sm font-medium transition-colors cursor-pointer ${
                activeSection === 'features'
                  ? 'text-[var(--accent)] font-semibold'
                  : 'text-slate-600 hover:text-[var(--accent)]'
              }`}
            >
              Features
            </a>
            <a
              href="#about"
              className={`text-sm font-medium transition-colors cursor-pointer ${
                activeSection === 'about'
                  ? 'text-[var(--accent)] font-semibold'
                  : 'text-slate-600 hover:text-[var(--accent)]'
              }`}
            >
              About
            </a>
            <a
              href="#team"
              className={`text-sm font-medium transition-colors cursor-pointer ${
                activeSection === 'team'
                  ? 'text-[var(--accent)] font-semibold'
                  : 'text-slate-600 hover:text-[var(--accent)]'
              }`}
            >
              Team
            </a>
            <a
              href="#demo"
              className={`text-sm font-medium transition-colors cursor-pointer ${
                activeSection === 'demo'
                  ? 'text-[var(--accent)] font-semibold'
                  : 'text-slate-600 hover:text-[var(--accent)]'
              }`}
            >
              Try Demo
            </a>
          </div>
        </div>
      </div>

      {/* ═══════════════ Backdrop Overlay ═══════════════ */}
      <div
        className={`fixed inset-0 z-[60] bg-slate-900/15 backdrop-blur-xs transition-opacity duration-300 ${
          sidebarOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setSidebarOpen(false)}
        aria-hidden="true"
      />

      {/* ═══════════════ White Glassmorphic Sidebar Drawer ═══════════════ */}
      <aside
        className={`fixed inset-y-0 left-0 z-[70] w-72 sm:w-80 bg-white/85 backdrop-blur-xl border-r border-gray-200/80 shadow-2xl p-6 transition-transform duration-300 ease-in-out ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
      >
        {/* Sidebar header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[var(--accent-soft-bg)] border border-[var(--accent-soft-border)] flex items-center justify-center" aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 64 64" fill="none">
                <circle cx="32" cy="32" r="28" stroke="#f0563a" strokeWidth="3" fill="none" />
                <circle cx="32" cy="32" r="5" fill="#f0563a" />
              </svg>
            </div>
            <span className="text-lg font-bold text-slate-900 tracking-tight">
              <span className="text-[var(--accent)]">Vox</span>Specs
            </span>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="w-8 h-8 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-500 hover:text-slate-900 hover:bg-slate-200 transition-all"
            aria-label="Close menu"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Divider */}
        <div className="h-px bg-slate-200/80 mb-6" aria-hidden="true" />

        {/* Menu items */}
        <nav aria-label="Sidebar navigation">
          <ul className="space-y-1.5">
            {menuItems.map((item) => {
              const isDisabled = !!item.badge
              const isActive = item.sectionId === activeSection

              if (item.sectionId && !isDisabled) {
                return (
                  <li key={item.label}>
                    <a
                      href={`#${item.sectionId}`}
                      onClick={() => setSidebarOpen(false)}
                      className={`w-full flex items-center gap-3 p-3 rounded-xl text-left transition-all duration-200 ${
                        isActive
                          ? 'bg-[var(--accent-soft-bg)] text-[var(--accent)] font-semibold border border-[var(--accent-soft-border)]'
                          : 'text-slate-700 hover:bg-slate-100/80 hover:text-slate-900 group'
                      }`}
                    >
                      <span
                        className={`w-7 flex items-center justify-center shrink-0 transition-colors duration-200 ${
                          isActive
                            ? 'text-[var(--accent)]'
                            : 'text-slate-500 group-hover:text-[var(--accent)]'
                        }`}
                        aria-hidden="true"
                      >
                        {item.icon}
                      </span>
                      <span className="font-medium text-sm">{item.label}</span>
                    </a>
                  </li>
                )
              }

              return (
                <li key={item.label}>
                  <button
                    disabled={isDisabled}
                    className={`w-full flex items-center gap-3 p-3 rounded-xl text-left transition-all duration-200 ${
                      isDisabled
                        ? 'cursor-not-allowed pointer-events-none opacity-60 text-slate-400'
                        : 'text-slate-700 hover:bg-slate-100/80 hover:text-slate-900 group'
                    }`}
                    aria-disabled={isDisabled}
                    tabIndex={isDisabled ? -1 : 0}
                  >
                    <span
                      className={`w-7 flex items-center justify-center shrink-0 ${
                        isDisabled ? 'text-slate-300' : 'text-slate-500 group-hover:text-[var(--accent)]'
                      }`}
                      aria-hidden="true"
                    >
                      {item.icon}
                    </span>
                    <span className="font-medium text-sm">{item.label}</span>
                    {item.badge && (
                      <span className="ml-auto px-2 py-0.5 rounded-md bg-gray-100 border border-gray-200 text-[10px] font-semibold text-gray-500 whitespace-nowrap">
                        {item.badge}
                      </span>
                    )}
                  </button>
                </li>
              )
            })}
          </ul>
        </nav>

        {/* Bottom section */}
        <div className="absolute bottom-6 left-6 right-6">
          <div className="h-px bg-slate-200/80 mb-4" aria-hidden="true" />
          <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50/90 border border-slate-200/70">
            <div className="w-9 h-9 rounded-full bg-[var(--accent-soft-bg)] text-[var(--accent)] flex items-center justify-center shrink-0" aria-hidden="true">
              <span className="text-sm">👤</span>
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-slate-900 truncate">Guest User</p>
              <p className="text-xs text-slate-500">Demo Mode</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  )
}
