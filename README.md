# siftainahmad.com

My portfolio: static pages built with [Astro](https://astro.build), served by Caddy.

```bash
npm install
cp .env.example .env   # email and analytics IDs, all optional
npm run dev            # http://localhost:4321
npm run check          # type check
npm run build          # writes the site to dist/
```

| Folder | What lives there |
|---|---|
| `src/data/` | Links, location, menu, and the text of each work page |
| `src/pages/` | One file per URL; `work/[slug].astro` makes a page for each entry in `data/work.ts` |
| `src/components/`, `src/layouts/` | Shared pieces: header, footer, buttons, page frame |
| `src/scripts/` | Menu, local time, reading depth, and the LLM bill calculator |
| `public/` | Files served as they are: resume, video, icon, share image |
| `deploy/` | The upload script and the Caddy settings for this site |

## Analytics

Cloudflare Web Analytics counts visits; Umami also counts clicks. Each loads only when its ID is in `.env`.
Links made with `components/Button.astro` report what was clicked (`event`) and where on the site (`from`),
for example `auction-play` from `hero`. Sections report `section-read` once they have been on screen for a second.

## Deploy

```bash
npm run deploy         # check, build here, upload, swap
```

The site shares a small server with [Auction Room](https://github.com/SiftainAhmad/ipl-mock-auction). Its Caddy serves
these files directly, so the auction app's own process never handles a portfolio visit. A normal deploy restarts nothing.

If `deploy/portfolio.caddy` changed, copy it to `~/portfolio/` on the server, then from `~/ipl-mock-auction` run
`docker compose exec caddy caddy reload --config /etc/caddy/Caddyfile`. A reload drops live auction connections for a
moment (phones reconnect), so do it when nobody is playing.
