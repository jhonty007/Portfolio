import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  theme: {
    extend: {
      colors: {
        charcoal: '#1a1a1a',
        jetblack: '#0a0a0a',
      },
    },
  },
  plugins: [react(),tailwindcss()],
})
