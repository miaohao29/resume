/**
 * 项目经历的公司分组元数据：按工作经历顺序组织公司，并承接独立 / 研究项目
 * @author 苗灏
 * @email hao.miao@cumt.edu.cn
 */
import type { Locale, Project } from '../types/content'

export interface CompanyMeta {
  /** 与工作经历 / 合作单位对应的语言无关标识 */
  id: string
  /** 单位全称 */
  name: Record<Locale, string>
  /** 单位简称，用于筛选条 */
  short: Record<Locale, string>
}

export interface CompanyProjectGroup {
  company: CompanyMeta
  projects: Project[]
}

export const allCompaniesId = 'all'

const fallbackCompanyId = 'sinap'

export const companyGroups: CompanyMeta[] = [
  {
    id: 'shuangzi',
    name: {
      'zh-CN': '双子智擎具身智能科技有限公司',
      'en-US': 'Shuangzi Zhiqing Embodied Intelligence Technology',
    },
    short: { 'zh-CN': '双子智擎', 'en-US': 'Shuangzi' },
  },
  {
    id: 'stellantis',
    name: { 'zh-CN': '斯泰兰蒂斯融资租赁有限公司', 'en-US': 'Stellantis Financial Leasing' },
    short: { 'zh-CN': '斯泰兰蒂斯', 'en-US': 'Stellantis' },
  },
  {
    id: 'huixian',
    name: { 'zh-CN': '上海慧贤网络科技有限公司', 'en-US': 'Shanghai Huixian Network Technology' },
    short: { 'zh-CN': '上海慧贤', 'en-US': 'Huixian' },
  },
  {
    // 智能审校平台与 TMSR 智能体平台为中国科学院上海应用物理研究所合作项目
    id: 'sinap',
    name: {
      'zh-CN': '中国科学院上海应用物理研究所',
      'en-US': 'Shanghai Institute of Applied Physics, CAS',
    },
    short: { 'zh-CN': '中科院上海应物所', 'en-US': 'SINAP, CAS' },
  },
]

/** 项目 → 公司归属，集中维护，不改动项目数据源字段 */
export const projectCompanyMap: Record<string, string> = {
  'vla-post-training': 'shuangzi',
  'robot-agent': 'shuangzi',
  'xr-teleoperation': 'shuangzi',
  'risk-strategy-system': 'stellantis',
  'risk-strategy-mining': 'stellantis',
  'risk-model-lifecycle': 'stellantis',
  'residual-value-model': 'stellantis',
  'residual-value-management': 'stellantis',
  'ifrs9-provisioning': 'stellantis',
  'ifrs9-system': 'stellantis',
  'fuzzy-matching': 'stellantis',
  'variable-derivation': 'stellantis',
  'multimodal-risk-control': 'huixian',
  'risk-monitoring-analytics': 'huixian',
  'intelligent-proofreading': 'sinap',
  'agent-platform': 'sinap',
}

/** 按单位顺序归组项目，空分组自动跳过 */
export function groupProjectsByCompany(projects: Project[]): CompanyProjectGroup[] {
  return companyGroups
    .map((company) => ({
      company,
      projects: projects.filter(
        (project) => (projectCompanyMap[project.id] ?? fallbackCompanyId) === company.id,
      ),
    }))
    .filter((group) => group.projects.length > 0)
}
