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
    note: 'Pet-проект',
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
      'Сайт частного детского сада: страницы услуг, групп и новостей, онлайн-запись с сохранением заявок в PostgreSQL (Prisma), админ-панель и SEO-метаданные. Адаптивная вёрстка и современный интерфейс.',
    note: 'Коммерческий проект',
    stack: ['Next.js', 'TypeScript', 'Prisma', 'Tailwind CSS', 'Framer Motion'],
    repoUrl: 'https://github.com/AiDevStefan/toptyzhka',
    demoUrl: 'https://toptyzhka.vercel.app/',
    image: '/toptyzhka-preview.jpg',
  },
  {
    title: 'New Dashboard',
    description:
      'Крипто- и погодная панель Pulse: живые курсы BTC/ETH/SOL (CoinGecko), погода (Open-Meteo), график цены, поиск по активам, аналитика и настройки.',
    note: 'Pet-проект',
    stack: ['TypeScript', 'React', 'Recharts', 'Tailwind CSS', 'Framer Motion', 'React Router'],
    repoUrl: 'https://github.com/AiDevStefan/dashboard',
    demoUrl: 'https://dashbrd-five.vercel.app/',
    image: '/dashboard-preview.jpg',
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
    image: '/rag-chatbot-preview.jpg',
  },
  {
    title: 'EScoot Shop',
    description:
      'Демо-магазин электросамокатов: каталог, корзина, избранное, оформление заказа, личный кабинет и админ-страницы. Данные сохраняются локально (localStorage).',
    note: 'Pet-проект / Demo',
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Zustand', 'Zod'],
    repoUrl: 'https://github.com/AiDevStefan/Escoot',
    demoUrl: 'https://escoot-indol.vercel.app/',
    image: '/escoot-preview.jpg',
    icon: 'Braces',
    accent: 'blue',
  }
]


