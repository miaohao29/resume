/**
 * 全栈能力区块：以分阶段能力链路展示从输入到交付的完整闭环
 * @author 苗灏
 * @email hao.miao@cumt.edu.cn
 */
import type { CSSProperties } from 'react'
import type { FullStackStage, Locale } from '../../types/content'
import { uiCopy } from '../../data/uiCopy'

export function FullStackSection({
  id,
  copy,
  stages,
  locale,
}: {
  id: string
  copy: { eyebrow: string; title: string; accent: string }
  stages: FullStackStage[]
  locale: Locale
}) {
  const titleId = `${id}-title`

  return (
    <section id={id} className="section-shell fullstack-section" aria-labelledby={titleId}>
      <div className="section-heading" data-reveal>
        <div>
          <p className="eyebrow" id={titleId}>
            {copy.eyebrow}
          </p>
          <p className="section-subtitle">
            {copy.title}
            <span>{copy.accent}</span>
          </p>
        </div>
      </div>

      <ol className="fullstack-flow">
        {stages.map((stage, index) => (
          <li
            className="fullstack-stage"
            key={stage.index}
            data-reveal
            style={{ '--i': index } as CSSProperties}
          >
            <div className="fullstack-head">
              <small>{stage.index}</small>
              <h3>{stage.title}</h3>
            </div>
            <p className="fullstack-question">{stage.question}</p>
            <ul className="capability-tech" aria-label={`${stage.title} ${uiCopy[locale].capabilities.techStack}`}>
              {stage.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  )
}
