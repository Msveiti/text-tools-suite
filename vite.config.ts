import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/',
  // Harper finds its .wasm file relative to its own module, which pre-bundling breaks.
  optimizeDeps: { exclude: ['harper.js'] },
  worker: { format: 'es' },
  build: {
    target: 'es2015' // This translates modern JS syntax so react-snap can read it
  }
})