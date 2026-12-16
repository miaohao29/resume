/**
 * @author 苗灏
 * @email hao.miao@cumt.edu.cn
 */
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { scrollToSection } from '../../utils/scroll'

/** 路由切换时回到顶部；带 hash 时滚动到对应区块 */
export function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1))
      const frame = requestAnimationFrame(() => {
        scrollToSection(id, 'auto')
      })
      return () => cancelAnimationFrame(frame)
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])

  return null
}
