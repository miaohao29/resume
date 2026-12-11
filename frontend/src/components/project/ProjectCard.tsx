import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import type { Locale, Project } from '../../types/content'
import { uiCopy } from '../../data/uiCopy'

export function ProjectCard({
  project,
  index,
  locale,
}: {
  project: Project
  index: number
  locale: Locale
}) {
  const copy = uiCopy[locale].projects

  return (
    <Link
      to={`/projects/${project.id}`}
      className={`project-card project-${index}`}
      data-reveal
      style={{ '--i': index } as CSSProperties}
    >
      <div className="project-card-top">
        <span className="project-number">{String(index + 1).padStart(2, '0')}</span>
        <span className="project-labels">
          <span className="project-type">{project.type}</span>
          <span className="project-category">{project.category}</span>
        </span>
      </div>
      <h3>{project.title}</h3>
      <p className="project-brief">{project.background}</p>
      <div className="tags">
        {project.technologies.slice(0, 4).map((tech) => (
          <span key={tech}>{tech}</span>
        ))}
      </div>
      <div className="card-link">
        <span>{copy.explore}</span>
        <span>↗</span>
      </div>
    </Link>
  )
}
