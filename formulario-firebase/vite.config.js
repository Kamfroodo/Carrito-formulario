import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  base: './', // rutas relativas, necesarias para que funcione dentro de Cordova
  plugins: [react()],
})
