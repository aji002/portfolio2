import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Vite config for React with fast refresh and JSX transform
export default defineConfig({
  plugins: [react()],
})

