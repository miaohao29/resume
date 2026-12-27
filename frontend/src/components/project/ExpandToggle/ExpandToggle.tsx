/**
 * 项目折叠开关：沿用「工作详情」折叠控件的 9px 等宽 + 旋转 45° 交互语言
 * @author 苗灏
 * @email hao.miao@cumt.edu.cn
 */
import type { Locale } from '../../../types/content'
import { uiCopy } from '../../../data/uiCopy'

export function ExpandToggle({
  expanded,
  remaining,
  locale,
  onToggle,
}: {
  expanded: boolean
  remaining: number
  locale: Locale
  onToggle: () => void
}) {
  const copy = uiCopy[locale].projects
  const label = expanded
    ? copy.collapse
    : copy.expandRemaining.replace('{count}', String(remaining))

  return (
    <button
      type="button"
      className={`project-expand${expanded ? ' is-expanded' : ''}`}
      aria-expanded={expanded}
      onClick={onToggle}
    >
      {label}
      <i aria-hidden="true">+</i>
    </button>
  )
}
