import type { Locale, Profile } from '../../types/content'
import { uiCopy } from '../../data/uiCopy'
import { ExperienceItem } from './ExperienceItem'

export function ExperienceTimeline({ profile, locale }: { profile: Profile; locale: Locale }) {
  const copy = uiCopy[locale].experience

  return (
    <section id="experience" className="section-shell" aria-labelledby="experience-title">
      <div className="section-heading" data-reveal>
        <div>
          <p className="eyebrow" id="experience-title">{copy.eyebrow}</p>
          <p className="section-subtitle">
            {copy.title}
            <span>{copy.accent}</span>
          </p>
        </div>
      </div>

      <div className="timeline">
        {profile.experience.map((item, index) => (
          <ExperienceItem key={index} item={item} index={index} locale={locale} />
        ))}
      </div>
    </section>
  )
}
