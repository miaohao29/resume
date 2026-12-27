import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import type { Locale, Project } from '../../types/content'
import { uiCopy } from '../../data/uiCopy'
import { projectShowcases } from '../../data/projectShowcases'
import { projectDesigns } from '../../data/projectDesigns'
import { ProjectShowcase } from './ProjectShowcase'
import { ProjectDesign } from './ProjectDesign'

export function ProjectDetail({ project, locale }: { project: Project; locale: Locale }) {
  const copy = uiCopy[locale].detail
  const showcase = projectShowcases[locale][project.id]
  const design = projectDesigns[locale][project.id]
  const floatingBackRef = useRef<HTMLAnchorElement>(null)

  // 页脚进入视口时抬高悬浮返回按钮，避免与页脚「回到顶部」重叠
  useEffect(() => {
    const link = floatingBackRef.current
    const footer = document.querySelector('.site-footer')
    if (!link || !footer) return

    const update = () => {
      const overlap = window.innerHeight - footer.getBoundingClientRect().top
      link.style.setProperty('--lift', `${overlap > 0 ? overlap + 12 : 0}px`)
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [project.id])

  return (
    <main id="main" className="detail section-shell">
      <div className="detail-hero">
        <p className="eyebrow">
          {copy.projectLabel} / {project.id.toUpperCase()}
        </p>
        <div className="detail-meta">
          <span className="chip">{project.type}</span>
          <span className="chip">{project.category}</span>
          <span className="chip status-chip">● {copy.status}</span>
        </div>
        <h1>{project.title}</h1>
        <p>{project.background}</p>
      </div>

      {showcase ? <ProjectShowcase showcase={showcase} locale={locale} /> : null}
      {design ? <ProjectDesign design={design} /> : null}

      <div className="detail-grid">
        <section className="detail-main" data-reveal>
          {project.backgroundDetail?.length ? (
            <>
              <h2>{copy.background}</h2>
              <div className="detail-paragraphs">
                {project.backgroundDetail.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </>
          ) : null}

          <h2>{copy.problem}</h2>
          <p>{project.problem}</p>

          <h2>{copy.highlights}</h2>
          <ul className="detail-list">
            {project.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <h2>{copy.outcomes}</h2>
          <ul className="detail-list">
            {project.outcomes.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <aside className="detail-aside" data-reveal>
          <div className="detail-block">
            <small>{copy.stack}</small>
            <div className="tags">
              {project.technologies.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>
          </div>

          <div className="detail-block">
            <small>{copy.architecture}</small>
            <ol className="architecture">
              {project.architecture.map((step, index) => (
                <li key={step}>
                  <b>{String(index + 1).padStart(2, '0')}</b>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="detail-block">
            <small>{copy.responsibilities}</small>
            <ul className="detail-list">
              {project.responsibilities.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </aside>
      </div>

      <Link ref={floatingBackRef} className="back-link back-link-floating" to="/#projects">
        ← {copy.back}
      </Link>
    </main>
  )
}
