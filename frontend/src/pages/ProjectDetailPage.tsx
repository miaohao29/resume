import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import type { Locale, Project } from '../types/content'
import { contentService } from '../services/contentService'
import { fallbackProjects } from '../data/fallbackContent'
import { uiCopy } from '../data/uiCopy'
import { useReveal } from '../hooks/useReveal'
import { ProjectDetail } from '../components/project/ProjectDetail'

type Status = 'loading' | 'ready' | 'missing'

function DetailSkeleton({ locale }: { locale: Locale }) {
  const copy = uiCopy[locale].detail
  return (
    <main id="main" className="detail section-shell detail-skeleton" aria-busy="true">
      <p className="eyebrow">{copy.loading}</p>
      <div className="skeleton skeleton-title" />
      <div className="skeleton skeleton-line" />
      <div className="skeleton skeleton-line short" />
    </main>
  )
}

export function ProjectDetailPage({ locale }: { locale: Locale }) {
  const { projectId } = useParams()
  const [project, setProject] = useState<Project>()
  const [status, setStatus] = useState<Status>('loading')
  const copy = uiCopy[locale].detail

  useEffect(() => {
    if (!projectId) {
      setStatus('missing')
      return
    }
    let active = true
    setProject(undefined)
    setStatus('loading')

    contentService
      .getProject(projectId, locale)
      .then((data) => {
        if (!active) return
        setProject(data)
        setStatus('ready')
      })
      .catch(() => {
        if (!active) return
        const fallback = fallbackProjects[locale].find((item) => item.id === projectId)
        if (fallback) {
          setProject(fallback)
          setStatus('ready')
        } else {
          setStatus('missing')
        }
      })

    return () => {
      active = false
    }
  }, [projectId, locale])

  useReveal(`${projectId ?? 'none'}-${locale}-${status}`)

  if (status === 'loading' || (status === 'ready' && !project)) {
    return <DetailSkeleton locale={locale} />
  }

  if (status === 'missing' || !project) {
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
