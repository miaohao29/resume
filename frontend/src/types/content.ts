export type Locale = 'zh-CN' | 'en-US'
export interface CapabilityGroup { label: string; items: string[] }
export interface Capability { name: string; technologies?: string[]; groups?: CapabilityGroup[] }
export interface Profile { name: Record<Locale,string>; title: string; summary: string; capabilities: Capability[]; experience: {period:string;company:string;role:string;description:string;details:string[]}[]; education:{period:string;school:string;degree:string;major:string}[]; contact:{email:string;repository:string} }
export interface Project { id:string; title:string; category:string; type:string; featured:boolean; background:string; problem:string; responsibilities:string[]; technologies:string[]; architecture:string[]; highlights:string[]; outcomes:string[]; source_evidence:{repository:string;note:string} }
export type ApiResponse<T> = {success:true;data:T} | {success:false;error:{code:string;message:string}}
