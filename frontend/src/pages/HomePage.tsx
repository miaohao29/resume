import type { Locale, Profile, Project } from '../types/content'
import { HeroSection } from '../components/hero/HeroSection'
import { CapabilityMatrix } from '../components/capability/CapabilityMatrix'
import { FullStackSection } from '../components/capability/FullStackSection'
import { ExperienceTimeline } from '../components/experience/ExperienceTimeline'
import { ProjectLab } from '../components/project/ProjectLab'
import { EducationSection } from '../components/education/EducationSection'
import { ContactSection } from '../components/contact/ContactSection'
import { TechSphere, collectSphereTags } from '../components/visual/TechSphere'
import { fullStackStages, withEnhancedCoreGroups } from '../data/embodiedSkills'
import { riskFullStackStages } from '../data/riskSkills'
import { uiCopy } from '../data/uiCopy'

export function HomePage({
  profile,
  projects,
  locale,
}: {
  profile: Profile
  projects: Project[]
  locale: Locale
}) {
  const enhancedProfile = withEnhancedCoreGroups(profile, locale)
  const sphereTags = collectSphereTags(enhancedProfile)

  return (
    <main id="main">
      <HeroSection
        profile={enhancedProfile}
        locale={locale}
        visual={
          <TechSphere tags={sphereTags} ariaLabel={uiCopy[locale].techSphere.eyebrow} />
        }
      />
      <CapabilityMatrix profile={enhancedProfile} locale={locale} />
      <FullStackSection
        id="embodied-stack"
        copy={uiCopy[locale].fullstack}
        stages={fullStackStages[locale]}
        locale={locale}
      />
      <FullStackSection
        id="risk-stack"
        copy={uiCopy[locale].riskFullstack}
        stages={riskFullStackStages[locale]}
        locale={locale}
      />
      <ExperienceTimeline profile={profile} locale={locale} />
      <ProjectLab projects={projects} locale={locale} />
      <EducationSection profile={profile} locale={locale} />
      <ContactSection profile={profile} locale={locale} />
    </main>
  )
}
