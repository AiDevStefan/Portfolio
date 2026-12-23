import type { NavItem, SocialLink } from '../types'

export const profile = {
  name: 'Stefan',
  role: 'AI-Assisted Frontend Developer',
  location: 'Москва, удалённо',
  email: '1stefan@ro.ru',
  resumeUrl: '/Resume-Aleksey-Kovalev.pdf',
  summary:
    'Использую AI-assisted development для ускорения. Проектирую архитектуру, контролирую типы и качество кода. React, TypeScript, Tailwind.',
}

export const navigation: NavItem[] = [
  { id: 'about', label: 'О себе' },
  { id: 'projects', label: 'Проекты' },
  { id: 'skills', label: 'Стек' },
  { id: 'contact', label: 'Контакты' },
]

export const profileFacts: { label: string; value: string }[] = [
  { label: 'Роль', value: profile.role },
  { label: 'Локация', value: profile.location },
  { label: 'Фокус', value: 'React, TypeScript, Next.js, AI/LLM-интеграции' },
  { label: 'Формат', value: 'Стажировка, junior-позиции, совместные проекты' },
]

export const socials: SocialLink[] = [
  {
    label: 'Email',
    value: '1stefan@ro.ru',
    href: 'mailto:1stefan@ro.ru',
    icon: 'mail',
  },
  {
    label: 'GitHub',
    value: 'AiDevStefan',
    href: 'https://github.com/AiDevStefan',
    icon: 'github',
  },
  {
    label: 'MAX',
    value: '+7 903 446-62-02',
    href: 'https://max.ru/u/+79034466202',
    icon: 'max',
  },
  {
    label: 'Telegram',
    value: 't.me/AiDevStefan',
    href: 'https://t.me/AiDevStefan',
    icon: 'telegram',
  },
]
