# Portfolio

Личный сайт-портфолио frontend-разработчика.

## Стек

- React 18
- TypeScript
- Vite
- Tailwind CSS v4
- Framer Motion
- Lucide React

## Запуск

```bash
npm install
npm run dev
```

## Сборка

```bash
npm run build
npm run preview
```

## Проверка кода

```bash
npm run lint
```

## Деплой

- **Vercel**: импортируйте репозиторий в Vercel, команда сборки `npm run build`, директория `dist`.
- **GitHub Pages**: в `vite.config.ts` укажите `base: '/имя-репозитория/'`, затем соберите проект и опубликуйте `dist`.
