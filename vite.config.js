import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' makes the built site work on GitHub Pages sub-paths, Netlify and Vercel
export default defineConfig({
  plugins: [react()],
  base: './',
})
