/**
 * @author 苗灏
 * @email hao.miao@cumt.edu.cn
 */
import type { Locale } from '../types/content'

/** 站点界面文案：与内容数据分离，随语言切换 */
export interface UiCopy {
  meta: { title: string; description: string }
  common: { skip: string }
  nav: {
    profile: string
    capabilities: string
    experience: string
    projects: string
    education: string
    contact: string
  }
  hero: {
    eyebrow: string
    projects: string
    contact: string
    live: string
    online: string
    focusLabel: string
    focusValue: string
    strengths: { title: string; tag: string; items: string[] }[]
  }
  capabilities: {
    label: string
    eyebrow: string
    title: string
    accent: string
    coreLabel: string
    pipelineTag: string
    productionTag: string
    techStack: string
  }
  techSphere: {
    eyebrow: string
    title: string
    accent: string
    hint: string
    count: string
  }
  fullstack: {
    eyebrow: string
    title: string
    accent: string
  }
  riskFullstack: {
    eyebrow: string
    title: string
    accent: string
  }
  experience: {
    label: string
    eyebrow: string
    title: string
    accent: string
    details: string
    hideDetails: string
  }
  projects: {
    label: string
    eyebrow: string
    title: string
    accent: string
    explore: string
    all: string
    expandRemaining: string
    collapse: string
    filterLabel: string
  }
  education: { label: string; eyebrow: string; title: string; accent: string }
  contact: {
    label: string
    eyebrow: string
    title: string
    accent: string
    email: string
    repo: string
    copy: string
    copied: string
    open: string
  }
  footer: { rights: string; tagline: string; top: string }
  detail: {
    back: string
    projectLabel: string
    status: string
    background: string
    problem: string
    highlights: string
    outcomes: string
    stack: string
    architecture: string
    responsibilities: string
    loading: string
    notFound: string
    returnHome: string
    showcaseEyebrow: string
    showcase: string
    showcaseOpen: string
    showcaseHint: string
    showcaseModules: string
    showcaseFeatures: string
    showcaseWorkflows: string
    showcaseGroupUnit: string
    showcaseFeatureUnit: string
    showcaseWorkflowUnit: string
  }
  notFound: { eyebrow: string; headline: string; body: string; action: string }
}

