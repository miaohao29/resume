import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import type { Locale, Profile } from '../../types/content'
import { uiCopy } from '../../data/uiCopy'

export function ContactSection({ profile, locale }: { profile: Profile; locale: Locale }) {
  const copy = uiCopy[locale].contact
  const [copied, setCopied] = useState(false)
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.contact.email)
      setCopied(true)
      window.clearTimeout(timer.current)
      timer.current = window.setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${profile.contact.email}`
    }
  }

  return (
    <section id="contact" className="contact section-shell" aria-labelledby="contact-title">
      <div className="contact-copy">
        <p className="eyebrow" id="contact-title">{copy.eyebrow}</p>
        <p className="section-subtitle">
          {copy.title}
          <span>{copy.accent}</span>
        </p>
      </div>

      <div className="contact-links">
        <div className="contact-row" data-reveal>
          <div>
            <small>{copy.email}</small>
            <a href={`mailto:${profile.contact.email}`}>
              <strong>{profile.contact.email}</strong>
            </a>
          </div>
          <button
            className={`copy-button${copied ? ' is-copied' : ''}`}
            onClick={copyEmail}
            aria-live="polite"
          >
            {copied ? copy.copied : copy.copy}
          </button>
        </div>

        <div className="contact-row" data-reveal style={{ '--i': 1 } as CSSProperties}>
          <div>
            <small>{copy.repo}</small>
            <a href={profile.contact.repository} target="_blank" rel="noreferrer">
              <strong>miaohao29 / resume</strong>
            </a>
          </div>
          <a
            className="copy-button"
            href={profile.contact.repository}
            target="_blank"
            rel="noreferrer"
          >
            {copy.open} ↗
          </a>
        </div>
      </div>
    </section>
  )
}
