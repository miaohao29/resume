import { useEffect, useState } from 'react'; import type { Locale } from '../types/content'
export function useLocale(){ const [locale,setLocale]=useState<Locale>(()=>(localStorage.getItem('locale') as Locale)||'zh-CN'); useEffect(()=>localStorage.setItem('locale',locale),[locale]); return {locale,setLocale} }
