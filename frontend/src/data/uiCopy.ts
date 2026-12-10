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
  experience: {
    label: string
    eyebrow: string
    title: string
    accent: string
  }
  projects: {
    label: string
    eyebrow: string
    title: string
    accent: string
    intro: string
    explore: string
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
    problem: string
    highlights: string
    outcomes: string
    stack: string
    architecture: string
    responsibilities: string
    evidence: string
    openRepo: string
    loading: string
    notFound: string
    returnHome: string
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
      title: '从数据到系统，',
      accent: '让算法落地。',
      coreLabel: '核心',
      pipelineTag: '数据管道',
      productionTag: '生产系统',
      techStack: '技术栈',
    },
    experience: {
      label: '工作经历',
      eyebrow: '03工作经历',
      title: '在真实业务里，',
      accent: '打磨模型与系统。',
    },
    projects: {
      label: '项目经历',
      eyebrow: '04项目经历',
      title: '把复杂问题，',
      accent: '变成可运行的系统。',
      intro:
        '从大模型应用到金融风控，从模糊匹配到具身智能。每一个项目，都是算法与真实业务相遇后的系统化答案。',
      explore: '查看案例',
    },
    education: {
      label: '教育背景',
      eyebrow: '05教育背景',
      title: '学术训练，',
      accent: '是工程的底层结构。',
    },
    contact: {
      label: '联系方式',
      eyebrow: '06联系方式',
      title: '一起构建',
      accent: '下一个系统。',
      email: '邮箱',
      repo: 'GITEE / 源码证据',
      copy: '复制邮箱',
      copied: '已复制',
      open: '打开仓库',
    },
    footer: { rights: '© 2026 苗灏', tagline: '数据 → 算法 → 系统 → 价值', top: '回到顶部' },
    detail: {
      back: '返回项目实验室',
      projectLabel: '项目',
      status: '已上线',
      problem: '问题与目标',
      highlights: '核心亮点',
      outcomes: '成果',
      stack: '技术栈',
      architecture: '架构流程',
      responsibilities: '个人职责',
      evidence: '源码证据',
      openRepo: '打开 GITEE 仓库',
      loading: '正在载入项目',
      notFound: '未找到该项目',
      returnHome: '返回首页',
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
      title: 'From data to systems, ',
      accent: 'algorithms that ship.',
      coreLabel: 'CORE',
      pipelineTag: 'DATA PIPELINE',
      productionTag: 'PRODUCTION SYSTEM',
      techStack: 'Tech stack',
    },
    experience: {
      label: 'Experience',
      eyebrow: '03Experience',
      title: 'In real business, ',
      accent: 'refining models and systems.',
    },
    projects: {
      label: 'Projects',
      eyebrow: '04Projects',
      title: 'Turning complexity ',
      accent: 'into running systems.',
      intro:
        'From LLM applications to financial risk, from fuzzy matching to embodied intelligence — each project is a systematic answer where algorithms meet real business.',
      explore: 'Explore case',
    },
    education: {
      label: 'Education',
      eyebrow: '05Education',
      title: 'Academic training, ',
      accent: 'the foundation of engineering.',
    },
    contact: {
      label: 'Contact',
      eyebrow: '06Contact',
      title: "Let's build ",
      accent: 'the next system.',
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
      back: 'BACK TO LAB',
      projectLabel: 'PROJECT',
      status: 'LIVE',
      problem: 'Problem & goal',
      highlights: 'Highlights',
      outcomes: 'Outcomes',
      stack: 'TECH STACK',
      architecture: 'ARCHITECTURE FLOW',
      responsibilities: 'MY RESPONSIBILITIES',
      evidence: 'SOURCE EVIDENCE',
      openRepo: 'OPEN GITEE REPOSITORY',
      loading: 'Loading case study',
      notFound: 'Project not found',
      returnHome: 'Return home',
    },
    notFound: {
      eyebrow: '404 / NOT FOUND',
      headline: 'Page not found',
      body: 'The link may be outdated, or this page has moved elsewhere.',
      action: 'Return home',
    },
  },
}
