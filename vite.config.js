import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: 'https://github.com/roni-cuellar/examen_final_recuperacion.git', // nombre del repositorio entre barras
})
