import type { Locale, Profile } from '../../types/content'
import { uiCopy } from '../../data/uiCopy'
import { NetworkBackdrop } from '../visual/NetworkBackdrop'

export function HeroSection({
  profile,
  locale,
}: {
  profile: Profile
  locale: Locale
}) {
  const copy = uiCopy[locale].hero

  return (
    <section id="profile" className="hero section-shell">
      <NetworkBackdrop />
      <div className="hero-copy">
        <p className="eyebrow">{copy.eyebrow}</p>
        <h1>
          {locale === 'zh-CN' ? (
            <>
              <span className="name-zh">{profile.name['zh-CN']}</span>
              <span className="name-en">{profile.name['en-US']}</span>
            </>
          ) : (
            <span className="name-solo">{profile.name['en-US']}</span>
          )}
        </h1>
        <p className="hero-title">{profile.title}</p>
        <p className="hero-summary">{profile.summary}</p>
        <div className="hero-actions">
          <a className="button primary" href="#projects">
            {copy.projects}
            <span>↘</span>
          </a>
          <a className="button ghost" href="#contact">
            {copy.contact}
            <span>↗</span>
          </a>
        </div>
      </div>

      <div className="hero-console" aria-label={copy.live}>
        <div className="console-top">
          <span>{copy.live}</span>
          <span className="status">
            <i />
            {copy.online}
          </span>
        </div>
        <div className="console-stack">
          {copy.strengths.map((item, index) => (
            <article
              className={`console-layer${index === 1 ? ' is-active' : ''}`}
              key={item.tag}
            >
              <div className="layer-head">
                <span className="layer-index">{String(index + 1).padStart(2, '0')}</span>
                <h3>{item.title}</h3>
                <span className="layer-tag">{item.tag}</span>
              </div>
              <p>
                {item.items.map((tag) => (
                  <span className="layer-item" key={tag}>
                    {tag}
                  </span>
                ))}
              </p>
            </article>
          ))}
        </div>
        <div className="console-meta">
          <span>
            {copy.focusLabel} / {copy.focusValue}
          </span>
        </div>
      </div>
    </section>
  )
}
