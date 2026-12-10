/**
 * @author 苗灏
 * @email hao.miao@cumt.edu.cn
 */
import { useEffect, useState } from 'react'

/** 监听页面区块，返回当前视口中心的区块 id，用于导航高亮 */
export function useScrollSpy(ids: readonly string[], enabled: boolean) {
  const [active, setActive] = useState('')
  const key = ids.join('|')

  useEffect(() => {
    if (!enabled) {
      setActive('')
      return
    }
    const elements = key
      .split('|')
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)
    if (!elements.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting)
        if (visible) setActive(visible.target.id)
      },
      { rootMargin: '-42% 0px -52% 0px', threshold: 0 },
    )
    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [key, enabled])

  return active
}
