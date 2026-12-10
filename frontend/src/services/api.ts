import type { ApiResponse, Locale } from '../types/content'
const base = import.meta.env.VITE_API_BASE_URL || '/api/v1'
export async function request<T>(path:string, locale:Locale):Promise<T>{ const res=await fetch(`${base}${path}${path.includes('?')?'&':'?'}locale=${locale}`, { cache: 'no-store' }); const body=await res.json() as ApiResponse<T>; if(!res.ok || !body.success) throw new Error(body.success ? 'Request failed' : body.error.message); return body.data }
