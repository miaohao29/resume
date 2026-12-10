import type { CSSProperties } from 'react'
import type { Locale, Profile } from '../../types/content'
import { uiCopy } from '../../data/uiCopy'

export function EducationSection({ profile, locale }: { profile: Profile; locale: Locale }) {
  const copy = uiCopy[locale].education

  return (
    <section id="education" className="section-shell education" aria-labelledby="education-title">
      <div className="section-heading" data-reveal>
        <div>
          <p className="eyebrow" id="education-title">{copy.eyebrow}</p>
          <p className="section-subtitle">
            {copy.title}
            <span>{copy.accent}</span>
          </p>
        </div>
      </div>

      <div className="education-grid">
        {profile.education.map((item, index) => (
          <article key={index} data-reveal style={{ '--i': index } as CSSProperties}>
            <span className="edu-period">{item.period}</span>
            <h3>{item.degree}</h3>
            <p>{item.school}</p>
            <small>{item.major}</small>
          </article>
        ))}
      </div>
    </section>
  )
}
