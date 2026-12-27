export type Locale = 'zh-CN' | 'en-US'
export interface FullStackStage { index: string; title: string; question: string; items: string[] }
export interface CapabilityGroup { label: string; items: string[] }
export interface Capability { name: string; technologies?: string[]; groups?: CapabilityGroup[] }
export interface Profile { name: Record<Locale,string>; title: string; summary: string; capabilities: Capability[]; experience: {period:string;company:string;role:string;description:string;details:string[]}[]; education:{period:string;school:string;degree:string;major:string}[]; contact:{email:string;repository:string} }
export interface ShowcaseShot { id:string; label:string; src:string; thumb:string; caption:string }
export interface ShowcaseDimension { label:string; text:string }
export interface ShowcaseModule { name:string; scope:string; description:string; dimensions:ShowcaseDimension[] }
export interface ShowcaseFeature { name:string; description:string; tags:string[] }
export interface ShowcaseGroup { name:string; summary:string; features:ShowcaseFeature[] }
export interface ShowcaseStep { title:string; description:string }
export interface ShowcaseWorkflow { name:string; steps:ShowcaseStep[] }
export interface ProjectShowcase { intro:string; eyebrow?:string; heading?:string; modulesHeading?:string; shots:ShowcaseShot[]; modules:ShowcaseModule[]; groups:ShowcaseGroup[]; workflows:ShowcaseWorkflow[] }
export interface DesignMetric { value:string; label:string; note:string }
export interface DesignCard { name:string; scope:string; description:string; dimensions:ShowcaseDimension[] }
export interface DesignOption { id:string; name:string; approach:string; score:string; verdict:string; recommended?:boolean }
export interface DesignGroup { name:string; summary:string; features:ShowcaseFeature[] }
export interface DesignRisk { title:string; handling:string }
export interface ProjectDesign {
  eyebrow?:string
  heading:string
  intro:string
  metrics:DesignMetric[]
  decisionsHeading:string
  cards:DesignCard[]
  optionsHeading:string
  optionsSummary:string
  options:DesignOption[]
  implementationHeading:string
  implementationSummary:string
  groups:DesignGroup[]
  risksHeading:string
  risksSummary:string
  risks:DesignRisk[]
}
export interface Project { id:string; title:string; category:string; type:string; featured:boolean; background:string; backgroundDetail?:string[]; problem:string; responsibilities:string[]; technologies:string[]; architecture:string[]; highlights:string[]; outcomes:string[]; source_evidence:{repository:string;note:string}; showcase?:ProjectShowcase }
