import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base is set to the repo name so assets resolve correctly on GitHub Pages
// (served from https://<user>.github.io/virales/)
export default defineConfig({
  base: '/virales/',
  plugins: [react()],
})
