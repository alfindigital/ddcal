# DrawdownCal

[![MIT License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

A free calculator for traders that shows how much gain you need to climb back from a drawdown (for example, a 50% loss needs a 100% gain to break even). The interface is in English.

**Try it live: https://ddcal.lotmetrik.my.id**

## What it does

- Two input modes: enter the drawdown as a percentage, or enter starting and current equity.
- Shows the recovery percentage needed to get back to break even.
- Interactive drawdown chart; click a point to set the drawdown level.
- Reference pages for each drawdown level (`/drawdown`) and an About page with scenario comparison (`/about`).
- Shareable links: the calculator state is stored in the URL (`dd`, `mode`, `awal`, `sisa`).
- Share card: save the result as an image.
- Dark and light theme (saved in `localStorage`), installable as a PWA.

## Run locally

Requires [Bun](https://bun.sh) (a `bun.lock` file is included).

```bash
git clone https://github.com/alfindigital/ddcal.git
cd ddcal
bun install
cp .env.example .env     # optional: set VITE_SITE_URL, VITE_GA_ID
bun run dev              # dev server, the address is printed in the terminal
bun run build            # production build
bun run lint             # ESLint
bun run test:scripts     # unit tests for the check scripts
bun run test:e2e         # Playwright end-to-end test
```

Built with TanStack Start, React 19, Tailwind CSS v4 and Vite. Routes are in `src/routes`, the recovery math is in `src/lib/drawdown.ts`.

## Privacy

Calculations run in your browser. Google Analytics is only loaded if `VITE_GA_ID` is set, and the live site is hosted on Lovable, which adds its own visitor statistics script.

## Disclaimer

A calculation aid, not investment advice.

## License

[MIT](LICENSE)

## Hosting statis di Cloudflare Pages

Situs di-prerender ke HTML statis (TanStack Start `prerender`), tanpa Worker.

```bash
bun install --frozen-lockfile
bun run build          # keluaran siap deploy: dist/client (gagal bila HTML rute publik < 100 kata / tag SEO hilang)
bunx wrangler pages deploy dist/client --project-name ddcal-lotmetrik   # atau: bun run deploy
```

Domain produksi: https://ddcal.lotmetrik.my.id (pasang sebagai custom domain project `ddcal-lotmetrik`).
Cek HTML hidup/lokal: `E2E_BASE_URL=<url> bun run check:built-html`.
