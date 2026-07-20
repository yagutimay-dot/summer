import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  base: '/summer/',
  plugins: [react(), tailwindcss()],
  test: {
    env: {
      BASE_URL: '/summer/',
    },
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
  },
})
