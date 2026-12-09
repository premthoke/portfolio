import { useEffect, useState } from 'react'
import { ArrowUpRight, Command, Menu, X } from 'lucide-react'
import { NAV_ITEMS } from '../data/portfolio'

interface NavbarProps {
  onOpenCommand: () => void
}

export default function Navbar({ onOpenCommand }: NavbarProps) {
  const [activeId, setActiveId] = useState<string>('home')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const sections = NAV_ITEMS.map((n) => document.getElementById(n.id)).filter(
      (el): el is HTMLElement => el !== null
    )
    if (sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]) {
          setActiveId(visible[0].target.id)
        }
      },
      { rootMargin: '-28% 0px -55% 0px', threshold: [0.05, 0.25, 0.5] }
    )

    sections.forEach((sec) => observer.observe(sec))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  return (
    <>
      <header
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 60,
          backgroundColor: 'rgba(7, 8, 13, 0.84)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          borderBottom: '1px solid var(--border-subtle)',
        }}
      >
        <div
          className="spatial-container"
          style={{
            height: '68px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
          }}
        >
          {/* Brand */}
          <a
            href="#home"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.6rem',
              textDecoration: 'none',
              color: 'var(--text-primary)',
              flexShrink: 0,
            }}
          >
            <span
              style={{
                width: 32,
                height: 32,
                borderRadius: '10px',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'linear-gradient(135deg, rgba(99,102,241,0.28), rgba(34,211,238,0.18))',
                border: '1px solid rgba(129,140,248,0.45)',
                fontFamily: 'var(--font-display)',
                fontWeight: 800,
                fontSize: '0.82rem',
              }}
            >
              P<span style={{ color: 'var(--cyan)' }}>T</span>
            </span>
            <span
              className="font-display"
              style={{ fontWeight: 700, fontSize: '1.02rem', whiteSpace: 'nowrap' }}
            >
              prem<span style={{ color: 'var(--cyan)' }}>.</span>dev
            </span>
          </a>

          {/* Desktop Nav Pill */}
          <nav
            aria-label="Main navigation"
            className="hidden lg:flex items-center gap-1"
            style={{
              padding: '0.3rem 0.4rem',
              borderRadius: '999px',
              background: 'rgba(16, 20, 32, 0.7)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id
              return (
                <a
                  key={item.id}
                  href={item.href}
                  style={{
                    padding: '0.38rem 0.8rem',
                    borderRadius: '999px',
                    textDecoration: 'none',
                    fontSize: '0.8rem',
                    fontWeight: isActive ? 600 : 500,
                    color: isActive ? '#ffffff' : 'var(--text-muted)',
                    background: isActive
                      ? 'linear-gradient(135deg, rgba(99,102,241,0.32), rgba(34,211,238,0.22))'
                      : 'transparent',
                    border: isActive ? '1px solid rgba(129,140,248,0.45)' : '1px solid transparent',
                    transition: 'all 0.2s ease',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {item.label}
                </a>
              )
            })}
          </nav>

          {/* Actions: ⌘K + Let's Talk + Mobile Menu */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <button
              type="button"
              onClick={onOpenCommand}
              aria-label="Open command palette"
              className="btn-glass hidden md:inline-flex font-mono-code"
              style={{
                padding: '0.46rem 0.78rem',
                borderRadius: '10px',
                fontSize: '0.74rem',
                color: 'var(--text-secondary)',
              }}
            >
              <Command size={13} color="var(--cyan)" /> K
            </button>

            <a
              href="#contact"
              className="btn-spatial hidden sm:inline-flex"
              style={{ padding: '0.52rem 1rem', borderRadius: '10px', fontSize: '0.8rem', whiteSpace: 'nowrap' }}
            >
              Let&apos;s talk <ArrowUpRight size={14} />
            </a>

            <button
              type="button"
              className="inline-flex lg:hidden items-center justify-center"
              aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setMenuOpen((o) => !o)}
              style={{
                width: 40,
                height: 40,
                borderRadius: '10px',
                background: 'rgba(16, 20, 32, 0.85)',
                border: '1px solid var(--border-subtle)',
                color: 'var(--text-primary)',
                cursor: 'pointer',
              }}
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      {/* Solid opaque mobile drawer rendered outside <header> */}
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          style={{
            position: 'fixed',
            top: '68px',
            left: 0,
            right: 0,
            bottom: 0,
            zIndex: 59,
            backgroundColor: '#07080d',
            borderTop: '1px solid var(--border-subtle)',
            padding: '1.5rem 1.5rem 2.25rem',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            overflowY: 'auto',
          }}
        >
          <nav aria-label="Mobile navigation" style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0.9rem 1rem',
                    borderRadius: '12px',
                    textDecoration: 'none',
                    color: isActive ? '#ffffff' : 'var(--text-secondary)',
                    background: isActive ? 'rgba(99, 102, 241, 0.16)' : 'transparent',
                    border: isActive ? '1px solid rgba(129,140,248,0.35)' : '1px solid transparent',
                  }}
                >
                  <span className="font-display" style={{ fontSize: '1.15rem', fontWeight: 700 }}>
                    {item.label}
                  </span>
                  <ArrowUpRight size={16} color="var(--cyan)" />
                </a>
              )
            })}
          </nav>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', paddingTop: '1.5rem' }}>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false)
                onOpenCommand()
              }}
              className="btn-glass"
              style={{ width: '100%' }}
            >
              <Command size={15} color="var(--cyan)" /> Quick Command Palette
            </button>
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="btn-spatial"
              style={{ width: '100%' }}
            >
              Let&apos;s talk <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      )}
    </>
  )
}
