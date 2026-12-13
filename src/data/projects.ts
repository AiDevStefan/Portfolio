import type { Project } from '../types'

export const projects: Project[] = [
  {
    title: 'Portfolio',
    description:
      'Мое личное портфолио. Строгий дизайн, поддержка темной и светлой темы, плавные анимации.',
    note: 'Pet-проект',
    stack: ['TypeScript', 'React', 'Tailwind CSS', 'Vite'],
    repoUrl: 'https://github.com/AiDevStefan/Portfolio',
    demoUrl: 'https://portfolio-rouge-theta-d4e7p5sc41.vercel.app/',
  },
  {
    title: 'Skynet Avatar',
    description: 'Генератор аватарок (или интерфейс для работы с аватарами).',
    note: 'Pet-проект',
    stack: ['JavaScript', 'React'],
    repoUrl: 'https://github.com/AiDevStefan/skynet-avatar',
  },
  {
    title: 'Toptyzhka',
    description:
      'Сайт для частного детского сада. Адаптивная верстка, современный интерфейс.',
    note: 'Коммерческий проект',
    stack: ['TypeScript', 'React'],
    repoUrl: 'https://github.com/AiDevStefan/toptyzhka',
  },
  {
    title: 'New Dashboard',
    description: 'Панель управления (дашборд) с интерактивными элементами и графиками.',
    note: 'Pet-проект',
    stack: ['JavaScript', 'React'],
    repoUrl: 'https://github.com/AiDevStefan/new-dashboard',
  },
  {
    title: 'Datatasted',
    description: 'Проект по работе с данными (Data App).',
    note: 'Pet-проект',
    stack: ['JavaScript'],
    repoUrl: 'https://github.com/AiDevStefan/Datatasted',
  },
]
