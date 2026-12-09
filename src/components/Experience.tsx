import { Briefcase } from 'lucide-react'
import { EXPERIENCES } from '../data/portfolio'

export default function Experience() {
  return (
    <section id="experience" className="spatial-section">
      <div className="spatial-container">
        <div className="reveal-block">
          <span className="section-pill">
            <Briefcase size={12} /> Experience
          </span>
          <h2 className="section-heading">Built Through Production Internships.</h2>
          <p className="section-lead">
            Hands-on industry engineering across conversational AI workflows and native Android apps.
          </p>
        </div>

        <div
          className="reveal-block"
          style={{
            marginTop: '2.25rem',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '1.25rem',
          }}
        >
          {EXPERIENCES.map((exp) => (
            <article
              key={exp.index}
              className="glass-panel"
              style={{
                padding: '1.65rem 1.75rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '1rem',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.5rem',
                  borderBottom: '1px solid var(--border-subtle)',
                  paddingBottom: '0.85rem',
                }}
              >
                <span
                  className="font-mono-code"
                  style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--cyan)' }}
                >
                  {exp.period}
                </span>
                <span
                  className="tech-pill"
                  style={{ color: 'var(--indigo-bright)', borderColor: 'rgba(129,140,248,0.35)' }}
                >
                  {exp.location}
                </span>
              </div>

              <div>
                <h3
                  className="font-display"
                  style={{
                    margin: 0,
                    fontSize: '1.28rem',
                    fontWeight: 700,
                    color: 'var(--text-primary)',
                  }}
                >
                  {exp.role}
                </h3>
                <div
                  className="font-mono-code"
                  style={{
                    marginTop: '0.35rem',
                    fontSize: '0.82rem',
                    color: 'var(--indigo-bright)',
                  }}
                >
                  {exp.company}
                </div>
              </div>

              <ul
                style={{
                  margin: 0,
                  padding: 0,
                  listStyle: 'none',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.55rem',
                }}
              >
                {exp.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    style={{
                      display: 'flex',
                      gap: '0.65rem',
                      fontSize: '0.92rem',
                      lineHeight: 1.65,
                      color: 'var(--text-secondary)',
                    }}
                  >
                    <span
                      aria-hidden="true"
                      style={{ color: 'var(--cyan)', fontWeight: 700, flexShrink: 0 }}
                    >
                      ▸
                    </span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
