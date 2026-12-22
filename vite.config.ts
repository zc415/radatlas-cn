import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Use relative base so both PWA subpaths and Android WebView file:///android_asset/ load cleanly.
export default defineConfig({
  base: './',
  plugins: [react()],
})
