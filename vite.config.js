import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  base: "/react-hw-39-crud-zustand/",
  plugins: [react()],
})
