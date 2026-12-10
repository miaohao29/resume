import { useEffect, useState } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import type { Locale, Profile, Project } from '../types/content'
import { useLocale } from '../hooks/useLocale'
import { useReveal } from '../hooks/useReveal'
import { contentService } from '../services/contentService'
import { fallbackProfiles, fallbackProjects } from '../data/fallbackContent'
import { uiCopy } from '../data/uiCopy'
import { SiteHeader } from '../components/layout/SiteHeader'
import { SiteFooter } from '../components/layout/SiteFooter'
import { ScrollManager } from '../components/layout/ScrollManager'
import { HomePage } from '../pages/HomePage'
import { ProjectDetailPage } from '../pages/ProjectDetailPage'
import { NotFoundPage } from '../pages/NotFoundPage'

function AppContent() {
  const { locale, setLocale } = useLocale()
  const location = useLocation()
  const [profile, setProfile] = useState<Profile>(fallbackProfiles[locale])
  const [projects, setProjects] = useState<Project[]>(fallbackProjects[locale])

  useEffect(() => {
    setProfile(fallbackProfiles[locale])
    setProjects(fallbackProjects[locale])
    let active = true
    contentService
      .getProfile(locale)
      .then((data) => active && setProfile(data))
      .catch(() => {})
    contentService
      .getProjects(locale)
      .then((data) => active && setProjects(data))
      .catch(() => {})
    return () => {
      active = false
    }
  }, [locale])

  useEffect(() => {
    document.documentElement.lang = locale
    const meta = uiCopy[locale].meta
    document.title = meta.title
    const setMeta = (selector: string, value: string) => {
      document.querySelector(selector)?.setAttribute('content', value)
    }
    setMeta('meta[name="description"]', meta.description)
    setMeta('meta[property="og:title"]', meta.title)
    setMeta('meta[property="og:description"]', meta.description)
  }, [locale])

  useReveal(`${location.pathname}-${locale}`)

  return (
    <>
      <a className="skip-link" href="#main">
        {uiCopy[locale].common.skip}
      </a>
      <ScrollManager />
      <SiteHeader locale={locale} onLocale={setLocale} />
      <Routes>
        <Route
          path="/"
          element={<HomePage profile={profile} projects={projects} locale={locale} />}
        />
        <Route path="/projects/:projectId" element={<ProjectDetailPage locale={locale} />} />
        <Route path="*" element={<NotFoundPage locale={locale} />} />
      </Routes>
      <SiteFooter locale={locale} />
    </>
  )
}

export function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  )
}
