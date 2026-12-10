# Starlight Stage — raw site snapshot

Captured 2026-12-10 from https://starlight-stage-75a.pages.dev/ (Cloudflare Pages, `Server: cloudflare`). Reference only, not for distribution — same terms as the Filament snapshot in this repo.

## What was captured (complete static file set, 15 files, ~5.5 MB)

| File | Size | Notes |
| --- | --- | --- |
| `index.html` | 10,906 B | Full UI shell: stage, toolbar, guide dialog; panels （材质/人物与图片/AI 造型师） are built by JS |
| `assets/index-BZbwTO_Z.js` | 792,243 B | Entire app, Vite bundle, minified; **no source map** (`index-BZbwTO_Z.js.map` returns the SPA fallback page) |
| `assets/index-CvKM6cdB.css` | 24,507 B | All styles |
| `tex/graft_base_v6.jpg` | 981,037 B | Graft mesh albedo (v6) |
| `tex/graft_norm_v6.jpg` | 727,314 B | Graft normal map |
| `tex/graft_thick_v6.jpg` | 107,017 B | Graft thickness map |
| `tex/graft_rough_v6.jpg` | 78,615 B | Graft roughness map |
| `tex/gen_base.jpg` | 58,475 B | Secondary texture set (albedo) |
| `tex/gen_norm.jpg` | 36,492 B | Secondary normal map |
| `tex/gen_spec.jpg` | 48,845 B | Secondary specular map |
| `models/genitalia.glb` | 2,453,552 B | Single static mesh `genitalia_trim`; no skin, materials, or embedded images (textures assigned in code) |
| `sfx/thrust-1.mp3` | 75,650 B | Looping reaction sound (progress < 60) |
| `sfx/thrust-2.mp3` | 104,071 B | Looping reaction sound (progress ≥ 60) |
| `sfx/insert-1.mp3` | 62,275 B | One-shot reaction sound |
| `sfx/climax-1.mp3` | 90,697 B | One-shot reaction sound |

## Capture method and caveats

- Asset paths were enumerated from `index.html` plus string analysis of the JS bundle (`tex/…`, `models/…`, `` `./sfx/${name}.mp3` `` template).
- The site is an SPA: **every unknown path returns `index.html` with HTTP 200** (10,906 B). File existence was therefore verified by content type/size, not status code. This matters for sfx: the code references `insert`/`climax` with a random `-1`/`-2` suffix pattern, but only the `-1` files exist on the server (`insert-2.mp3`, `climax-2.mp3`, `climax.mp3`, `moan-*`, `gasp-*`, `wet-*`, `slap-*`, `suck-*`, `kiss-*`, `remove-*`, `squish-*`, `pullout-*`, `breath-*`, `whimper-*` were probed and all returned the fallback page — not archived).
- `favicon.ico` and `robots.txt` also return the fallback page: the site ships neither.
- The bundle is minified with no source map, so "source" here means the shipped bundle; identifiers are mangled and any structural reading is inference from strings/DOM ids.
