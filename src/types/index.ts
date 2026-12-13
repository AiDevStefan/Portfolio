export type Theme = 'dark' | 'light'

export interface SocialLink {
  label: string
  href: string
  handle: string
  icon: 'github' | 'telegram' | 'mail'
}

export interface NavItem {
  id: string
  label: string
}

export interface Project {
  title: string
  description: string
  note: string
  stack: string[]
  repoUrl: string
  demoUrl?: string | null
}

export interface SkillGroup {
  title: string
  items: string[]
}
