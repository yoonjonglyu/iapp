import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';
import { VitePWA } from 'vite-plugin-pwa';

// https://vite.dev/config/
export default defineConfig({
  base: '/',
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      workbox: {
        navigateFallbackDenylist: [
          /^\/api\//,
          /^\/logos-path(\/|$)/,
          /^\/mindtower(\/|$)/,
        ],
      },
      includeAssets: ['favicon.svg', 'favicon.ico', 'apple-touch-icon-180x180.png'],
      manifest: {
        id: 'iApp',
        scope: '/',
        name: 'IsApp — RyuisLabs Launcher',
        short_name: 'IsApp',
        start_url: '/',
        display: 'standalone',
        background_color: '#090a0c',
        theme_color: '#090a0c',
        description: 'IsApp — RyuisLabs Unified Launcher & Web Workspace',
        icons: [
          {
            src: '/favicon.svg',
            sizes: 'any',
            type: 'image/svg+xml',
            purpose: 'any',
          },
          {
            src: '/pwa-64x64.png',
            sizes: '64x64',
            type: 'image/png',
          },
          {
            src: '/pwa-192x192.png',
            type: 'image/png',
            sizes: '192x192',
          },
          {
            src: '/pwa-512x512.png',
            type: 'image/png',
            sizes: '512x512',
          },
          {
            src: '/maskable-icon-512x512.png',
            type: 'image/png',
            sizes: '512x512',
            purpose: 'maskable',
          },
        ],
      },
    }),
  ],
});
