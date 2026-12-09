import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowUpRight, Layers } from 'lucide-react'
import { CONTACT_INFO, PROJECTS, type ProjectItem } from '../data/portfolio'

gsap.registerPlugin(ScrollTrigger)

function ProjectVisualHeader({ project }: { project: ProjectItem }) {
  const isIndigo = project.accent === 'ice'
  const primary = isIndigo ? '#818cf8' : '#22d3ee'
  const secondary = isIndigo ? '#22d3ee' : '#6366f1'

  return (
    <div
      style={{
        position: 'relative',
        height: '150px',
        borderBottom: '1px solid var(--border-subtle)',
        background: `radial-gradient(circle at 80% 35%, ${primary}28 0%, rgba(11,14,24,0.92) 72%)`,
        padding: '1.1rem 1.35rem',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        overflow: 'hidden',
      }}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 240 140"
        style={{
          position: 'absolute',
          right: -10,
          top: -8,
          width: 220,
          height: 140,
          opacity: 0.78,
          pointerEvents: 'none',
        }}
      >
        <circle cx="150" cy="70" r="52" stroke={primary} strokeOpacity="0.4" strokeWidth="1" fill="none" />
        <circle
          cx="150"
          cy="70"
          r="34"
          stroke={secondary}
          strokeOpacity="0.55"
          strokeDasharray="4 4"
          strokeWidth="1"
          fill="none"
        />
        <ellipse
          cx="150"
          cy="70"
          rx="72"
          ry="24"
          transform={`rotate(${Number(project.index) * 26 - 24} 150 70)`}
          stroke="#f8fafc"
          strokeOpacity="0.22"
          strokeWidth="1"
          fill="none"
        />
        <circle cx="150" cy="70" r="5" fill={primary} />
        <circle cx="202" cy="70" r="3" fill={secondary} />
      </svg>

      <div
        style={{
          position: 'relative',
          zIndex: 2,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <span
          className="font-mono-code"
          style={{
            fontSize: '0.74rem',
            fontWeight: 700,
            color: primary,
            padding: '0.24rem 0.6rem',
            borderRadius: '999px',
            background: 'rgba(7,8,13,0.72)',
            border: `1px solid ${primary}44`,
          }}
        >
          {project.index} · {project.category}
        </span>
      </div>

      <div
        className="font-mono-code"
        style={{ position: 'relative', zIndex: 2, fontSize: '0.72rem', color: 'var(--text-secondary)' }}
      >
        {project.subtitle}
      </div>
    </div>
  )
}

export default function Projects() {
  const stageRef = useRef<HTMLDivElement>(null)
  const viewportRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const [scrollRatio, setScrollRatio] = useState(0)

  useEffect(() => {
    const stage = stageRef.current
    const viewport = viewportRef.current
    const track = trackRef.current
    if (!stage || !viewport || !track) return

    const mm = gsap.matchMedia()

    mm.add('(min-width: 1024px)', () => {
      const getDistance = () => Math.max(0, track.scrollWidth - viewport.clientWidth)

      const tween = gsap.to(track, {
        x: () => -getDistance(),
        ease: 'none',
        scrollTrigger: {
          trigger: stage,
          pin: true,
          scrub: 0.7,
          start: 'top 76px',
          end: () => `+=${Math.max(900, getDistance() + 260)}`,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            setScrollRatio(self.progress)
          },
        },
      })

      return () => {
        tween.scrollTrigger?.kill()
        tween.kill()
        gsap.set(track, { clearProps: 'x' })
      }
    })

    return () => {
      mm.revert()
    }
  }, [])

  return (
    <section id="projects" className="spatial-section">
      <div ref={stageRef}>
        <div className="spatial-container">
          {/* Header + Desktop Horizontal Scroll Progress */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              gap: '1.25rem',
            }}
          >
            <div>
              <span className="section-pill">
                <Layers size={12} /> Selected Work
              </span>
              <h2 className="section-heading">Featured Engineering Projects.</h2>
              <p className="section-lead">
                Systems built across AI media verification, multi-LLM coding assistants, smart
                travel, and adaptive learning.
              </p>
            </div>

            <div className="hidden lg:flex flex-col items-end gap-2" style={{ minWidth: 230 }}>
              <div
                className="font-mono-code"
                style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}
              >
                SCROLL TO GLIDE ·{' '}
                <span style={{ color: 'var(--cyan)' }}>
                  {Math.round(scrollRatio * 100)}%
                </span>
              </div>
              <div
                style={{
                  width: 220,
                  height: 4,
                  borderRadius: 999,
                  background: 'rgba(148,163,184,0.16)',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    width: '100%',
                    height: '100%',
                    background: 'linear-gradient(90deg, var(--indigo), var(--cyan))',
                    transformOrigin: 'left center',
                    transform: `scaleX(${Math.max(0.08, scrollRatio)})`,
                  }}
                />
              </div>
            </div>
          </div>

          {/* Horizontal Viewport (Desktop) / Vertical Stack (Mobile/Tablet) */}
          <div
            ref={viewportRef}
            style={{
              marginTop: '2.25rem',
              overflow: 'hidden',
            }}
          >
            <div ref={trackRef} className="projects-track">
              {PROJECTS.map((project) => (
                <article
                  key={project.index}
                  className="glass-panel project-slide"
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    overflow: 'hidden',
                  }}
                >
                  <ProjectVisualHeader project={project} />

                  <div
                    style={{
                      padding: '1.45rem 1.5rem 1.6rem',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '1rem',
                      flex: 1,
                    }}
                  >
                    <h3
                      className="font-display"
                      style={{
                        margin: 0,
                        fontSize: '1.35rem',
                        fontWeight: 700,
                        color: 'var(--text-primary)',
                      }}
                    >
                      {project.title}
                    </h3>

                    <p
                      style={{
                        margin: 0,
                        fontSize: '0.93rem',
                        lineHeight: 1.68,
                        color: 'var(--text-secondary)',
                        flex: 1,
                      }}
                    >
                      {project.description}
                    </p>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                      {project.stack.map((tech) => (
                        <span key={tech} className="tech-pill">
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div
                      style={{
                        paddingTop: '0.9rem',
                        borderTop: '1px solid var(--border-subtle)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                      }}
                    >
                      <span
                        className="font-mono-code"
                        style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}
                      >
                        CASE {project.index}
                      </span>
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-glass"
                        style={{ padding: '0.45rem 0.9rem', borderRadius: '10px', fontSize: '0.78rem' }}
                      >
                        View on GitHub <ArrowUpRight size={14} color="var(--cyan)" />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* GitHub CTA bar */}
          <div
            className="glass-panel"
            style={{
              marginTop: '1.5rem',
              padding: '1.1rem 1.45rem',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1rem',
            }}
          >
            <div>
              <div
                className="font-mono-code"
                style={{ fontSize: '0.72rem', color: 'var(--cyan)' }}
              >
                MORE REPOSITORIES
              </div>
              <div style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', marginTop: '0.15rem' }}>
                Explore all open-source builds, experiments, and coursework on GitHub.
              </div>
            </div>

            <a
              href={CONTACT_INFO.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-glass"
            >
              github.com/premthoke <ArrowUpRight size={15} color="var(--cyan)" />
            </a>
          </div>
        </div>
      </div>

      <style>{`
        .projects-track {
          display: flex;
          gap: 1.35rem;
          will-change: transform;
        }
        .project-slide {
          flex: 0 0 min(470px, 78vw);
          min-height: 430px;
        }
        @media (max-width: 1023px) {
          .projects-track {
            display: grid;
            grid-template-columns: 1fr;
            gap: 1.25rem;
          }
          .project-slide {
            flex: initial;
            min-height: auto;
          }
        }
      `}</style>
    </section>
  )
}
