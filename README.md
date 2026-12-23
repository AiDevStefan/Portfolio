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

## Скрипты

- `npm run dev` — локальная разработка
- `npm run build` — проверка типов и сборка в `dist`
- `npm run lint` — oxlint
- `npm run preview` — предпросмотр сборки
- `npm run screenshots` — проверка тёмной/светлой темы и скриншоты в `tmp/` (нужен запущенный сервер, по умолчанию `http://127.0.0.1:4317` или переменная `BASE_URL`)

## Деплой

- **Vercel**: импортируйте репозиторий, команда сборки `npm run build`, output — `dist` (base в `vite.config.ts` не нужен).
- **GitHub Pages**: в `vite.config.ts` укажите `base: '/имя-репозитория/'`, затем соберите и опубликуйте `dist`.
