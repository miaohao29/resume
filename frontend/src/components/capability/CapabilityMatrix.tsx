import type { CSSProperties } from 'react'
import type { Capability, Locale, Profile } from '../../types/content'
import { uiCopy } from '../../data/uiCopy'
import { TechSphere, collectSphereTags } from '../visual/TechSphere'

const pad = (value: number) => String(value).padStart(2, '0')

/** 核心能力在矩阵中的位置：算法与建模 */
const CORE_INDEX = 3

export function CapabilityMatrix({
  profile,
  locale,
  coreSphere = false,
}: {
  profile: Profile
  locale: Locale
  /** 核心卡片的明细替换为技术球体（预览/启用） */
  coreSphere?: boolean
}) {
  const copy = uiCopy[locale].capabilities
  const coreIndex = Math.min(CORE_INDEX, profile.capabilities.length - 1)
  const core = profile.capabilities[coreIndex]
  const rest = profile.capabilities
    .map((item, index) => ({ item, index }))
    .filter((entry) => entry.index !== coreIndex)
  // 核心卡片与最后一格交换显示顺序：核心卡片前置，原最后一格后置
  const leading = rest.slice(0, -1)
  const trailing = rest[rest.length - 1]

  const renderCard = (entry: { item: Capability; index: number }, position: number) => {
    const { item, index } = entry
    return (
      <article
        className="capability"
        key={item.name}
        data-reveal
        style={{ '--i': position } as CSSProperties}
      >
        <small>{pad(index + 1)}</small>
        <h3>{item.name}</h3>
        <ul className="capability-tech" aria-label={copy.techStack}>
          {(item.technologies ?? []).map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>
        <p>{index < coreIndex ? copy.pipelineTag : copy.productionTag}</p>
      </article>
    )
  }

  return (
    <section id="capabilities" className="section-shell" aria-labelledby="capabilities-title">
      <div className="section-heading" data-reveal>
        <div>
          <p className="eyebrow" id="capabilities-title">{copy.eyebrow}</p>
          <p className="section-subtitle">
            {copy.title}
            <span>{copy.accent}</span>
          </p>
        </div>
      </div>

      <div className="capability-grid">
        {leading.map((entry, position) => renderCard(entry, position))}
        <article
          className={`capability-core${coreSphere ? ' capability-core-sphere' : ''}`}
          data-reveal
          style={{ '--i': leading.length } as CSSProperties}
        >
          <div className="core-head">
            <small>
              {pad(coreIndex + 1)} / {copy.coreLabel}
            </small>
            <h3>{core.name}</h3>
          </div>
          <div className="core-side">
            {coreSphere ? (
              <div className="core-sphere">
                <TechSphere tags={collectSphereTags(profile)} ariaLabel={core.name} />
              </div>
            ) : core.groups ? (
              <div className="core-groups">
                {core.groups.map((group) => (
                  <div className="core-group" key={group.label}>
                    <small>{group.label}</small>
                    <ul className="capability-tech" aria-label={`${group.label} ${copy.techStack}`}>
                      {group.items.map((tech) => (
                        <li key={tech}>{tech}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            ) : (
              <ul className="capability-tech core-tech" aria-label={copy.techStack}>
                {(core.technologies ?? []).map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
            )}
          </div>
        </article>
        {trailing ? renderCard(trailing, rest.length) : null}
      </div>
    </section>
  )
}
