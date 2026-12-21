import type { Project } from '../types'

export const projects: Project[] = [
  {
    title: 'Portfolio',
    description:
      'Моё личное портфолио. Строгий дизайн, поддержка темной и светлой темы, плавные анимации.',
    note: 'Pet-проект',
    stack: ['TypeScript', 'React', 'Tailwind CSS', 'Vite'],
    repoUrl: 'https://github.com/AiDevStefan/Portfolio',
    demoUrl: 'https://portfolio-rouge-theta-d4e7p5sc41.vercel.app/',
    image: '/portfolio-preview.jpg',
  },
  {
    title: '3D Avatar Scanner',
    description:
      'Интерактивный 3D-сканер аватара в стиле терминатора. Визуализация точечного облака (point cloud), матричные эффекты и интерактивный интерфейс.',
    note: 'Пет-проект',
    stack: ['React', 'Three.js', 'WebGL', 'Tailwind CSS'],
    repoUrl: 'https://github.com/AiDevStefan/skynet-avatar',
    demoUrl: 'https://3davatar-pied.vercel.app/',
    icon: 'ScanFace',
    accent: 'green',
    image: '/avatar-preview.jpg',
  },
  {
    title: 'Toptyzhka',
    description:
      'Сайт для частного детского сада. Адаптивная верстка, современный интерфейс.',
    note: 'Коммерческий проект',
    stack: ['TypeScript', 'React'],
    repoUrl: 'https://github.com/AiDevStefan/toptyzhka',
    demoUrl: 'https://toptyzhka.vercel.app/',
    image: '/toptyzhka-preview.jpg',
  },
  {
    title: 'New Dashboard',
    description: 'Панель управления (дашборд) с интерактивными элементами и графиками.',
    note: 'Pet-проект',
    stack: ['JavaScript', 'React'],
    repoUrl: 'https://github.com/AiDevStefan/new-dashboard',
    image: '/dashboard-preview.jpg',
  },
  {
    title: 'Datatasted',
    description: 'Проект по работе с данными (Data App).',
    note: 'Pet-проект',
    stack: ['JavaScript'],
    repoUrl: 'https://github.com/AiDevStefan/Datatasted',
    image: '/datatasted-preview.jpg',
  },
  {
    title: 'EScoot Shop',
    description:
      'Демо-магазин электросамокатов: каталог, корзина, избранное, оформление заказа, личный кабинет и админ-страницы. Данные сохраняются локально (localStorage).',
    note: 'Pet-проект / Demo',
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Zustand'],
    repoUrl: 'https://github.com/AiDevStefan/Escoot',
    demoUrl: 'https://escoot-indol.vercel.app/',
    image: '/escoot-preview.jpg',
    icon: 'Braces',
    accent: 'blue',
  },
  {
    title: 'RAG Chatbot',
    description:
      'AI-ассистент по документам: загрузка PDF и веб-страниц, эмбеддинги all-MiniLM-L6-v2 (transformers.js, 384 измерения), косинусный поиск и ответы с источниками через GigaChat API. Локальное JSON-хранилище или Supabase pgvector.',
    note: 'Pet-проект / AI Demo',
    stack: ['Next.js 15', 'TypeScript', 'Tailwind CSS', 'transformers.js', 'GigaChat API', 'pgvector'],
    repoUrl: 'https://github.com/AiDevStefan/rag-chatbot',
    demoUrl: 'https://rag-chatbot-tau-six.vercel.app/',
    icon: 'Binary',
    accent: 'violet',
  }
]


