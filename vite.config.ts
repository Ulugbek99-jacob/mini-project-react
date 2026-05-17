import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  preview: {
    allowedHosts: ['mini-project-react-production.up.railway.app'],
    port: 4173,
    host: true
  }
})
