import type { Locale, Profile, Project } from '../types/content'
import { HeroSection } from '../components/hero/HeroSection'
import { CapabilityMatrix } from '../components/capability/CapabilityMatrix'
import { ExperienceTimeline } from '../components/experience/ExperienceTimeline'
import { ProjectLab } from '../components/project/ProjectLab'
import { EducationSection } from '../components/education/EducationSection'
import { ContactSection } from '../components/contact/ContactSection'

export function HomePage({
  profile,
  projects,
  locale,
}: {
  profile: Profile
  projects: Project[]
  locale: Locale
}) {
  return (
    <main id="main">
      <HeroSection profile={profile} locale={locale} />
      <CapabilityMatrix profile={profile} locale={locale} />
      <ExperienceTimeline profile={profile} locale={locale} />
      <ProjectLab projects={projects} locale={locale} />
      <EducationSection profile={profile} locale={locale} />
      <ContactSection profile={profile} locale={locale} />
    </main>
  )
}
