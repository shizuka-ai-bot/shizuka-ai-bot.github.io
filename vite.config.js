import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // This repository is a GitHub Pages project site served under this path.
  base: '/shizuka-ai-bot/',
  plugins: [react()],
})
