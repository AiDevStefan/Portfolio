# Портфолио Frontend-разработчика

Личный сайт-портфолио на React + TypeScript. Минималистичный интерфейс, тёмная/светлая тема, анимации появления блоков.

## Стек

- React 18
- TypeScript
- Vite
- Tailwind CSS v4
- Framer Motion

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

## Деплой

- **Vercel**: импортируйте репозиторий, команда сборки `npm run build`, output — `dist` (base в `vite.config.ts` не нужен).
- **GitHub Pages**: в `vite.config.ts` укажите `base: '/имя-репозитория/'`, затем соберите и опубликуйте `dist`.
