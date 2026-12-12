import type { Project } from '../types'

export const projects: Project[] = [
  {
    title: 'Kanban Task Manager',
    description:
      'Канбан-доска для личных задач: колонки, карточки, drag-and-drop и сохранение состояния в браузере.',
    note: 'Pet-проект',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'dnd-kit', 'localStorage'],
    github: 'https://github.com/alekseykovalev/kanban-task-manager',
    demo: 'https://kanban-task-manager-demo.vercel.app',
  },
  {
    title: 'Portfolio Website',
    description:
      'Личный сайт-портфолио с проектами, стеком и контактами. Минимальный интерфейс, адаптивная вёрстка и тёмная тема.',
    note: 'Pet-проект',
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
    github: 'https://github.com/alekseykovalev/portfolio',
  },
  {
    title: 'Currency Converter',
    description:
      'Конвертер валют с актуальными курсами, выбором валют и расчётом суммы без перезагрузки страницы.',
    note: 'Учебный проект',
    stack: ['React', 'TypeScript', 'REST API', 'CSS Modules'],
    github: 'https://github.com/alekseykovalev/currency-converter',
  },
  {
    title: 'Notes App',
    description:
      'Приложение для заметок: создание, редактирование, поиск и хранение данных в localStorage.',
    note: 'Учебный проект',
    stack: ['React', 'TypeScript', 'Vite', 'localStorage'],
    github: 'https://github.com/alekseykovalev/notes-app',
  },
]
