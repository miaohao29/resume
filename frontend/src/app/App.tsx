import { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { useLocale } from '../hooks/useLocale'
import { useReveal } from '../hooks/useReveal'
import { fallbackProfiles, fallbackProjects } from '../data/fallbackContent'
import { uiCopy } from '../data/uiCopy'
import { SiteHeader } from '../components/layout/SiteHeader'
import { SiteFooter } from '../components/layout/SiteFooter'
import { ScrollManager } from '../components/layout/ScrollManager'
import { HomePage } from '../pages/HomePage'
import { ProjectDetailPage } from '../pages/ProjectDetailPage'
import { NotFoundPage } from '../pages/NotFoundPage'
import { SphereDemoPage } from '../pages/SphereDemoPage'
import { CapabilityDemoPage } from '../pages/CapabilityDemoPage'

function AppContent() {
  const { locale, setLocale } = useLocale()
  const location = useLocation()
  const profile = fallbackProfiles[locale]
  const projects = fallbackProjects[locale]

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
        <Route
          path="/demo/sphere"
          element={<SphereDemoPage profile={profile} locale={locale} />}
        />
        <Route
          path="/demo/capability"
          element={<CapabilityDemoPage profile={profile} locale={locale} />}
        />
        <Route path="*" element={<NotFoundPage locale={locale} />} />
      </Routes>
      <SiteFooter locale={locale} />
    </>
  )
}

export function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <AppContent />
    </BrowserRouter>
  )
}
