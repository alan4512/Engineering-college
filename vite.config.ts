import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // GitHub Pages builds with VITE_BASE=/Engineering-college/ (see .github/workflows/deploy.yml).
  // Locally and on Vercel the site is served from the root.
  base: process.env.VITE_BASE ?? '/',
  plugins: [react()],
})
