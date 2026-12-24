# Handover

Personal portfolio site for **Tenuka Omaljith** — website developer, systems engineer, backend architect.

Stack: TanStack Start (React 19, file-based routing) on Vite, Tailwind v4, Motion, Lenis. Every page is prerendered to static HTML at build time and served from Vercel's CDN.

---

## Getting started

```bash
bun install
bun run dev          # http://localhost:4001
```

| Script                | What it does                                        |
| --------------------- | --------------------------------------------------- |
| `bun run dev`         | Dev server on port 4001                             |
| `bun run build`       | Production build                                    |
| `bun run check`       | Ultracite lint + format check                       |
| `bun run fix`         | Ultracite lint + format autofix                     |
| `bun run typecheck`   | `tsc --noEmit`                                      |
| `bun run test`        | Vitest                                              |
| `bun run screenshots` | Re-capture project card screenshots                 |
| `bun run brand`       | Regenerate every brand asset from `public/logo.png` |

Both asset scripts need a local Chrome/Chromium. They look at `CHROME_PATH` first, then the usual per-OS install paths.

---

## Layout

```
public/
  logo.png            source raster, 623x623 — the single source of truth
  logo.svg            traced vector mark, fill:currentColor
  favicon.svg         same mark on a filled tile
  favicon.ico         16/32/48/64 multi-resolution
  icon-192/512.png    manifest icons
  icon-maskable.png   manifest icon, mark inset for circular masks
  apple-touch-icon.png
  og-image.png        1200x630 social card
  manifest.json
  projects/*.webp     screenshots, plus a 640px-wide `-640.webp` copy of each
scripts/
  lib/chrome.ts       Chrome resolution + launch, shared by both scripts
  lib/srs-index-plugin.ts  builds and validates the project index
  capture-project-screenshots.ts
  generate-brand-assets.ts
src/
  data/srs/*.json     one spec per project (the source of truth)
  data/srs.ts         spec types and loader
  data/projects.ts    live sites: screenshot, link and story
  components/         nav, sections/, motion/, project index, spec widgets
  routes/             __root.tsx, index.tsx, work.$slug.tsx (spec page)
  styles.css          design tokens, light + dark
```

---

## Two things worth knowing before you change anything

### 1. Each project is one spec file

`src/data/srs/<slug>.json` drives the project's page at `/work/<slug>` and its row in the index. Add a file and both appear; the shape is `Srs` in `src/data/srs.ts`.

Specs are public even when the code is not. For a private repo set `private: true` and leave `repo` and every `source` null: the build fails otherwise. Keep security details, personal data and internal addresses out of the text.

A live site also gets an entry in `src/data/projects.ts` with the same slug, then `bun run screenshots <slug>`. The array order is the display order.

### 2. Brand assets are generated, not hand-drawn

`public/logo.png` is the source. `bun run brand` traces it and writes every other brand file. **Do not hand-edit the generated files** — the next run overwrites them.

The trace is a real vectorisation, not an approximation:

1. Chrome decodes the PNG to a 512×512 luminance field.
2. Marching squares finds every contour above luminance 128, interpolating crossings along each edge so curves stay round.
3. Douglas-Peucker simplification at 0.9px tolerance reduces the result to ~300 points across 9 contours.
4. The SVG is rasterised by Chrome at each icon size and packed into the ICO.

Two details that are load-bearing, both found by looking at broken output:

- **Contours chain by grid-edge identity, not by coordinates.** Each crossing sits on a grid edge shared by exactly two cells. Matching on coordinates instead lets contours at an ambiguous lattice vertex join unrelated regions, which showed up as diagonal slashes across the mark.
- **The two saddle cases (5 and 10) are resolved by the cell's centre sample.** Those are the only configurations where four edges are crossed and the pairing is genuinely ambiguous. The centre lies inside the cell, so every cell reaches the same verdict.

If you change `TRACE_SIZE`, `SIMPLIFY_TOLERANCE` or `THRESHOLD` at the top of the script, re-run and actually look at `icon-512.png`. Both bugs above produced a plausible-looking trace count and visibly wrong artwork.

### Colour

The mark is white-on-near-black (`#0b0b0d` tile, `#f4f4f5` stroke), so the favicon holds up on both light and dark browser chrome. The site theme is light unless the visitor picked dark. The moving grid (`.drift-grid`) animates only `transform`; keep blur off anything that sits over it, or scrolling lags.

---

## Known issues

- There are no automated tests.
