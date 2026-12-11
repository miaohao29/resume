export type Locale = 'zh-CN' | 'en-US'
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
export interface Project { id:string; title:string; category:string; type:string; featured:boolean; background:string; problem:string; responsibilities:string[]; technologies:string[]; architecture:string[]; highlights:string[]; outcomes:string[]; source_evidence:{repository:string;note:string}; showcase?:ProjectShowcase }
export type ApiResponse<T> = {success:true;data:T} | {success:false;error:{code:string;message:string}}
