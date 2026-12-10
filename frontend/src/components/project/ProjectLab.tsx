import type { Locale, Project } from '../../types/content'
import { uiCopy } from '../../data/uiCopy'
import { ProjectCard } from './ProjectCard'

export function ProjectLab({ projects, locale }: { projects: Project[]; locale: Locale }) {
  const copy = uiCopy[locale].projects

  return (
    <section id="projects" className="section-shell" aria-labelledby="projects-title">
      <div className="section-heading" data-reveal>
        <div>
          <p className="eyebrow" id="projects-title">{copy.eyebrow}</p>
          <p className="section-subtitle">
            {copy.title}
            <span>{copy.accent}</span>
          </p>
        </div>
        <p className="section-intro">{copy.intro}</p>
      </div>

      <div className="project-grid">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} locale={locale} />
        ))}
      </div>
    </section>
  )
}
