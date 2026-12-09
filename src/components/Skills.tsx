import { useState } from 'react'
import { Cpu } from 'lucide-react'
import { SKILL_CARDS, SKILL_CATEGORIES, type SkillCategory } from '../data/portfolio'

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<SkillCategory>('All')

  const visibleCards =
    activeCategory === 'All'
      ? SKILL_CARDS
      : SKILL_CARDS.filter((card) => card.category === activeCategory)

  return (
    <section id="skills" className="spatial-section">
      <div className="spatial-container">
        <div className="reveal-block">
          <span className="section-pill">
            <Cpu size={12} /> Tech Stack
          </span>
          <h2 className="section-heading">Tools, Frameworks &amp; CS Core.</h2>
          <p className="section-lead">
            Filter by layer to inspect the technologies and computer science foundations I build with.
          </p>
        </div>

        {/* Interactive Filter Pills */}
        <div
          role="group"
          aria-label="Filter skills by category"
          className="reveal-block"
          style={{
            marginTop: '1.75rem',
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.5rem',
          }}
        >
          {SKILL_CATEGORIES.map((category) => {
            const pressed = activeCategory === category
            return (
              <button
                key={category}
                type="button"
                aria-pressed={pressed}
                onClick={() => setActiveCategory(category)}
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.72rem',
                  padding: '0.5rem 0.95rem',
                  borderRadius: '999px',
                  border: pressed
                    ? '1px solid rgba(34,211,238,0.65)'
                    : '1px solid var(--border-subtle)',
                  background: pressed
                    ? 'linear-gradient(135deg, rgba(99,102,241,0.42), rgba(34,211,238,0.22))'
                    : 'var(--bg-glass)',
                  color: pressed ? '#ffffff' : 'var(--text-secondary)',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                }}
              >
                {category}
              </button>
            )
          })}
        </div>

        {/* Cards */}
        <div
          style={{
            marginTop: '1.75rem',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(265px, 1fr))',
            gap: '1rem',
          }}
        >
          {visibleCards.map((card) => (
            <article
              key={card.index}
              className="glass-panel"
              style={{
                padding: '1.4rem 1.45rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.85rem',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  borderBottom: '1px solid var(--border-subtle)',
                  paddingBottom: '0.65rem',
                }}
              >
                <span
                  className="font-mono-code"
                  style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--cyan)' }}
                >
                  {card.category}
                </span>
                <span
                  className="font-mono-code"
                  style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}
                >
                  {card.index}
                </span>
              </div>

              <div>
                <h3
                  className="font-display"
                  style={{
                    margin: 0,
                    fontSize: '1.12rem',
                    fontWeight: 700,
                    color: 'var(--text-primary)',
                  }}
                >
                  {card.title}
                </h3>
                <p
                  style={{
                    margin: '0.45rem 0 0',
                    fontSize: '0.86rem',
                    lineHeight: 1.55,
                    color: 'var(--text-secondary)',
                  }}
                >
                  {card.summary}
                </p>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.42rem', marginTop: 'auto' }}>
                {card.items.map((item) => (
                  <span key={item} className="tech-pill">
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
