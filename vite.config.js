import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// The site is served from the root of seerweb.in, so asset paths start at "/".
export default defineConfig({ base: '/', plugins: [react()] })
