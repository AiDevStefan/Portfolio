import type { NavItem, SocialLink } from '../types'

export const profile = {
  name: 'Stefan',
  role: 'AI-Assisted Frontend Developer',
  location: 'Москва, удалённо',
  email: 'aleksey.kovalev.dev@gmail.com',
  resumeUrl: '/Resume-Aleksey-Kovalev.pdf',
  summary:
    'Делаю интерфейсы на React и TypeScript. Фокус на понятной структуре, аккуратной вёрстке и предсказуемом поведении UI.',
}

export const navigation: NavItem[] = [
  { id: 'projects', label: 'Проекты' },
  { id: 'skills', label: 'Стек' },
  { id: 'contact', label: 'Контакты' },
]

export const socials: SocialLink[] = [
  {
    label: 'GitHub',
    href: 'https://github.com/alekseykovalev',
    handle: 'github.com/alekseykovalev',
    icon: 'github',
  },
  {
    label: 'Telegram',
    href: 'https://t.me/aleksey_kovalev',
    handle: 't.me/aleksey_kovalev',
    icon: 'telegram',
  },
  {
    label: 'Email',
    href: `mailto:${profile.email}`,
    handle: profile.email,
    icon: 'mail',
  },
]
