// Mengimpor helper konfigurasi Vite dan plugin untuk sintaks React/JSX.
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Mengaktifkan plugin React saat Vite menjalankan server atau membuat build.
export default defineConfig({
  plugins: [react()],
})
