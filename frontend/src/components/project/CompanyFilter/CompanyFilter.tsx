/**
 * 项目经历公司筛选条：全部 / 各公司，沿用站点直角描边标签语言
 * @author 苗灏
 * @email hao.miao@cumt.edu.cn
 */
import type { Locale } from '../../../types/content'
import { uiCopy } from '../../../data/uiCopy'

export interface CompanyFilterItem {
  id: string
  label: string
  count: number
}

export function CompanyFilter({
  items,
  activeId,
  locale,
  onChange,
}: {
  items: CompanyFilterItem[]
  activeId: string
  locale: Locale
  onChange: (id: string) => void
}) {
  const copy = uiCopy[locale].projects

  return (
    <div className="company-filter" role="group" aria-label={copy.filterLabel}>
      {items.map((item) => {
        const active = item.id === activeId
        return (
          <button
            key={item.id}
            type="button"
            aria-pressed={active}
            className={active ? 'is-active' : undefined}
            onClick={() => onChange(item.id)}
          >
            <span>{item.label}</span>
            <b>{String(item.count).padStart(2, '0')}</b>
          </button>
        )
      })}
    </div>
  )
}
