/**
 * 项目经历父容器：管理筛选单位状态并派生可见项目，筛选视图子容器自行管理展开状态
 * @author 苗灏
 * @email hao.miao@cumt.edu.cn
 */
import { useState } from 'react'
import type { Locale, Project } from '../../types/content'
import { uiCopy } from '../../data/uiCopy'
import { allCompaniesId, groupProjectsByCompany } from '../../data/companies'
import { CompanyFilter, type CompanyFilterItem } from './CompanyFilter/CompanyFilter'
import { ProjectFilterView } from './ProjectFilterView/ProjectFilterView'

export function ProjectLab({ projects, locale }: { projects: Project[]; locale: Locale }) {
  const copy = uiCopy[locale].projects
  const [activeCompany, setActiveCompany] = useState(allCompaniesId)

  const groups = groupProjectsByCompany(projects)
  const filterItems: CompanyFilterItem[] = [
    { id: allCompaniesId, label: copy.all, count: projects.length },
    ...groups.map(({ company, projects: items }) => ({
      id: company.id,
      label: company.short[locale],
      count: items.length,
    })),
  ]
  const activeGroup = groups.find((group) => group.company.id === activeCompany)
  const visibleProjects = activeGroup ? activeGroup.projects : projects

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
      </div>

      <CompanyFilter
        items={filterItems}
        activeId={activeCompany}
        locale={locale}
        onChange={setActiveCompany}
      />

      <ProjectFilterView key={activeCompany} projects={visibleProjects} locale={locale} />
    </section>
  )
}
