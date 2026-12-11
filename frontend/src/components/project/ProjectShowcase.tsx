import { useState } from 'react'
import type { Locale, ProjectShowcase as Showcase } from '../../types/content'
import { uiCopy } from '../../data/uiCopy'

export function ProjectShowcase({ showcase, locale }: { showcase: Showcase; locale: Locale }) {
  const copy = uiCopy[locale].detail
  const [activeId, setActiveId] = useState(showcase.shots[0].id)
  const active = showcase.shots.find((shot) => shot.id === activeId) ?? showcase.shots[0]
  const featureCount = showcase.groups.reduce((total, group) => total + group.features.length, 0)

  return (
    <section className="showcase" aria-labelledby="showcase-title">
      <p className="eyebrow" id="showcase-title">
        {showcase.eyebrow ?? copy.showcaseEyebrow}
      </p>
      <h2>{showcase.heading ?? copy.showcase}</h2>
      <p className="showcase-lead">{showcase.intro}</p>

      <div className="showcase-frame">
        <div className="showcase-frame-bar">
          <span className="window-dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="showcase-frame-title">{active.label}</span>
          <a className="showcase-open" href={active.src} target="_blank" rel="noreferrer">
            {copy.showcaseOpen} ↗
          </a>
        </div>
        <a className="showcase-stage" href={active.src} target="_blank" rel="noreferrer">
          <img key={active.id} src={active.src} alt={active.caption} />
        </a>
        <p className="showcase-caption">{active.caption}</p>
      </div>

      <div className="showcase-thumbs" role="group" aria-label={copy.showcaseHint}>
        {showcase.shots.map((shot) => (
          <button
            key={shot.id}
            type="button"
            aria-pressed={shot.id === active.id}
            className={`showcase-thumb${shot.id === active.id ? ' is-active' : ''}`}
            onClick={() => setActiveId(shot.id)}
          >
            <img src={shot.thumb} alt="" loading="lazy" />
            <span>{shot.label}</span>
          </button>
        ))}
      </div>

      <h3 className="showcase-subhead">{showcase.modulesHeading ?? copy.showcaseModules}</h3>
      <div className="showcase-modules">
        {showcase.modules.map((item, index) => (
          <article className="showcase-module" key={item.name}>
            <div className="showcase-module-head">
              <span className="showcase-module-index">{String(index + 1).padStart(2, '0')}</span>
              <h4>{item.name}</h4>
            </div>
            <p className="showcase-module-scope">{item.scope}</p>
            <p className="showcase-module-desc">{item.description}</p>
            <ul className="showcase-dimensions">
              {item.dimensions.map((dimension) => (
                <li key={dimension.label}>
                  <b>{dimension.label}</b>
                  <span>{dimension.text}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <details className="showcase-details">
        <summary>
          <span className="showcase-details-title">{copy.showcaseFeatures}</span>
          <small>
            {showcase.groups.length} {copy.showcaseGroupUnit} · {featureCount} {copy.showcaseFeatureUnit}
          </small>
        </summary>
        <div className="showcase-groups">
          {showcase.groups.map((group) => (
            <section className="showcase-group" key={group.name}>
              <header>
                <h4>{group.name}</h4>
                <p>{group.summary}</p>
              </header>
              <div className="showcase-feature-grid">
                {group.features.map((feature) => (
                  <article className="showcase-feature" key={feature.name}>
                    <h5>{feature.name}</h5>
                    <p>{feature.description}</p>
                    <div className="tags">
                      {feature.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
      </details>

      <details className="showcase-details">
        <summary>
          <span className="showcase-details-title">{copy.showcaseWorkflows}</span>
          <small>
            {showcase.workflows.length} {copy.showcaseWorkflowUnit}
          </small>
        </summary>
        <div className="showcase-workflows">
          {showcase.workflows.map((workflow) => (
            <article className="showcase-workflow" key={workflow.name}>
              <h4>{workflow.name}</h4>
              <ol>
                {workflow.steps.map((step, index) => (
                  <li key={step.title}>
                    <b>{String(index + 1).padStart(2, '0')}</b>
                    <div>
                      <h5>{step.title}</h5>
                      <p>{step.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </article>
          ))}
        </div>
      </details>
    </section>
  )
}
