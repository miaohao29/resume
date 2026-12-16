/**
 * 区块滚动定位工具
 * @author 苗灏
 * @email hao.miao@cumt.edu.cn
 */

/** 区块内容顶部与吸顶导航之间的间距（px） */
const SECTION_GAP = 40

/**
 * 滚动到指定区块，使区块内首个可见内容停在吸顶导航下方 SECTION_GAP 处。
 * 通过计算区块自身的 padding-top 抵消内边距，而非直接对齐区块盒模型顶部。
 */
export function scrollToSection(id: string, behavior: ScrollBehavior = 'smooth') {
  const target = document.getElementById(id)
  if (!target) return
  const header = document.querySelector<HTMLElement>('.site-header')
  const headerHeight = header?.offsetHeight ?? 0
  const paddingTop = parseFloat(getComputedStyle(target).paddingTop) || 0
  const top =
    target.getBoundingClientRect().top +
    window.scrollY +
    paddingTop -
    headerHeight -
    SECTION_GAP
  window.scrollTo({ top: Math.max(0, top), behavior })
}
