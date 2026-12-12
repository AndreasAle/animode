# ANIMODE asset manifest

| Path | Source | Status |
| --- | --- | --- |
| `characters/{shadow,sunny,ace,sakura,denim,ivory}.webp` (1600 px tall, transparent) | Six reference artworks supplied by the project owner; backgrounds removed locally with `@imgly/background-removal-node` (`tools/cutout.mjs`), trimmed and exported by `tools/build-assets.mjs` | **Not AI-generated in this build** |
| `characters/*-sm.webp` (900 px tall) | Down-scaled copies for thumbnails | derived |
| `products/*.webp` (20 images, 800×800) | Detail crops of the character artwork (jacket, trousers, footwear…) on the character's colour | **Crops, not separately generated product photography** |
| `textures/grain.png` | Generated noise (`tools/grain.mjs`) | generated |
| `videos/` | — | **Missing**: no image-to-video tool was available, so there are no idle loops. Static art is used. |
| `fonts/` | — | Fonts (Anton, Archivo Variable) are bundled from `@fontsource` npm packages instead. |

## Prompts to regenerate / replace the missing or weak assets

Use an image-to-image reference of the existing cutout to keep the identity consistent. Required filenames are the ones above.

Shared style block: *full-body fashion-editorial anime character, realistic proportions, detailed fabric texture, identical camera (eye-level, 85 mm), soft key light from upper left, transparent background, head-to-toe including shoes, no text, no logos, no watermark, 2048 px tall.*

- `ace.webp` — **recommended replacement.** The current image is a photograph of a real model whose varsity jacket carries third-party lettering. Prompt: *athletic male, short platinum hair, emerald-green wool varsity jacket with ivory piping and no lettering, white tee, oversized cream cargo trousers, green-and-white sneakers; charismatic, ambitious.*
- `sunny.webp` — *energetic male, oversized mustard-yellow hoodie, loose brown cargo trousers, cream sneakers, casual confident posture.* (Current art: mustard windbreaker over charcoal hoodie, grey cargos, amber trail runners.)
- `sakura.webp` — *expressive female, dark styled hair, oversized soft-pink jacket, cream baggy trousers, pink sneakers.* (Current art: white-and-rose parka, rose pants, rose platform boots.)
- `products/<character>-<piece>.webp` — one flat-lay or ghost-mannequin shot per garment, 1:1, on the character's background colour, matching colour/material exactly.
- `videos/<character>.mp4` / `.webm` — 3–4 s seamless idle loop (breathing, weight shift, slight hair/cloth movement) generated from the static image; then set `motion` in `src/data/characters.ts`.
