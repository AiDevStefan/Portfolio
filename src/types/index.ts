export type Theme = 'dark' | 'light'

export interface SocialLink {
  label: string
  value: string
  href: string
  icon: 'mail' | 'github' | 'max' | 'telegram'
}

export interface NavItem {
  id: string
  label: string
}

export type ProjectIconName = 'ScanFace' | 'Braces' | 'Atom' | 'FileCode2' | 'Terminal' | 'Binary'

export type ProjectAccent = 'green' | 'blue' | 'amber' | 'violet' | 'rose' | 'neutral'

export interface Project {
  title: string
  description: string
  note: string
  stack: string[]
  repoUrl: string
  demoUrl?: string | null
  icon?: ProjectIconName
  accent?: ProjectAccent
  image?: string
  video?: string
}

export interface SkillGroup {
  title: string
  items: string[]
}
