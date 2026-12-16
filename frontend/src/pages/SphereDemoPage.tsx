/**
 * 技术球体独立演示与方案对比页：纯球体、替换核心卡片、新增独立区块、首屏展示四种形态
 * @author 苗灏
 * @email hao.miao@cumt.edu.cn
 */
import { useState } from 'react'
import type { Locale, Profile } from '../types/content'
import { TechSphere, collectSphereTags } from '../components/visual/TechSphere'
import { CapabilityMatrix } from '../components/capability/CapabilityMatrix'
import { TechSphereSection } from '../components/capability/TechSphereSection'
import { HeroSection } from '../components/hero/HeroSection'

type Variant = 'sphere' | 'core' | 'section' | 'hero'

const VARIANTS: Variant[] = ['sphere', 'core', 'section', 'hero']

interface DemoCopy {
  eyebrow: string
  title: string
  subtitle: string
  labels: Record<Variant, string>
  descriptions: Record<Variant, string>
  hint: string
  count: string
}

const copy: Record<Locale, DemoCopy> = {
  'zh-CN': {
    eyebrow: 'TECH SPHERE / DEMO',
    title: '技术栈球体 · 方案对比',
    subtitle: '切换下方方案查看球体在页面中的实际效果，中英文内容随右上角语言切换同步。',
    labels: {
      sphere: '纯球体',
      core: '替换核心卡片',
      section: '新增独立区块',
      hero: '首屏展示',
    },
    descriptions: {
      sphere: '独立球体：自动旋转，拖拽可改变方向，最前方标签高亮。',
      core: '方案 A：能力矩阵中「算法与建模」核心卡片的明细替换为球体，其余能力卡片保持不变。',
      section: '方案 B：新增独立的「技术球体」区块，不改动现有能力卡片。',
      hero: '方案 C：首屏右侧原「核心优势」控制台替换为球体，与左侧简介并排展示。',
    },
    hint: '自动旋转 · 按住拖拽可改变方向',
    count: '标签数量',
  },
  'en-US': {
    eyebrow: 'TECH SPHERE / DEMO',
    title: 'Tech Stack Sphere · Variants',
    subtitle: 'Switch between placements to preview how the sphere fits the page; text follows the language toggle.',
    labels: {
      sphere: 'Sphere only',
      core: 'Replace core card',
      section: 'New section',
      hero: 'Hero visual',
    },
    descriptions: {
      sphere: 'Standalone sphere: auto-rotates, drag to change direction, front label highlighted.',
      core: 'Option A: replace the details of the core "Algorithms & Modeling" card with the sphere.',
      section: 'Option B: add a standalone Tech Sphere section without touching existing cards.',
      hero: 'Option C: replace the hero console with the sphere beside the intro copy.',
    },
    hint: 'Auto-rotating · drag to change direction',
    count: 'Tags',
  },
}

export function SphereDemoPage({ profile, locale }: { profile: Profile; locale: Locale }) {
  const [variant, setVariant] = useState<Variant>('sphere')
  const text = copy[locale]
  const tags = collectSphereTags(profile)

  return (
    <main id="main" className="sphere-demo-page">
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

      {variant === 'sphere' ? (
        <section className="section-shell sphere-demo">
          <div className="sphere-demo-stage">
            <TechSphere tags={tags} ariaLabel={text.labels.sphere} />
          </div>
          <div className="sphere-demo-meta">
            <span>
              {text.count} / {tags.length}
            </span>
            <span>{text.hint}</span>
          </div>
        </section>
      ) : null}

      {variant === 'core' ? <CapabilityMatrix profile={profile} locale={locale} coreSphere /> : null}

      {variant === 'section' ? <TechSphereSection profile={profile} locale={locale} /> : null}

      {variant === 'hero' ? (
        <HeroSection
          profile={profile}
          locale={locale}
          visual={<TechSphere tags={tags} ariaLabel={text.labels.hero} />}
        />
      ) : null}
    </main>
  )
}
