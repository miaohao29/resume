import { Link, useParams } from 'react-router-dom'
import type { Locale } from '../types/content'
import { fallbackProjects } from '../data/fallbackContent'
import { uiCopy } from '../data/uiCopy'
import { useReveal } from '../hooks/useReveal'
import { ProjectDetail } from '../components/project/ProjectDetail'

export function ProjectDetailPage({ locale }: { locale: Locale }) {
  const { projectId } = useParams()
  const copy = uiCopy[locale].detail
  const project = projectId
    ? fallbackProjects[locale].find((item) => item.id === projectId)
    : undefined

  useReveal(`${projectId ?? 'none'}-${locale}`)

  if (!project) {
    return (
      <main id="main" className="empty section-shell">
        <p className="eyebrow">{copy.notFound}</p>
        <h1>404</h1>
        <p>{copy.notFound}</p>
        <Link to="/">{copy.returnHome} ↗</Link>
      </main>
    )
  }

  return <ProjectDetail project={project} locale={locale} />
}
