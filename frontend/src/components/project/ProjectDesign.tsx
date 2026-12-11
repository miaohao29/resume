/**
 * 项目详情页的方案设计区块：关键指标、设计决策、方案选型与实现明细。
 *
 * @author 苗灏
 * @email hao.miao@cumt.edu.cn
 */
import type { ProjectDesign as Design } from '../../types/content'

export function ProjectDesign({ design }: { design: Design }) {
  return (
    <section className="showcase design" aria-labelledby="design-title">
      <p className="eyebrow" id="design-title">
        {design.eyebrow ?? 'DESIGN'}
      </p>
      <h2>{design.heading}</h2>
      <p className="showcase-lead">{design.intro}</p>

      <div className="design-metrics">
        {design.metrics.map((metric) => (
          <div className="design-metric" key={metric.label}>
            <strong>{metric.value}</strong>
            <span>{metric.label}</span>
            <small>{metric.note}</small>
          </div>
        ))}
      </div>

      <h3 className="showcase-subhead">{design.decisionsHeading}</h3>
      <div className="showcase-modules">
        {design.cards.map((card, index) => (
          <article className="showcase-module" key={card.name}>
            <div className="showcase-module-head">
              <span className="showcase-module-index">{String(index + 1).padStart(2, '0')}</span>
              <h4>{card.name}</h4>
            </div>
            <p className="showcase-module-scope">{card.scope}</p>
            <p className="showcase-module-desc">{card.description}</p>
            <ul className="showcase-dimensions">
              {card.dimensions.map((dimension) => (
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
          <span className="showcase-details-title">{design.optionsHeading}</span>
          <small>{design.optionsSummary}</small>
        </summary>
        <div className="design-options">
          {design.options.map((option) => (
            <article
              className={`design-option${option.recommended ? ' is-recommended' : ''}`}
              key={option.id}
            >
              <span className="design-option-id">{option.id}</span>
              <div className="design-option-main">
                <h4>{option.name}</h4>
                <p>{option.approach}</p>
              </div>
              <p className="design-option-verdict">{option.verdict}</p>
              <span className="design-option-score">{option.score}</span>
            </article>
          ))}
        </div>
      </details>

      <details className="showcase-details">
        <summary>
          <span className="showcase-details-title">{design.implementationHeading}</span>
          <small>{design.implementationSummary}</small>
        </summary>
        <div className="showcase-groups">
          {design.groups.map((group) => (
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
          <span className="showcase-details-title">{design.risksHeading}</span>
          <small>{design.risksSummary}</small>
        </summary>
        <ul className="design-risks">
          {design.risks.map((risk, index) => (
            <li className="design-risk" key={risk.title}>
              <b>
                {String(index + 1).padStart(2, '0')} {risk.title}
              </b>
              <span>{risk.handling}</span>
            </li>
          ))}
        </ul>
      </details>
    </section>
  )
}
