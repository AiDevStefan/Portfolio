import type { Project } from '../types'

export const projects: Project[] = [
  {
    title: 'Portfolio: визитка без воды',
    description:
      'Личная визитка с двумя темами и плавными анимациями. Грузится быстро — рекрутер видит суть сразу.',
    note: 'Pet-проект',
    stack: ['TypeScript', 'React', 'Tailwind CSS', 'Vite'],
    repoUrl: 'https://github.com/AiDevStefan/Portfolio',
    demoUrl: 'https://portfolio-rouge-theta-d4e7p5sc41.vercel.app/',
    image: '/portfolio-preview.jpg',
  },
  {
    title: '3D Avatar: Терминатор одобряет',
    description:
      'Сканер лица в стиле Терминатора: point cloud, WebGL и матричные эффекты. Вау-демо для портфолио.',
    note: 'Pet-проект',
    stack: ['React', 'Three.js', 'WebGL', 'Tailwind CSS'],
    repoUrl: 'https://github.com/AiDevStefan/skynet-avatar',
    demoUrl: 'https://3davatar-pied.vercel.app/',
    icon: 'ScanFace',
    accent: 'green',
    image: '/avatar-preview.jpg',
  },
  {
    title: 'Toptyzhka: садик без хаоса',
    description:
      'Сайт частного детского сада: услуги, группы, новости и онлайн-запись. Заявки — сразу в PostgreSQL.',
    note: 'Коммерческий проект',
    stack: ['Next.js', 'TypeScript', 'Prisma', 'Tailwind CSS'],
    repoUrl: 'https://github.com/AiDevStefan/toptyzhka',
    demoUrl: 'https://toptyzhka.vercel.app/',
    image: '/toptyzhka-preview.jpg',
  },
  {
    title: 'Pulse: крипта и погода',
    description:
      'Дашборд для крипты и погоды: живые курсы BTC/ETH/SOL, график, поиск по активам и аналитика.',
    note: 'Pet-проект',
    stack: ['TypeScript', 'React', 'Recharts', 'Tailwind CSS'],
    repoUrl: 'https://github.com/AiDevStefan/dashboard',
    demoUrl: 'https://dashbrd-five.vercel.app/',
    image: '/dashboard-preview.jpg',
  },
  {
    title: 'RAG Chatbot: ответы из PDF',
    description:
      'AI-ассистент по PDF: отвечает на вопросы со ссылками на источники. Для тех, кому лень читать 50 страниц.',
    note: 'Pet-проект / AI Demo',
    stack: ['Next.js', 'transformers.js', 'GigaChat API', 'pgvector'],
    repoUrl: 'https://github.com/AiDevStefan/rag-chatbot',
    demoUrl: 'https://rag-chatbot-tau-six.vercel.app/',
    icon: 'Binary',
    accent: 'violet',
    image: '/rag-chatbot-preview.jpg',
  },
  {
    title: 'EScoot Shop: магазин за вечер',
    description:
      'Демо-магазин электросамокатов: каталог, корзина, заказ и админка. Всё в localStorage — кликай сразу.',
    note: 'Pet-проект / Demo',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Zustand'],
    repoUrl: 'https://github.com/AiDevStefan/Escoot',
    demoUrl: 'https://escoot-indol.vercel.app/',
    image: '/escoot-preview.jpg',
    icon: 'Braces',
    accent: 'blue',
  },
]
