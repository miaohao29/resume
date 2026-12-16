/**
 * 技术栈 3D 球体：球面均匀分布标签，带缓入自转、轻微俯仰摆动与拖拽惯性，最前方标签高亮
 * @author 苗灏
 * @email hao.miao@cumt.edu.cn
 */
import { useEffect, useMemo, useRef } from 'react'
import type { Profile } from '../../types/content'
import { useReducedMotion } from '../../hooks/useReducedMotion'

/** 从能力数据中扁平化收集算法/技术栈标签并去重 */
export function collectSphereTags(profile: Profile): string[] {
  const seen = new Set<string>()
  const list: string[] = []
  profile.capabilities.forEach((capability) => {
    const items = capability.groups
      ? capability.groups.flatMap((group) => group.items)
      : (capability.technologies ?? [])
    items.forEach((item) => {
      if (seen.has(item)) return
      seen.add(item)
      list.push(item)
    })
  })
  return list
}

/** 透视强度：越大近大远小越弱 */
const PERSPECTIVE = 2.6
/** 每帧（约 16.7ms）自动旋转的偏航角速度，单位 rad */
const AUTO_SPEED = 0.003
/** 启动时的自转缓入时长（毫秒） */
const SPIN_RAMP_MS = 1600
/** 俯仰轻微摆动的角频率与幅度，让球体更有悬浮感 */
const SWAY_SPEED = 0.00055
const SWAY_AMPLITUDE = 0.055
/** 拖拽灵敏度：每像素对应的旋转弧度 */
const DRAG_SENSITIVITY = 0.0055
/** 松手后保留的最大惯性角速度（rad/帧） */
const MAX_INERTIA = 0.12
/** 惯性衰减系数（按 16.7ms 帧归一） */
const INERTIA_DECAY = 0.935
/** 俯仰角上限，避免球体翻转导致文字倒置 */
const MAX_TILT = 1.15

interface TechSphereProps {
  tags: string[]
  ariaLabel?: string
}

interface Vec3 {
  x: number
  y: number
  z: number
}

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))

/** 用 Fibonacci 球算法在单位球面上均匀取点 */
function buildSphere(count: number): Vec3[] {
  if (count === 0) return []
  if (count === 1) return [{ x: 0, y: 0, z: 1 }]
  const golden = Math.PI * (3 - Math.sqrt(5))
  return Array.from({ length: count }, (_, index) => {
    const y = 1 - (index / (count - 1)) * 2
    const radius = Math.sqrt(Math.max(0, 1 - y * y))
    const theta = golden * index
    return { x: Math.cos(theta) * radius, y, z: Math.sin(theta) * radius }
  })
}

