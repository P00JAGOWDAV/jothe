import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// React plus Tailwind v4, using the official Vite plugin (no PostCSS config).
export default defineConfig({
  plugins: [react(), tailwindcss()],
})
