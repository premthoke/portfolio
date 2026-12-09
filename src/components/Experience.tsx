import { EXPERIENCES } from '../data/portfolio'

export default function Experience() {
  return (
    <section id="experience" className="dossier-section">
      <div className="dossier-container">
        <div className="reveal-block">
          <div className="section-eyebrow">02 / PREM THOKE</div>
          <h2 className="section-heading">BUILT THROUGH EXPERIENCE.</h2>
          <p className="section-sub">
            Two internships across conversational AI automation and native Android engineering.
          </p>
        </div>

        <div
          className="reveal-block"
          style={{
            marginTop: '2.5rem',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '1.25rem',
          }}
        >
          {EXPERIENCES.map((exp) => (
            <article
              key={exp.index}
              className="dossier-card"
              style={{
                padding: '1.65rem 1.7rem',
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
                  borderBottom: '1px solid var(--border-hairline)',
                  paddingBottom: '0.85rem',
                }}
              >
                <span
                  className="font-mono-label"
                  style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--accent-crimson)' }}
                >
                  {exp.index} · {exp.period}
                </span>
                <span
                  className="font-mono-label"
                  style={{ fontSize: '0.68rem', color: 'var(--accent-ice)' }}
                >
                  {exp.location}
                </span>
              </div>

              <div>
                <h3
                  className="font-slab"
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
                  style={{
                    marginTop: '0.3rem',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.8rem',
                    color: 'var(--text-secondary)',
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
                      lineHeight: 1.6,
                      color: 'var(--text-secondary)',
                    }}
                  >
                    <span
                      aria-hidden="true"
                      style={{ color: 'var(--accent-crimson)', fontWeight: 700, flexShrink: 0 }}
                    >
                      —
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
