import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const repositoryName = process.env.GITHUB_REPOSITORY?.split('/')[1]
const base = repositoryName && repositoryName !== 'shizuka-ai-bot.github.io'
  ? `/${repositoryName}/`
  : '/'

// https://vite.dev/config/
export default defineConfig({
  // User/organization Pages sites use the domain root; project sites use a repo path.
  base,
  plugins: [react()],
})
