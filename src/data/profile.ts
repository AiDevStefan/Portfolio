import type { NavItem, SocialLink } from '../types'

export const profile = {
  name: 'Stefan',
  role: 'Frontend Developer',
  location: 'Москва, удалённо',
  email: '1stefan@ro.ru',
  resumeUrl: '/Resume-Stefan-Shulyatev.pdf',
  summary:
    'Собираю быстрые интерфейсы на React и TypeScript. От идеи до деплоя — за пару вечеров, без воды.',
}

export const profileFacts: { label: string; value: string }[] = [
  { label: 'Роль', value: profile.role },
  { label: 'Локация', value: profile.location },
  { label: 'Фокус', value: 'React, TypeScript, Next.js, AI-интеграции' },
  { label: 'Формат', value: 'Стажировка, junior-позиции, совместные проекты' },
]

export const navigation: NavItem[] = [
  { id: 'projects', label: 'Проекты' },
  { id: 'skills', label: 'Стек' },
  { id: 'contact', label: 'Контакты' },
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
