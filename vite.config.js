import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'SOGGNA - Agadir',
        short_name: 'SOGGNA',
        description: 'SOGGNA - Book your transfer in Agadir - Fixed prices, verified drivers - Tamraght - Taghazout - Aéroport Agadir',
        theme_color: '#0f2e2b',
        background_color: '#0f2e2b',
        display: 'standalone',
        orientation: 'portrait',
        start_url: '/',
        icons: [
          {
            src: '/icon-192.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: '/icon-512.png',
            sizes: '512x512',
            type: 'image/png'
          }
        ]
      }
    })
  ]
})
