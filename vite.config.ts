import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Для Vercel base не нужен.
// Для GitHub Pages раскомментируйте base и укажите имя репозитория:
// base: '/portfolio/',
export default defineConfig({
  plugins: [react(), tailwindcss()],
})
