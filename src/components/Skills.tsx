import { useState } from 'react'
import { SKILL_CARDS, SKILL_CATEGORIES, type SkillCategory } from '../data/portfolio'

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<SkillCategory>('All')

  const visibleCards =
    activeCategory === 'All'
      ? SKILL_CARDS
      : SKILL_CARDS.filter((card) => card.category === activeCategory)

  return (
    <section id="skills" className="dossier-section">
      <div className="dossier-container">
        <div className="reveal-block">
          <div className="section-eyebrow">03 / PREM THOKE</div>
          <h2 className="section-heading">MY TECH STACK.</h2>
          <p className="section-sub">
            Languages, frameworks, cloud platforms, and core computer science fundamentals I build with.
          </p>
        </div>

        {/* Interactive Filter Group */}
        <div
          role="group"
          aria-label="Filter skills by category"
          className="reveal-block"
          style={{
            marginTop: '1.85rem',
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
                  fontSize: '0.7rem',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  padding: '0.5rem 0.9rem',
                  border: pressed
                    ? '1px solid var(--accent-crimson)'
                    : '1px solid var(--border-hairline)',
                  background: pressed ? 'var(--accent-crimson-deep)' : 'var(--bg-card)',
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

        {/* Skill Cards Grid */}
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
              className="dossier-card"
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
                  borderBottom: '1px solid var(--border-hairline)',
                  paddingBottom: '0.65rem',
                }}
              >
                <span
                  className="font-mono-label"
                  style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--accent-crimson)' }}
                >
                  {card.index}
                </span>
                <span
                  className="font-mono-label"
                  style={{ fontSize: '0.66rem', color: 'var(--accent-ice)' }}
                >
                  {card.category}
                </span>
              </div>

              <div>
                <h3
                  className="font-slab"
                  style={{
                    margin: 0,
                    fontSize: '1.1rem',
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
                  <span key={item} className="tag-chip">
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
