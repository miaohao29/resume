import type { Locale } from '../../types/content'
import { uiCopy } from '../../data/uiCopy'
import { useReducedMotion } from '../../hooks/useReducedMotion'

export function SiteFooter({ locale }: { locale: Locale }) {
  const copy = uiCopy[locale].footer
  const reduced = useReducedMotion()

  const backToTop = () => {
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })
  }

  return (
    <footer className="site-footer">
      <span>{copy.rights}</span>
      <span className="footer-tagline">{copy.tagline}</span>
      <button onClick={backToTop}>{copy.top} ↑</button>
    </footer>
  )
}
