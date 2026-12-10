/**
 * 单条工作经历条目：默认折叠工作内容，悬停或键盘聚焦时平滑展开
 * @author 苗灏
 * @email hao.miao@cumt.edu.cn
 */
import type { CSSProperties } from 'react'
import type { Profile } from '../../types/content'

export function ExperienceItem({
  item,
  index,
}: {
  item: Profile['experience'][number]
  index: number
}) {
  return (
    <article tabIndex={0} data-reveal style={{ '--i': index } as CSSProperties}>
      <div className="timeline-index">{String(index + 1).padStart(2, '0')}</div>
      <div className="timeline-date">{item.period}</div>
      <div className="timeline-body">
        <h3>{item.role}</h3>
        <div className="timeline-meta">
          <p className="company">{item.company}</p>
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
