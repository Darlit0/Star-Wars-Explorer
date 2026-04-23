import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  base: '/Star-Wars-Explorer/',
  plugins: [react()],
  build: {
    cssMinify: false,
  },
})
