import { useCallback, useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ArrowRight, Sparkles } from 'lucide-react'

interface IntroOverlayProps {
  onDismiss: () => void
}

export default function IntroOverlay({ onDismiss }: IntroOverlayProps) {
  const overlayRef = useRef<HTMLDivElement>(null)
  const bgRef = useRef<HTMLImageElement>(null)
  const metaRef = useRef<HTMLDivElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)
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
      opacity: 0.94,
      duration: 0.68,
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
          { scale: 1.14, clipPath: 'inset(6% 3% 6% 3% round 18px)' },
          { scale: 1.02, clipPath: 'inset(0% 0% 0% 0% round 0px)', duration: 1.25, ease: 'power3.out' }
        )
      }
      const charEls = overlayRef.current?.querySelectorAll('.intro-char')
      if (charEls && charEls.length > 0) {
        gsap.fromTo(
          charEls,
          { yPercent: 110, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.68, stagger: 0.03, ease: 'power3.out', delay: 0.16 }
        )
      }
      if (metaRef.current) {
        gsap.fromTo(
          metaRef.current,
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55, ease: 'power2.out', delay: 0.35 }
        )
      }
      if (ctaRef.current) {
        gsap.fromTo(
          ctaRef.current,
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55, ease: 'power2.out', delay: 0.55 }
        )
      }
    }, overlayRef)

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose()
    }
    window.addEventListener('keydown', onKey)

    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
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
        backgroundColor: '#07080d',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: 'clamp(1.25rem, 4vw, 2.75rem)',
        overflow: 'hidden',
      }}
    >
      {/* Himalayan personal photo graded in spatial indigo-slate */}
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
          filter: 'saturate(0.72) contrast(1.08) brightness(0.42)',
          pointerEvents: 'none',
          userSelect: 'none',
        }}
      />

      {/* Indigo + Cyan Spatial Scrim */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at 75% 25%, rgba(99,102,241,0.28) 0%, transparent 50%), linear-gradient(180deg, rgba(7,8,13,0.82) 0%, rgba(7,8,13,0.34) 45%, rgba(7,8,13,0.95) 100%)',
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
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.7rem',
            padding: '0.45rem 0.9rem',
            borderRadius: '999px',
            background: 'rgba(13, 16, 24, 0.72)',
            border: '1px solid rgba(148, 163, 184, 0.2)',
            backdropFilter: 'blur(12px)',
          }}
        >
          <span className="font-display" style={{ fontWeight: 800, fontSize: '0.95rem' }}>
            prem<span style={{ color: 'var(--cyan)' }}>.</span>dev
          </span>
          <span
            className="font-mono-code hidden sm:inline"
            style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}
          >
            / 3D PORTFOLIO
          </span>
        </div>

        <button
          type="button"
          onClick={handleClose}
          className="btn-glass font-mono-code"
          style={{ padding: '0.5rem 0.95rem', fontSize: '0.72rem' }}
        >
          SKIP INTRO <ArrowRight size={13} />
        </button>
      </div>

      {/* Bottom Editorial Title & CTA */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          display: 'flex',
          flexDirection: 'column',
          gap: '1.25rem',
          maxWidth: '1220px',
          width: '100%',
          marginInline: 'auto',
        }}
      >
        <div ref={metaRef} style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.75rem' }}>
          <span className="section-pill">
            <Sparkles size={12} /> FULL-STACK &amp; AI ENGINEER
          </span>
          <span className="font-mono-code" style={{ fontSize: '0.74rem', color: 'var(--text-secondary)' }}>
            JAVA · SPRING BOOT · MERN · BLOCKCHAIN
          </span>
        </div>

        <h2
          className="font-display"
          style={{
            fontSize: 'clamp(2.8rem, 9.2vw, 7rem)',
            fontWeight: 800,
            lineHeight: 0.94,
            letterSpacing: '-0.03em',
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
          <span
            style={{
              display: 'inline-block',
              whiteSpace: 'nowrap',
              color: 'var(--cyan)',
            }}
          >
            {lastChars.map((ch, i) => (
              <span key={`l-${i}`} className="intro-char" style={{ display: 'inline-block' }}>
                {ch}
              </span>
            ))}
          </span>
        </h2>

        <div
          ref={ctaRef}
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1.2rem',
            paddingTop: '1.1rem',
            borderTop: '1px solid rgba(148,163,184,0.2)',
          }}
        >
          <button type="button" onClick={handleClose} className="btn-spatial">
            Enter 3D Experience <ArrowRight size={15} />
          </button>

          <div
            className="font-mono-code"
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '1.25rem',
              fontSize: '0.72rem',
              color: 'var(--text-secondary)',
            }}
          >
            <span>MUMBAI / NASHIK, IN</span>
            <span style={{ color: 'var(--cyan)' }}>HIMALAYAS · FIELD SHOT</span>
          </div>
        </div>
      </div>
    </div>
  )
}
