import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'
import { resolve } from 'path'

/**
 * Production builds must know where WordPress lives. Vite inlines VITE_* vars
 * at build time, so a missing VITE_WP_URL does not fail at runtime — src/config.ts
 * falls back to http://navcci.local and the deployed site silently serves static
 * placeholder products instead of live data. Fail the build instead.
 */
function requireApiUrl(): Plugin {
  return {
    name: 'navcci-require-api-url',
    config(_cfg, { command, mode }) {
      if (command !== 'build') return

      const url = (loadEnv(mode, process.cwd(), 'VITE_').VITE_WP_URL ?? '').trim()

      if (!url) {
        throw new Error(
          '\n\n[navcci] VITE_WP_URL is not set — refusing to build a broken site.\n' +
            'Set it for the target environment (see .env.example), e.g.\n' +
            '  VITE_WP_URL=https://your-wordpress-domain.example\n' +
            'Use .env.production for production builds, or export it in CI.\n'
        )
      }

      if (/^https?:\/\/(localhost|127\.0\.0\.1|\[::1\]|[^/]*\.local)(:\d+)?$/i.test(url)) {
        console.warn(
          `\n\n[navcci] VITE_WP_URL points at a local host (${url}).\n` +
            'That URL is unreachable from a real browser — set the public WordPress origin before deploying.\n'
        )
      }
    },
  }
}

export default defineConfig({
  plugins: [
    requireApiUrl(),
    react(),
    VitePWA({
      // index.html already links /site.webmanifest, so don't emit a second one.
      manifest: false,
      registerType: 'autoUpdate',
      includeAssets: [
        'favicon.svg',
        'favicon-32x32.png',
        'apple-touch-icon.png',
        'robots.txt',
        'sitemap.xml',
        'images/og-image.png',
        'images/icon-192.png',
        'images/icon-512.png',
      ],
      workbox: {
        // Never precache index.html: a precached shell serves the previous
        // deployment's hashed JS/CSS on the first visit after a deploy. HTML is
        // handled network-first below instead.
        globPatterns: ['**/*.{js,css,ico,svg,woff2,woff,ttf,eot}'],
        maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
        cleanupOutdatedCaches: true,
        // Network-first for the API so product/price changes are never stale.
        runtimeCaching: [
          {
            // Navigations (HTML app shell): always fresh when online, cached
            // copy only as an offline fallback.
            urlPattern: ({ request }) => request.mode === 'navigate',
            handler: 'NetworkFirst',
            options: {
              cacheName: 'navcci-pages',
              networkTimeoutSeconds: 3,
              expiration: { maxEntries: 10, maxAgeSeconds: 7 * 24 * 60 * 60 },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
          {
            // Authenticated / personalised endpoints must never be written to
            // Cache Storage (another user on the same device could read them).
            urlPattern: /\/wp-json\/navcci\/v1\/(orders|account|auth)(\/|$)/i,
            handler: 'NetworkOnly',
          },
          {
            urlPattern: /\/wp-json\/navcci\/v1\/.*/i,
            handler: 'NetworkFirst',
            options: {
              cacheName: 'navcci-api',
              expiration: { maxEntries: 50, maxAgeSeconds: 60 * 60 },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
          {
            urlPattern: /\.(?:png|jpg|jpeg|webp|svg|gif)(?:\?.*)?$/i,
            handler: 'CacheFirst',
            options: {
              // Versioned name: the old `images` cache held multi-MB PNGs from
              // before the WebP migration and would otherwise be served first.
              cacheName: 'navcci-images-v2',
              expiration: { maxEntries: 200, maxAgeSeconds: 30 * 24 * 60 * 60 },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
          {
            urlPattern: /\.(?:mp4|webm)(?:\?.*)?$/i,
            handler: 'CacheFirst',
            options: {
              // Versioned name: the old `videos` cache held the original
              // 50-90 MB MP4s under the same filenames.
              cacheName: 'navcci-videos-v2',
              expiration: { maxEntries: 30, maxAgeSeconds: 30 * 24 * 60 * 60 },
              cacheableResponse: { statuses: [0, 200] },
              // Make cached clips seekable/playable when the browser sends Range requests.
              rangeRequests: true,
            },
          },
          {
            urlPattern: /\.(?:woff2|woff|ttf|eot)$/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'fonts',
              expiration: { maxEntries: 30, maxAgeSeconds: 365 * 24 * 60 * 60 },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
        ],
        navigateFallback: null,
      },
    }),
  ],
  server: {
    host: '0.0.0.0',
    port: 5173,
  },
  build: {
    target: 'es2020',
    minify: 'esbuild',
    esbuild: {
      drop: ['console', 'debugger'],
      pure: ['console.log', 'console.debug', 'console.warn'],
      format: 'esm',
    },
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
          motion: ['framer-motion'],
        },
        entryFileNames: 'assets/[name]-[hash].js',
        chunkFileNames: 'assets/[name]-[hash].js',
        assetFileNames: 'assets/[name]-[hash].[ext]',
      },
    },
    chunkSizeWarningLimit: 1000,
    sourcemap: false,
  },
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
    },
  },
  optimizeDeps: {
    include: ['react', 'react-dom', 'react-router-dom', 'framer-motion'],
  },
})
