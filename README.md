# ANIMODE — Wear Your Character

An interactive, anime-inspired luxury-streetwear storefront, built as a portfolio piece. Six characters stand in one studio; you select one in a game-style character-select, then step into their outfit — the *same* character elements carry through every transition.

> Demo store. No real payments, no backend, no paid services.
>
> Live: https://andreasale.github.io/animode/

## Design concept

A premium Japanese fashion campaign crossed with a character-select screen: warm off-white studio, oversized condensed type (Anton) behind full-body figures, film grain, soft ground shadows, one colour story per character.

## Stack

React 19 · TypeScript · Vite · Tailwind CSS v4 · GSAP (+ScrollTrigger) · Lenis · Zustand · React Router · Lucide · Vitest · Playwright. Three.js was deliberately **not** used — it would not improve this experience.

## Features

- **Scene 1 – Landing:** timed entrance (~2.3 s): studio fade → nav → wordmark letters → staggered, de-blurred characters → controls. Giant ANIMODE wordmark at ~93 % width behind the line-up; cursor parallax.
- **Scene 2 – Selector:** coverflow with circular (infinite) indexing; wheel, drag, swipe, arrows, keyboard, clicking characters, clicking thumbnails. Latest-input-wins interruption, wheel/trackpad-inertia guard.
- **Scene 3/4 – Detail & Shop the Look:** the selected `<button>` is never remounted; others slide out while background/ink colours interpolate to the character theme, oversized name types in, product list staggers. Switching characters inside the scene cross-animates everything. “Back to Characters” reverses it.
- **Collection** (filters: character, category, colour, price, sort), **Product detail** (sizes, quantity, related), **Our Story** (ScrollTrigger), **Search**, demo **Account**, **Cart drawer** (focus-trapped, localStorage-persisted), **Demo checkout** with validation and simulated confirmation (no card fields at all).
- Mobile layouts are separate compositions: partial neighbours, swipe, bottom-sheet product list, safe-area padding.
- `prefers-reduced-motion`: entrance skipped, durations collapse, Lenis and idle motion off.

## Architecture

```
src/
  components/{layout,characters,animations,products,cart,ui}
  pages/        Home, Collection, Product, Story, Checkout (non-home pages are lazy-loaded)
  store/        ui.ts (scene mode, index, drawer) · cart.ts (persisted)
  data/         characters.ts (typed config) · products.ts
  lib/          layout.ts (pure layout math) · motion.ts · scroll.ts · color.ts
  hooks/        useModeReveal · usePageTheme
tests/          Playwright e2e + screenshot capture
```

### Animation implementation

- One **Stage** owns six persistent character elements. `lib/layout.ts` is a pure function `(mode, position, viewport) → {x, y, scale, opacity, blur, z}`; every scene (landing, selector, look) is just a different mapping, so there is a single `apply()` code path and no character-specific animation logic.
- Circular positions are *continuous*: a character leaving left stays hidden and re-enters from the right (`resolvePositions`, unit-tested).
- The Zustand store is subscribed to **outside React** — scene changes drive GSAP directly, so the stage never re-renders during a transition. HUD groups stay mounted and reveal with `useModeReveal`; names and product lists are stacked and cross-animated instead of swapped.
- Only `transform`, `opacity` and a small `filter: blur` are animated; background colour is interpolated through CSS variables (`--bg`, `--ink`).

## Run

```bash
npm install
npm run dev          # http://127.0.0.1:5173
npm run build && npm run preview
npm run typecheck && npm run lint && npm test
npx playwright install chromium && npm run test:e2e
npx playwright test tests/screenshots.spec.ts   # regenerates docs/screenshots (PNG; compress with tools/compress-shots.mjs)
```

## Screenshots

`docs/screenshots/` holds captures at 1440×900, 1280×800 and 390×844: landing, all six selector states, the detail transition, all six Shop-the-Look states, cart, collection, product, story and checkout.

## Asset credits & honesty notes

See [`public/assets/ASSET_MANIFEST.md`](public/assets/ASSET_MANIFEST.md). In short:

- **Character art is not generated here.** No image-generation tool (e.g. Higgsfield) was connected. The six figures are the reference artworks supplied by the project owner, cut out locally. Outfits therefore follow the artwork, which differs from the original brief for Sunny, Sakura, Ace and Denim.
- **Ace is a photograph** of a real model; the jacket carries third-party lettering. Replace it before publishing (prompt in the manifest).
- **Product images are detail crops** of the character art, not separate product photography.
- **No idle-loop videos** (no image-to-video tool). Static art is the fallback, with a subtle breathing scale in the Shop scene.
- Prices, product names and brand are fictional.

## Known limitations

- Lighthouse / FPS targets have **not been measured**; only functional behaviour was tested.
- Blur on six large images is animated; on low-end GPUs consider reducing it.
- Tested in headless Chromium and the in-app browser only (no Safari/Firefox, no physical touch device).
- Cart size is stored per line, but there is no stock model; checkout is purely simulated.

Designed & Developed by Andreas.
