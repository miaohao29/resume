/**
 * 具身智能全栈区块：以六段能力链路展示从感知到操作的完整闭环
 * @author 苗灏
 * @email hao.miao@cumt.edu.cn
 */
import type { CSSProperties } from 'react'
import type { Locale } from '../../types/content'
import { uiCopy } from '../../data/uiCopy'
import { fullStackStages } from '../../data/embodiedSkills'

export function FullStackSection({ locale }: { locale: Locale }) {
  const copy = uiCopy[locale].fullstack
  const stages = fullStackStages[locale]

  return (
    <section id="embodied-stack" className="section-shell fullstack-section" aria-labelledby="fullstack-title">
      <div className="section-heading" data-reveal>
        <div>
          <p className="eyebrow" id="fullstack-title">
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
