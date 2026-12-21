# Pindah Lovable -> Cloudflare Pages + prerender (21 Des 2026)

Keputusan owner 21 Des 2026: kalkulator ri/avg/ddcal pindah dari Lovable ke Cloudflare agar terbaca bot. Jalur: tetap TanStack Start, `prerender` statis (`nitro: false`), output `dist/client` -> Pages project `ddcal-lotmetrik`. Commit `0acd553` (subagent), push main, CI hijau.

- HTML mentah beranda: 78 -> 191 kata (+ FAQ `<details>` dari teks i18n yang ada); 15 rute statis termasuk `/drawdown/N`.
- Hasil hitung live Lovable vs pages.dev: 4 skenario identik; beda hanya badge "Edit with Lovable" hilang + FAQ baru. 32 muat, 0 error konsol.
- DNS `ddcal.lotmetrik.my.id`: A 185.158.133.1 (Lovable) -> CNAME `ddcal-lotmetrik.pages.dev` proxied; custom domain Pages `active`. Balik: kembalikan record A lama.
- Observatory (Singapura): HP 96 (LCP 2286 ms, CLS 0), desktop 100. Baseline Lovable tidak diukur.
- Deploy: `bun run build` lalu `bunx wrangler pages deploy dist/client --project-name ddcal-lotmetrik --branch main` (akun Cloudflare utama). Tombol Publish Lovable tidak lagi memengaruhi domain ini.