export function TechSphere({ tags, ariaLabel }: TechSphereProps) {
  const reduced = useReducedMotion()
  const containerRef = useRef<HTMLDivElement>(null)
  const tagRefs = useRef<Array<HTMLSpanElement | null>>([])
  const positions = useMemo(() => buildSphere(tags.length), [tags.length])

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const state = { yaw: 0, tilt: -0.14, velX: 0, velY: 0 }
    const drag = { active: false, pointerId: -1, lastX: 0, lastY: 0 }
    let radius = 180
    let frontIndex = -1

    const render = (now: number) => {
      // 未拖拽且未开启减少动效时，叠加缓慢的俯仰摆动
      const sway = reduced ? 0 : Math.sin(now * SWAY_SPEED) * SWAY_AMPLITUDE
      const pitch = clamp(state.tilt + sway, -MAX_TILT, MAX_TILT)
      const yaw = state.yaw
      const cosX = Math.cos(pitch)
      const sinX = Math.sin(pitch)
      const cosY = Math.cos(yaw)
      const sinY = Math.sin(yaw)
      let nextFront = -1
      let maxZ = -Infinity

      for (let i = 0; i < positions.length; i += 1) {
        const point = positions[i]
        // 绕 Y 轴旋转（水平环绕）
        const x1 = point.x * cosY - point.z * sinY
        const z1 = point.x * sinY + point.z * cosY
        // 绕 X 轴旋转（俯仰）
        const y2 = point.y * cosX - z1 * sinX
        const z2 = point.y * sinX + z1 * cosX
        const scale = PERSPECTIVE / (PERSPECTIVE - z2)
        const depth = (z2 + 1) / 2
        const el = tagRefs.current[i]
        if (!el) continue
        const label = el.firstElementChild as HTMLElement | null
        el.style.transform = `translate3d(${(x1 * radius * scale).toFixed(2)}px, ${(y2 * radius * scale).toFixed(2)}px, 0)`
        el.style.opacity = (0.2 + Math.pow(depth, 1.55) * 0.8).toFixed(3)
        el.style.zIndex = String(Math.round((z2 + 1) * 500))
        if (label) {
          label.style.transform = `translate(-50%, -50%) scale(${(0.74 + depth * 0.5).toFixed(3)})`
        }
        if (z2 > maxZ) {
          maxZ = z2
          nextFront = i
        }
      }

      if (nextFront !== frontIndex) {
        if (frontIndex >= 0) tagRefs.current[frontIndex]?.classList.remove('is-front')
        if (nextFront >= 0) tagRefs.current[nextFront]?.classList.add('is-front')
        frontIndex = nextFront
      }
    }

    const measure = () => {
      const rect = container.getBoundingClientRect()
      radius = Math.max(90, Math.min(rect.width, rect.height) * 0.42)
    }

    tagRefs.current.length = positions.length
    tagRefs.current.forEach((el) => el?.classList.remove('is-front'))
    measure()
    render(performance.now())

    const resizeObserver = new ResizeObserver(() => {
      measure()
      render(performance.now())
    })
    resizeObserver.observe(container)

    let rafId = 0
    let last = performance.now()
    const start = last
    const tick = (now: number) => {
      const dt = Math.min(now - last, 64)
      last = now
      const step = dt / 16.667
      if (!drag.active) {
        state.velX *= Math.pow(INERTIA_DECAY, step)
        state.velY *= Math.pow(INERTIA_DECAY, step)
        // 启动后自转速度三次缓入，避免一上来就匀速转动
        const progress = Math.min(1, (now - start) / SPIN_RAMP_MS)
        const ramp = 1 - Math.pow(1 - progress, 3)
        state.yaw += (state.velY + AUTO_SPEED * ramp) * step
        state.tilt = clamp(state.tilt + state.velX * step, -MAX_TILT, MAX_TILT)
      }
      render(now)
      rafId = requestAnimationFrame(tick)
    }

    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType === 'mouse' && event.button !== 0) return
      drag.active = true
      drag.pointerId = event.pointerId
      drag.lastX = event.clientX
      drag.lastY = event.clientY
      state.velX = 0
      state.velY = 0
      container.setPointerCapture(event.pointerId)
      container.classList.add('is-dragging')
    }

    const onPointerMove = (event: PointerEvent) => {
      if (!drag.active || event.pointerId !== drag.pointerId) return
      const dx = event.clientX - drag.lastX
      const dy = event.clientY - drag.lastY
      drag.lastX = event.clientX
      drag.lastY = event.clientY
      // 旋转矩阵中正面标签的位移与旋转角方向相反，因此拖拽增量取反，
      // 让正面抓点跟随鼠标：向右拖向右转，向下拖向下转。
      const dYaw = -dx * DRAG_SENSITIVITY
      const dPitch = -dy * DRAG_SENSITIVITY
      state.yaw += dYaw
      state.tilt = clamp(state.tilt + dPitch, -MAX_TILT, MAX_TILT)
      state.velY = clamp(dYaw, -MAX_INERTIA, MAX_INERTIA)
      state.velX = clamp(dPitch, -MAX_INERTIA, MAX_INERTIA)
      // 减少动效模式下没有常驻动画帧，拖拽后手动刷新一次
      if (reduced) render(performance.now())
    }

    const endDrag = (event: PointerEvent) => {
      if (!drag.active || event.pointerId !== drag.pointerId) return
      drag.active = false
      drag.pointerId = -1
      container.classList.remove('is-dragging')
      if (container.hasPointerCapture(event.pointerId)) {
        container.releasePointerCapture(event.pointerId)
      }
    }

    container.addEventListener('pointerdown', onPointerDown)
    container.addEventListener('pointermove', onPointerMove)
    container.addEventListener('pointerup', endDrag)
    container.addEventListener('pointercancel', endDrag)

    if (!reduced) {
      rafId = requestAnimationFrame(tick)
    }

    return () => {
      cancelAnimationFrame(rafId)
      resizeObserver.disconnect()
      container.removeEventListener('pointerdown', onPointerDown)
      container.removeEventListener('pointermove', onPointerMove)
      container.removeEventListener('pointerup', endDrag)
      container.removeEventListener('pointercancel', endDrag)
      container.classList.remove('is-dragging')
    }
  }, [positions, reduced])

  return (
    <div className="tech-sphere" ref={containerRef} role="group" aria-label={ariaLabel}>
      {tags.map((tag, index) => (
        <span
          className="tech-sphere-tag"
          key={tag}
          ref={(node) => {
            tagRefs.current[index] = node
          }}
        >
          <span className="tech-sphere-label">{tag}</span>
        </span>
      ))}
    </div>
  )
}