export const uiCopy: Record<Locale, UiCopy> = {
  'zh-CN': {
    meta: {
      title: '苗灏 · 数据科学家 / 算法工程师 / 系统架构师',
      description:
        '苗灏 — 数据科学家 / 算法工程师 / 系统架构师。具备从数据采集、建模到系统开发与部署的完整工程能力。',
    },
    common: { skip: '跳到主要内容' },
    nav: {
      profile: '个人简介',
      capabilities: '能力矩阵',
      experience: '工作经历',
      projects: '项目经历',
      education: '教育背景',
      contact: '联系方式',
    },
    hero: {
      eyebrow: '01个人简介',
      projects: '查看项目',
      contact: '联系我',
      live: '核心优势',
      online: '全栈交付',
      focusLabel: '方向',
      focusValue: '数据 × 算法 × 系统',
      strengths: [
        { title: '数据链路', tag: 'DATA', items: ['采集', '清洗', '可视化', '算法', '建模', '报表'] },
        { title: '工程全栈', tag: 'ENGINEERING', items: ['前后端开发', '系统设计', '部署'] },
        { title: '交付闭环', tag: 'DELIVERY', items: ['从 0 到 1', '可运行', '可管理'] },
      ],
    },
    capabilities: {
      label: '能力矩阵',
      eyebrow: '02能力矩阵',
      title: '六个能力层，',
      accent: '串起数据到系统的闭环。',
      coreLabel: '核心',
      pipelineTag: '数据管道',
      productionTag: '生产系统',
      techStack: '技术栈',
    },
    techSphere: {
      eyebrow: '技术球体',
      title: '算法与技术栈，',
      accent: '在一颗球上持续运转。',
      hint: '自动旋转 · 拖拽改变方向',
      count: '标签',
    },
    fullstack: {
      eyebrow: '具身智能全栈',
      title: '从感知到操作，',
      accent: '一条可落地的具身智能闭环。',
    },
    riskFullstack: {
      eyebrow: '信贷风控全栈',
      title: '从业务到损益，',
      accent: '一条可落地的信贷风控闭环。',
    },
    experience: {
      label: '工作经历',
      eyebrow: '03工作经历',
      title: '在真实业务里，',
      accent: '让个人价值与业务目标同频。',
      details: '工作详情',
      hideDetails: '收起详情',
    },
    projects: {
      label: '项目经历',
      eyebrow: '04项目经历',
      title: '把复杂问题，',
      accent: '拆解为流程化、标准化、工程化的项目。',
      explore: '查看案例',
      all: '全部',
      expandRemaining: '展开其余 {count} 个项目',
      collapse: '收起',
      filterLabel: '按公司或单位筛选项目',
    },
    education: {
      label: '教育背景',
      eyebrow: '05教育背景',
      title: '把学术训练，',
      accent: '沉淀为工程直觉。',
    },
    contact: {
      label: '联系方式',
      eyebrow: '06联系方式',
      title: '把数据跑通到价值，',
      accent: '随时联系。',
      email: '邮箱',
      repo: 'GITEE / 源码证据',
      copy: '复制邮箱',
      copied: '已复制',
      open: '打开仓库',
    },
    footer: { rights: '© 2026 苗灏', tagline: '数据 → 算法 → 系统 → 价值', top: '回到顶部' },
    detail: {
      back: '返回项目经历',
      projectLabel: '项目',
      status: '已上线',
      background: '项目背景',
      problem: '问题与目标',
      highlights: '核心亮点',
      outcomes: '成果',
      stack: '技术栈',
      architecture: '技术架构',
      responsibilities: '核心职责',
      loading: '正在载入项目',
      notFound: '未找到该项目',
      returnHome: '返回首页',
      showcaseEyebrow: 'SYSTEM / INTERFACE',
      showcase: '系统界面',
      showcaseOpen: '查看原图',
      showcaseHint: '切换界面预览',
      showcaseModules: '四大业务模块',
      showcaseFeatures: '功能模块',
      showcaseWorkflows: '典型工作流',
      showcaseGroupUnit: '个分组',
      showcaseFeatureUnit: '个功能',
      showcaseWorkflowUnit: '条链路',
    },
    notFound: {
      eyebrow: '404 / NOT FOUND',
      headline: '页面不存在',
      body: '链接可能已失效，或该页面已移动到其他位置。',
      action: '返回首页',
    },
  },
  'en-US': {
    meta: {
      title: 'Miao Hao · Data Scientist / Algorithm Engineer / Systems Architect',
      description:
        'Miao Hao — Data Scientist, Algorithm Engineer, and Systems Practitioner with end-to-end capabilities across data collection, modeling, system development, and deployment.',
    },
    common: { skip: 'Skip to main content' },
    nav: {
      profile: 'Profile',
      capabilities: 'Capabilities',
      experience: 'Experience',
      projects: 'Projects',
      education: 'Education',
      contact: 'Contact',
    },
    hero: {
      eyebrow: '01PROFILE',
      projects: 'View projects',
      contact: 'Get in touch',
      live: 'CORE STRENGTHS',
      online: 'FULL-STACK',
      focusLabel: 'FOCUS',
      focusValue: 'DATA × ALGORITHM × SYSTEM',
      strengths: [
        {
          title: 'Data Pipeline',
          tag: 'DATA',
          items: ['Collection', 'Cleaning', 'Visualization', 'Algorithms', 'Modeling', 'Reporting'],
        },
        { title: 'Engineering', tag: 'FULL-STACK', items: ['Frontend & Backend', 'System Design', 'Deployment'] },
        { title: 'Delivery Loop', tag: 'DELIVERY', items: ['0 → 1', 'Operable', 'Manageable'] },
      ],
    },
    capabilities: {
      label: 'Capabilities',
      eyebrow: '02Capabilities',
      title: 'Six capability layers, ',
      accent: 'one closed loop from data to systems.',
      coreLabel: 'CORE',
      pipelineTag: 'DATA PIPELINE',
      productionTag: 'PRODUCTION SYSTEM',
      techStack: 'Tech stack',
    },
    techSphere: {
      eyebrow: 'Tech Sphere',
      title: 'Algorithms & tools, ',
      accent: 'orbiting on one sphere.',
      hint: 'Auto-rotating · drag to explore',
      count: 'TAGS',
    },
    fullstack: {
      eyebrow: 'Embodied AI Full-Stack',
      title: 'From perception to manipulation, ',
      accent: 'one deployable embodied AI loop.',
    },
    riskFullstack: {
      eyebrow: 'Credit Risk Full-Stack',
      title: 'From business to P&L, ',
      accent: 'one deployable credit risk loop.',
    },
    experience: {
      label: 'Experience',
      eyebrow: '03Experience',
      title: 'In real business, ',
      accent: 'personal value in step with company goals.',
      details: 'View details',
      hideDetails: 'Hide details',
    },
    projects: {
      label: 'Projects',
      eyebrow: '04Projects',
      title: 'Turning complexity ',
      accent: 'into processable, standardized, engineered projects.',
      explore: 'Explore case',
      all: 'All',
      expandRemaining: 'Show {count} more projects',
      collapse: 'Collapse',
      filterLabel: 'Filter projects by company or institution',
    },
    education: {
      label: 'Education',
      eyebrow: '05Education',
      title: 'Academic training, ',
      accent: 'distilled into engineering instinct.',
    },
    contact: {
      label: 'Contact',
      eyebrow: '06Contact',
      title: 'From data to value, ',
      accent: 'get in touch anytime.',
      email: 'EMAIL',
      repo: 'GITEE / SOURCE EVIDENCE',
      copy: 'Copy email',
      copied: 'Copied',
      open: 'Open repository',
    },
    footer: {
      rights: '© 2026 MIAO HAO',
      tagline: 'DATA → ALGORITHM → SYSTEM → VALUE',
      top: 'Back to top',
    },
    detail: {
      back: 'BACK TO PROJECTS',
      projectLabel: 'PROJECT',
      status: 'LIVE',
      background: 'Project background',
      problem: 'Problem & goal',
      highlights: 'Highlights',
      outcomes: 'Outcomes',
      stack: 'TECH STACK',
      architecture: 'TECH ARCHITECTURE',
      responsibilities: 'CORE RESPONSIBILITIES',
      loading: 'Loading case study',
      notFound: 'Project not found',
      returnHome: 'Return home',
      showcaseEyebrow: 'SYSTEM / INTERFACE',
      showcase: 'System interface',
      showcaseOpen: 'OPEN FULL IMAGE',
      showcaseHint: 'Switch interface preview',
      showcaseModules: 'Four business modules',
      showcaseFeatures: 'Feature modules',
      showcaseWorkflows: 'Typical workflows',
      showcaseGroupUnit: 'groups',
      showcaseFeatureUnit: 'features',
      showcaseWorkflowUnit: 'flows',
    },
    notFound: {
      eyebrow: '404 / NOT FOUND',
      headline: 'Page not found',
      body: 'The link may be outdated, or this page has moved elsewhere.',
      action: 'Return home',
    },
  },
}
