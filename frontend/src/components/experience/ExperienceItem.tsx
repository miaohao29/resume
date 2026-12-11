/**
 * 单条工作经历条目：默认折叠工作详情，点击公司名后的“工作详情”展开/收起明细
 * @author 苗灏
 * @email hao.miao@cumt.edu.cn
 */
import { useState, type CSSProperties } from 'react'
import type { Locale, Profile } from '../../types/content'
import { uiCopy } from '../../data/uiCopy'

export function ExperienceItem({
  item,
  index,
  locale,
}: {
  item: Profile['experience'][number]
  index: number
  locale: Locale
}) {
  const [expanded, setExpanded] = useState(false)
  const copy = uiCopy[locale].experience

  return (
    <article
      data-reveal
      className={expanded ? 'is-expanded' : undefined}
      style={{ '--i': index } as CSSProperties}
    >
      <div className="timeline-index">{String(index + 1).padStart(2, '0')}</div>
      <div className="timeline-date">{item.period}</div>
      <div className="timeline-body">
        <h3>{item.role}</h3>
        <div className="timeline-meta">
          <p className="company">{item.company}</p>
          <button
            type="button"
            className="timeline-toggle"
            aria-expanded={expanded}
            onClick={() => setExpanded((value) => !value)}
          >
            {expanded ? copy.hideDetails : copy.details}
            <i aria-hidden="true">+</i>
          </button>
        </div>
        <p className="timeline-summary">{item.description}</p>
        <div className="timeline-details">
          <div className="timeline-details-inner">
            <ul className="timeline-duties">
              {item.details.map((detail) => (
                <li key={detail}>{detail}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </article>
  )
}
