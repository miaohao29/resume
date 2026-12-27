/**
 * 项目筛选视图：不设分组头，直接以卡片网格展示筛选后的项目，同样默认展示前 4 张
 * @author 苗灏
 * @email hao.miao@cumt.edu.cn
 */
import { useState } from 'react'
import type { Locale, Project } from '../../../types/content'
import { ProjectCard } from '../ProjectCard'
import { ExpandToggle } from '../ExpandToggle/ExpandToggle'

const VISIBLE_LIMIT = 4

export function ProjectFilterView({ projects, locale }: { projects: Project[]; locale: Locale }) {
  const [expanded, setExpanded] = useState(false)
  const remaining = Math.max(projects.length - VISIBLE_LIMIT, 0)
  const visible = expanded ? projects : projects.slice(0, VISIBLE_LIMIT)

  return (
    <div className="project-filter-view">
      <div className="project-grid">
        {visible.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} locale={locale} />
        ))}
      </div>

      {remaining > 0 ? (
        <div className="project-expand-row">
          <ExpandToggle
            expanded={expanded}
            remaining={remaining}
            locale={locale}
            onToggle={() => setExpanded((value) => !value)}
          />
        </div>
      ) : null}
    </div>
  )
}
