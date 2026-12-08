import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'
export default defineConfig({
  plugins: [react(), VitePWA({ registerType: 'autoUpdate', includeAssets: [], manifest: { name: 'TaskFlow Pro', short_name: 'TaskFlow', description: 'Plan, track and complete your work.', theme_color: '#6656d9', background_color: '#f6f7fc', display: 'standalone', start_url: '/', icons: [{ src: '/pwa-192.png', sizes: '192x192', type: 'image/png' }, { src: '/pwa-512.png', sizes: '512x512', type: 'image/png' }] }, workbox: { navigateFallback: '/index.html', globPatterns: ['**/*.{js,css,html,ico,png,svg,webp}'] } })],
  build: { rollupOptions: { output: { manualChunks: { apollo: ['@apollo/client', 'graphql'] } } } }
})
