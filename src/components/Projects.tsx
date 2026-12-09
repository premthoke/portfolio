import { ArrowUpRight } from 'lucide-react'
import { CONTACT_INFO, PROJECTS, type ProjectItem } from '../data/portfolio'

function ProjectOrbitalHeader({ project }: { project: ProjectItem }) {
  const accent = project.accent === 'crimson' ? '#e04856' : '#7ea8c8'
  const secondary = project.accent === 'crimson' ? '#7ea8c8' : '#e04856'

  return (
    <div
      style={{
        position: 'relative',
        height: '132px',
        borderBottom: '1px solid var(--border-hairline)',
        background: `radial-gradient(circle at 78% 50%, ${accent}20 0%, rgba(23,19,19,0.92) 72%)`,
        padding: '0.95rem 1.25rem',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        overflow: 'hidden',
      }}
    >
      {/* Geometric Orbital SVG */}
      <svg
        aria-hidden="true"
        viewBox="0 0 220 130"
        style={{
          position: 'absolute',
          right: -12,
          top: -8,
          width: 210,
          height: 130,
          opacity: 0.72,
          pointerEvents: 'none',
        }}
      >
        <circle cx="135" cy="65" r="48" stroke={accent} strokeOpacity="0.45" strokeWidth="1" fill="none" />
        <circle
          cx="135"
          cy="65"
          r="30"
          stroke={secondary}
          strokeOpacity="0.45"
          strokeDasharray="3 4"
          strokeWidth="1"
          fill="none"
        />
        <ellipse
          cx="135"
          cy="65"
          rx="68"
          ry="22"
          transform={`rotate(${Number(project.index) * 24 - 30} 135 65)`}
          stroke="#f2ece4"
          strokeOpacity="0.24"
          strokeWidth="1"
          fill="none"
        />
        <circle cx="135" cy="65" r="4.5" fill={accent} />
        <circle cx="183" cy="65" r="2.5" fill="#f2ece4" fillOpacity="0.85" />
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
          className="font-mono-label"
          style={{ fontSize: '0.7rem', fontWeight: 700, color: accent }}
        >
          PT / {project.index}
        </span>
        <span
          className="font-mono-label"
          style={{ fontSize: '0.66rem', color: 'var(--text-secondary)' }}
        >
          {project.category}
        </span>
      </div>

      <div
        className="font-mono-label"
        style={{
          position: 'relative',
          zIndex: 2,
          fontSize: '0.66rem',
          color: 'var(--text-muted)',
        }}
      >
        {project.subtitle}
      </div>
    </div>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="dossier-section">
      <div className="dossier-container">
        <div className="reveal-block">
          <div className="section-eyebrow">04 / PREM THOKE</div>
          <h2 className="section-heading">SELECTED WORK.</h2>
          <p className="section-sub">
            Projects spanning AI-powered media verification, developer assistants, location-aware
            travel, and adaptive learning.
          </p>
        </div>

        {/* 2x2 Project Grid */}
        <div
          className="reveal-block"
          style={{
            marginTop: '2.5rem',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '1.25rem',
          }}
        >
          {PROJECTS.map((project) => (
            <article
              key={project.index}
              className="dossier-card"
              style={{
                display: 'flex',
                flexDirection: 'column',
                overflow: 'hidden',
              }}
            >
              <ProjectOrbitalHeader project={project} />

              <div
                style={{
                  padding: '1.4rem 1.45rem 1.55rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.95rem',
                  flex: 1,
                }}
              >
                <h3
                  className="font-slab"
                  style={{
                    margin: 0,
                    fontSize: '1.24rem',
                    fontWeight: 700,
                    color: 'var(--text-primary)',
                  }}
                >
                  {project.title}
                </h3>

                <p
                  style={{
                    margin: 0,
                    fontSize: '0.92rem',
                    lineHeight: 1.65,
                    color: 'var(--text-secondary)',
                    flex: 1,
                  }}
                >
                  {project.description}
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                  {project.stack.map((tech) => (
                    <span key={tech} className="tag-chip">
                      {tech}
                    </span>
                  ))}
                </div>

                <div
                  style={{
                    paddingTop: '0.85rem',
                    borderTop: '1px solid var(--border-hairline)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <span
                    className="font-mono-label"
                    style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}
                  >
                    PROJECT {project.index}
                  </span>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="font-mono-label"
                    style={{
                      fontSize: '0.72rem',
                      color: 'var(--text-primary)',
                      textDecoration: 'none',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                    }}
                  >
                    View on GitHub <ArrowUpRight size={14} color="var(--accent-crimson)" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Source Bar */}
        <div
          className="dossier-card reveal-block"
          style={{
            marginTop: '1.5rem',
            padding: '1.15rem 1.45rem',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
          }}
        >
          <div>
            <div
              className="font-mono-label"
              style={{ fontSize: '0.7rem', color: 'var(--accent-ice)' }}
            >
              SOURCE &amp; MORE WORK
            </div>
            <div style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
              Explore repositories, experiments, and ongoing builds on GitHub.
            </div>
          </div>

          <a
            href={CONTACT_INFO.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-outline"
          >
            Visit GitHub <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </section>
  )
}
