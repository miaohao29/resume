import { request } from './api'; import type { Locale, Profile, Project } from '../types/content'
export const contentService={ getProfile:(l:Locale)=>request<Profile>('/profile',l), getProjects:(l:Locale)=>request<Project[]>('/projects',l), getProject:(id:string,l:Locale)=>request<Project>(`/projects/${id}`,l) }
