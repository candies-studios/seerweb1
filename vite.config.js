import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// base './' builds relative paths, so the site works from a GitHub Pages sub-folder (e.g. /seerweb1/).
export default defineConfig({ base: './', plugins: [react()] })
