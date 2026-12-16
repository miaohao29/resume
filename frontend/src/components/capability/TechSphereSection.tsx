/**
 * 独立技术球体区块：可作为首页新增区块展示全部算法与技术栈
 * @author 苗灏
 * @email hao.miao@cumt.edu.cn
 */
import type { Locale, Profile } from '../../types/content'
import { uiCopy } from '../../data/uiCopy'
import { TechSphere, collectSphereTags } from '../visual/TechSphere'

export function TechSphereSection({ profile, locale }: { profile: Profile; locale: Locale }) {
  const copy = uiCopy[locale].techSphere
  const tags = collectSphereTags(profile)

  return (
    <section
      id="tech-sphere"
      className="section-shell tech-sphere-section"
      aria-labelledby="tech-sphere-title"
    >
      <div className="section-heading" data-reveal>
        <div>
          <p className="eyebrow" id="tech-sphere-title">
            {copy.eyebrow}
          </p>
          <p className="section-subtitle">
            {copy.title}
            <span>{copy.accent}</span>
          </p>
        </div>
      </div>

      <div className="tech-sphere-stage" data-reveal>
        <TechSphere tags={tags} ariaLabel={copy.eyebrow} />
      </div>

      <div className="tech-sphere-meta">
        <span>
          {copy.count} / {tags.length}
        </span>
        <span>{copy.hint}</span>
      </div>
    </section>
  )
}
