import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Для GitHub Pages раскомментируйте base и укажите имя репозитория:
// base: '/repo-name/',
// Для Vercel base не нужен.
export default defineConfig({
  plugins: [react(), tailwindcss()],
})
