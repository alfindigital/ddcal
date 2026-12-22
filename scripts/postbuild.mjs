// Buat service worker (Workbox) setelah prerender. vite-plugin-pwa tidak menulis sw.js
// saat build prerender, jadi seluruh pengaturannya ada di sini.
import { generateSW } from "workbox-build";

const { count, size, warnings } = await generateSW({
  globDirectory: "dist/client",
  globPatterns: ["**/*.{js,css,html,svg,png,ico,webp,woff2}"],
  globIgnores: [
    "sw.js",
    "404.html",
    "workbox-*.js",
    "**/html-to-image*.js",
    "**/vendor-html-to-image*.js",
  ],
  swDest: "dist/client/sw.js",
  skipWaiting: true,
  clientsClaim: true,
  cleanupOutdatedCaches: true,
  // Semua halaman sudah jadi berkas statis, jadi tidak perlu navigateFallback. Kueri (?dd=, ?ref=) dibaca di
  // browser, maka halaman precache tetap cocok. Alamat ngawur diteruskan ke jaringan supaya dapat 404 asli.
  ignoreURLParametersMatching: [/.*/],
  runtimeCaching: [
    {
      urlPattern: ({ request }) => request.mode === "navigate",
      handler: "NetworkFirst",
      options: {
        cacheName: "html-pages",
        networkTimeoutSeconds: 3,
        expiration: { maxEntries: 32, maxAgeSeconds: 60 * 60 * 24 },
      },
    },
    {
      urlPattern: ({ url, sameOrigin }) =>
        sameOrigin && /\/assets\/.*\.(js|css|woff2?|png|svg|webp|jpg)$/.test(url.pathname),
      handler: "CacheFirst",
      options: {
        cacheName: "static-assets",
        expiration: { maxEntries: 200, maxAgeSeconds: 60 * 60 * 24 * 30 },
      },
    },
    {
      urlPattern: /^https:\/\/fonts\.(googleapis|gstatic)\.com\/.*/,
      handler: "StaleWhileRevalidate",
      options: {
        cacheName: "google-fonts",
        expiration: { maxEntries: 30, maxAgeSeconds: 60 * 60 * 24 * 365 },
      },
    },
  ],
});
for (const w of warnings) console.warn("[postbuild] " + w);
console.log(`[postbuild] sw.js: ${count} file precache, ${(size / 1024).toFixed(0)} KiB`);
