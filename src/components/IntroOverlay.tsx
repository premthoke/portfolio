import { useCallback, useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ArrowRight } from 'lucide-react'

interface IntroOverlayProps {
  onDismiss: () => void
}

export default function IntroOverlay({ onDismiss }: IntroOverlayProps) {
  const overlayRef = useRef<HTMLDivElement>(null)
  const bgRef = useRef<HTMLImageElement>(null)
  const metaRef = useRef<HTMLDivElement>(null)
  const ctaRef = useRef<HTMLButtonElement>(null)
  const exitingRef = useRef(false)

  const handleClose = useCallback(() => {
    if (exitingRef.current) return
    exitingRef.current = true
    if (!overlayRef.current) {
      onDismiss()
      return
    }
    gsap.to(overlayRef.current, {
      yPercent: -100,
      opacity: 0.92,
      duration: 0.7,
      ease: 'power3.inOut',
      onComplete: onDismiss,
    })
  }, [onDismiss])

  useEffect(() => {
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const ctx = gsap.context(() => {
      if (bgRef.current) {
        gsap.fromTo(
          bgRef.current,
          { scale: 1.14, clipPath: 'inset(8% 4% 8% 4%)' },
          { scale: 1.02, clipPath: 'inset(0% 0% 0% 0%)', duration: 1.35, ease: 'power3.out' }
        )
      }
      const charEls = overlayRef.current?.querySelectorAll('.intro-char')
      if (charEls && charEls.length > 0) {
        gsap.fromTo(
          charEls,
          { yPercent: 110, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.72, stagger: 0.032, ease: 'power3.out', delay: 0.2 }
        )
      }
      if (metaRef.current) {
        gsap.fromTo(
          metaRef.current,
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out', delay: 0.45 }
        )
      }
      if (ctaRef.current) {
        gsap.fromTo(
          ctaRef.current,
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out', delay: 0.65 }
        )
      }
    }, overlayRef)

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose()
    }
    window.addEventListener('keydown', handleKey)

    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', handleKey)
      ctx.revert()
    }
  }, [handleClose])

  const firstChars = 'PREM '.split('')
  const lastChars = 'THOKE.'.split('')

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-label="Portfolio introduction"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 100,
        backgroundColor: '#120e0e',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: 'clamp(1.25rem, 4vw, 2.75rem)',
        overflow: 'hidden',
      }}
    >
      {/* Himalayan personal backdrop */}
      <img
        ref={bgRef}
        src="/images/intro-himalayas.jpg"
        alt="Prem Dipak Thoke overlooking a Himalayan river valley"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center 35%',
          filter: 'grayscale(38%) contrast(1.08) brightness(0.46)',
          pointerEvents: 'none',
          userSelect: 'none',
        }}
      />

      {/* Editorial vignette & dark scrim */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(180deg, rgba(18,14,14,0.82) 0%, rgba(18,14,14,0.34) 44%, rgba(18,14,14,0.94) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Top Bar */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
          borderBottom: '1px solid rgba(242,236,228,0.14)',
          paddingBottom: '1rem',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <span
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: '1.15rem',
              letterSpacing: '0.06em',
              color: 'var(--text-primary)',
            }}
          >
            PT<span style={{ color: 'var(--accent-crimson)' }}>.</span>
          </span>
          <span
            className="font-mono-label hidden sm:inline"
            style={{ fontSize: '0.68rem', color: 'var(--text-secondary)' }}
          >
            INDEPENDENT DEVELOPER
          </span>
        </div>

        <button
          type="button"
          onClick={handleClose}
          className="font-mono-label"
          style={{
            background: 'rgba(23, 19, 19, 0.72)',
            border: '1px solid rgba(242,236,228,0.24)',
            color: 'var(--text-primary)',
            padding: '0.55rem 0.95rem',
            fontSize: '0.7rem',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.45rem',
            cursor: 'pointer',
          }}
        >
          SKIP INTRO <ArrowRight size={13} />
        </button>
      </div>

      {/* Bottom Editorial Title & Enter CTA */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          display: 'flex',
          flexDirection: 'column',
          gap: '1.35rem',
          maxWidth: '1200px',
          width: '100%',
          marginInline: 'auto',
        }}
      >
        <div ref={metaRef} style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.85rem' }}>
          <span
            className="font-mono-label"
            style={{
              fontSize: '0.72rem',
              color: 'var(--accent-ice)',
              padding: '0.28rem 0.6rem',
              border: '1px solid rgba(126,168,200,0.35)',
              background: 'rgba(23,19,19,0.72)',
            }}
          >
            SOFTWARE DEVELOPER
          </span>
          <span className="font-mono-label" style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>
            JAVA FULL-STACK · MERN · AI SYSTEMS
          </span>
        </div>

        <h2
          className="font-display"
          style={{
            fontSize: 'clamp(2.8rem, 9.5vw, 7.2rem)',
            fontWeight: 700,
            lineHeight: 0.94,
            letterSpacing: '-0.02em',
            margin: 0,
            overflow: 'hidden',
            color: 'var(--text-primary)',
          }}
        >
          <span style={{ display: 'inline-block', whiteSpace: 'nowrap' }}>
            {firstChars.map((ch, i) => (
              <span key={`f-${i}`} className="intro-char" style={{ display: 'inline-block' }}>
                {ch === ' ' ? '\u00A0' : ch}
              </span>
            ))}
          </span>
          <span style={{ display: 'inline-block', whiteSpace: 'nowrap', color: 'var(--accent-crimson)' }}>
            {lastChars.map((ch, i) => (
              <span key={`l-${i}`} className="intro-char" style={{ display: 'inline-block' }}>
                {ch}
              </span>
            ))}
          </span>
        </h2>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1.25rem',
            borderTop: '1px solid rgba(242,236,228,0.16)',
            paddingTop: '1.25rem',
          }}
        >
          <button ref={ctaRef} type="button" onClick={handleClose} className="btn-crimson">
            ENTER PORTFOLIO <ArrowRight size={14} />
          </button>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '1.5rem',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.68rem',
              letterSpacing: '0.14em',
              color: 'var(--text-secondary)',
              textTransform: 'uppercase',
            }}
          >
            <span>MUMBAI / NASHIK, INDIA</span>
            <span style={{ color: 'var(--accent-ice)' }}>FIELD NOTE N° 001 — THE HIMALAYAS</span>
          </div>
        </div>
      </div>
    </div>
  )
}
