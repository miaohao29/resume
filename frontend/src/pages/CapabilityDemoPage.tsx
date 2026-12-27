/**
 * 能力矩阵方案对比页：方案 A 增强核心卡片 vs 方案 B 新增独立能力卡
 * @author 苗灏
 * @email hao.miao@cumt.edu.cn
 */
import { useState } from 'react'
import type { Locale, Profile } from '../types/content'
import { CapabilityMatrix } from '../components/capability/CapabilityMatrix'
import {
  STANDALONE_CORE_INDEX,
  withEnhancedCoreGroups,
  withStandaloneCard,
} from '../data/embodiedSkills'

type Variant = 'core' | 'card'

const VARIANTS: Variant[] = ['core', 'card']

interface DemoCopy {
  eyebrow: string
  title: string
  subtitle: string
  labels: Record<Variant, string>
  descriptions: Record<Variant, string>
}

const copy: Record<Locale, DemoCopy> = {
  'zh-CN': {
    eyebrow: 'CAPABILITY / COMPARE',
    title: '具身技能展示 · 两种方案对比',
    subtitle: '切换下方方案查看具身智能技能在能力矩阵中的实际展示效果，中英文内容随右上角语言切换同步。',
    labels: {
      core: '方案 A · 增强核心卡片',
      card: '方案 B · 新增独立能力卡',
    },
    descriptions: {
      core: '不新增卡片，保持“六个能力层”布局：把核心「算法与建模」中的“具身智能”拆为“具身感知 / 具身决策 / 仿真操作”三组，技能标签同时进入技术球体。',
      card: '新增一张「具身智能与机器人」独立能力卡，核心卡片收窄为两列以铺满两行；首页“六个能力层”文案需要同步调整。',
    },
  },
  'en-US': {
    eyebrow: 'CAPABILITY / COMPARE',
    title: 'Embodied Skills · Two Presentation Options',
    subtitle: 'Switch between options to compare how embodied AI skills render in the capability matrix; text follows the language toggle.',
    labels: {
      core: 'Option A · Enhance core card',
      card: 'Option B · Standalone card',
    },
    descriptions: {
      core: 'No extra card, keeping the six-layer layout: the "Embodied AI" group in the core "Algorithms & Modeling" card splits into Perception, Embodied RL/IL, and Sim & Manipulation, and all tags also join the tech sphere.',
      card: 'Adds a standalone "Embodied AI & Robotics" capability card and narrows the core card to two columns so both rows stay full; the homepage "six capability layers" copy needs updating.',
    },
  },
}

export function CapabilityDemoPage({ profile, locale }: { profile: Profile; locale: Locale }) {
  const [variant, setVariant] = useState<Variant>('core')
  const text = copy[locale]
  const enhancedProfile = withEnhancedCoreGroups(profile, locale)
  const standaloneProfile = withStandaloneCard(profile, locale)

  return (
    <main id="main" className="capability-demo-page">
      <div className="sphere-demo-toolbar">
        <div className="sphere-demo-heading">
          <p className="eyebrow">{text.eyebrow}</p>
          <h1>{text.title}</h1>
        </div>
        <div className="sphere-demo-tabs" role="tablist" aria-label={text.title}>
          {VARIANTS.map((item) => (
            <button
              key={item}
              type="button"
              role="tab"
              aria-selected={variant === item}
              className={`sphere-demo-tab${variant === item ? ' is-active' : ''}`}
              onClick={() => setVariant(item)}
            >
              {text.labels[item]}
            </button>
          ))}
        </div>
        <p className="sphere-demo-desc">{text.subtitle}</p>
        <p className="sphere-demo-variant-desc">{text.descriptions[variant]}</p>
      </div>

      {variant === 'core' ? (
        <CapabilityMatrix profile={enhancedProfile} locale={locale} />
      ) : (
        <CapabilityMatrix
          profile={standaloneProfile}
          locale={locale}
          coreIndex={STANDALONE_CORE_INDEX}
          coreSpan={2}
        />
      )}
    </main>
  )
}
