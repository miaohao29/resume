/**
 * @author 苗灏
 * @email hao.miao@cumt.edu.cn
 */
import { useEffect } from 'react'
import { useReducedMotion } from './useReducedMotion'

/** 为带有 data-reveal 的元素添加进入视口后的渐入状态，并自动接管后续新增节点 */
export function useReveal(key: string) {
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced) {
      const markAll = () =>
        document
          .querySelectorAll<HTMLElement>('[data-reveal]')
          .forEach((node) => node.classList.add('is-revealed'))
      markAll()
      const observer = new MutationObserver(markAll)
      observer.observe(document.body, { childList: true, subtree: true })
      return () => observer.disconnect()
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed')
            observer.unobserve(entry.target)
          }
        })
      },
      { rootMargin: '0px', threshold: 0 },
    )

    const observe = (node: HTMLElement) => {
      if (node.classList.contains('is-revealed')) return
      // 已在视口内或已滚过的元素直接显示，避免切换语言时出现空白闪烁
      if (node.getBoundingClientRect().top < window.innerHeight) {
        node.classList.add('is-revealed')
        return
      }
      observer.observe(node)
    }

    document.querySelectorAll<HTMLElement>('[data-reveal]').forEach(observe)

    // 语言切换或数据刷新会替换节点，这里自动补挂观察，避免内容一直隐藏
    const mutations = new MutationObserver((records) => {
      records.forEach((record) => {
        record.addedNodes.forEach((added) => {
          if (!(added instanceof HTMLElement)) return
          if (added.matches('[data-reveal]')) observe(added)
          added.querySelectorAll<HTMLElement>('[data-reveal]').forEach(observe)
        })
      })
    })
    mutations.observe(document.body, { childList: true, subtree: true })

    return () => {
      observer.disconnect()
      mutations.disconnect()
    }
  }, [key, reduced])
}
