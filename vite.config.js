import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
// Deploying to GitHub Pages at Prodezk.github.io/orlando-homes-3/
export default defineConfig({
  plugins: [react()],
  base: '/orlando-homes-3/',
})
