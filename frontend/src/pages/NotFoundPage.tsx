/**
 * @author 苗灏
 * @email hao.miao@cumt.edu.cn
 */
import { Link } from 'react-router-dom'
import type { Locale } from '../types/content'
import { uiCopy } from '../data/uiCopy'

export function NotFoundPage({ locale }: { locale: Locale }) {
  const copy = uiCopy[locale].notFound

  return (
    <main id="main" className="empty section-shell">
      <p className="eyebrow">{copy.eyebrow}</p>
      <h1>404</h1>
      <p>
        {copy.headline} — {copy.body}
      </p>
      <Link to="/">{copy.action} ↗</Link>
    </main>
  )
}
