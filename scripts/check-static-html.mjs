// Gagal bila HTML mentah rute publik hasil prerender < 100 kata atau tag SEO hilang.
// Berjalan pada dist/client (bukan server). check-built-html.mjs tetap untuk cek URL hidup.
import fs from "node:fs";

const SITE = process.env.VITE_SITE_URL || "https://ddcal.lotmetrik.my.id";
const MIN_WORDS = 100;
const BUCKETS = [5, 10, 20, 30, 40, 50, 60, 70, 80, 90, 99];
const ROUTES = [
  { path: "/", file: "dist/client/index.html" },
  { path: "/about/", file: "dist/client/about/index.html" },
  { path: "/drawdown/", file: "dist/client/drawdown/index.html" },
  ...BUCKETS.map((b) => ({
    path: `/drawdown/${b}/`,
    file: `dist/client/drawdown/${b}/index.html`,
  })),
];

const errors = [];
for (const r of ROUTES) {
  if (!fs.existsSync(r.file)) {
    errors.push(`${r.path}: ${r.file} tidak ada`);
    continue;
  }
  const html = fs.readFileSync(r.file, "utf8");
  const body = (html.match(/<body[\s\S]*?<\/body>/i)?.[0] ?? "")
    .replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, "")
    .replace(/<[^>]+>/g, " ");
  const words = body.split(/\s+/).filter(Boolean).length;
  const need = [
    ["title", /<title>[^<]{5,}<\/title>/],
    ["meta description", /<meta name="description" content="[^"]{20,}"/],
    ["canonical", new RegExp(`<link rel="canonical" href="${SITE}${r.path}"`)],
    ["og:title", /<meta property="og:title"/],
    ["og:description", /<meta property="og:description"/],
    ["og:image", /<meta property="og:image"/],
    ["JSON-LD", /<script type="application\/ld\+json"/],
  ];
  if (words < MIN_WORDS) errors.push(`${r.path}: hanya ${words} kata (min ${MIN_WORDS})`);
  for (const [name, re] of need) if (!re.test(html)) errors.push(`${r.path}: tag ${name} hilang`);
  if (/lovable\.app/.test(html)) errors.push(`${r.path}: masih memuat lovable.app`);
  console.log(`[check-static] ${r.path}: ${words} kata`);
}
for (const f of ["sitemap.xml", "robots.txt", "llms.txt", "sw.js"]) {
  if (!fs.existsSync(`dist/client/${f}`)) errors.push(`dist/client/${f} tidak ada`);
}
// Alamat di sitemap harus alamat akhir (folder + garis miring) supaya tidak dialihkan 308.
for (const [, loc] of fs
  .readFileSync("dist/client/sitemap.xml", "utf8")
  .matchAll(/<loc>([^<]+)<\/loc>/g)) {
  const p = new URL(loc).pathname;
  if (!p.endsWith("/") || !fs.existsSync(`dist/client${p}index.html`))
    errors.push(`sitemap: ${loc} bukan alamat akhir`);
}
// Tanpa 404.html, Cloudflare Pages menjawab 200 + beranda untuk alamat ngawur.
if (
  !fs.existsSync("dist/client/404.html") ||
  !/name="robots" content="noindex/.test(fs.readFileSync("dist/client/404.html", "utf8"))
)
  errors.push("dist/client/404.html tidak ada atau tanpa noindex");
// createHandlerBoundToURL ke alamat di luar precache membuat service worker gagal diam-diam.
if (/createHandlerBoundToURL/.test(fs.readFileSync("dist/client/sw.js", "utf8")))
  errors.push("sw.js memakai navigateFallback");
if (errors.length) {
  console.error("[check-static] GAGAL:\n - " + errors.join("\n - "));
  process.exit(1);
}
console.log("[check-static] OK");
