import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';

function fileProtocolCompatPlugin(): Plugin {
  return {
    name: 'file-protocol-compat',
    enforce: 'post',
    transformIndexHtml(html) {
      return html
        .replace(/\s+crossorigin(?:="[^"]*")?/g, '')
        .replace(/<script\b[^>]*\btype="module"[^>]*\bsrc="([^"]+)"[^>]*><\/script>/g, '<script defer src="$1"></script>');
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [
    react(),
    tailwindcss(),
    fileProtocolCompatPlugin(),
    VitePWA({
      // Native Capacitor guard: registration is controlled manually in src/main.tsx
      injectRegister: null,
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'pwa-192.png', 'pwa-512.png', 'apple-touch-icon.png', 'og-vi.png'],
      manifest: {
        name: 'Cẩm nang sống đáng giá',
        short_name: 'Sống đáng giá',
        description: '772 quyết định đời sống có chứng cứ khoa học, tự kiểm tra theo hoàn cảnh, checklist hành động và trợ lý AI tra sách.',
        lang: 'vi',
        start_url: './',
        scope: './',
        display: 'standalone',
        orientation: 'portrait-primary',
        background_color: '#F9FAFB',
        theme_color: '#0F4C5C',
        icons: [
          { src: './pwa-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
          { src: './pwa-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' }
        ]
      },
      workbox: {
        // NOTE: data/corpus-core.js is intentionally NOT precached. It is only loaded on
        // file:// (see corpus.ts loadCorpusIndex/loadDocsIndex/loadGlossary), where no
        // service worker runs; on http(s) the app fetches the three index JSONs above
        // instead, so precaching it would only bloat the precache (~+924 KB) for zero
        // offline benefit. Do not add it without network-log proof it is requested on http(s).
        globPatterns: ['assets/*.{js,css,woff2}', '*.{html,svg,png}', 'data/corpus-index.json', 'data/docs-index.json', 'data/glossary.json'],
        maximumFileSizeToCacheInBytes: 2 * 1024 * 1024,
        runtimeCaching: [
          {
            urlPattern: /\/data\/(chapters|docs)\/[^/]+\.json$/,
            handler: 'CacheFirst',
            options: {
              cacheName: 'ldg-corpus-chunks-v1',
              expiration: { maxEntries: 64, maxAgeSeconds: 60 * 60 * 24 * 90 }
            }
          }
        ]
      }
    })
  ],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    sourcemap: false,
    rollupOptions: {
      output: {
        format: 'iife',
        inlineDynamicImports: true,
        entryFileNames: 'assets/app-[hash].js',
        assetFileNames: 'assets/[name]-[hash][extname]'
      }
    }
  }
});
