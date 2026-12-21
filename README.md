# seasons-js

Zero-dependency pixel-art seasonal decorations for any website.
Drop in crisp SVG, CSS, and `<canvas>` themes with one function call — featuring **7 built-in seasons** (`winter`, `spring`, `summer`, `autumn`, `halloween`, `christmas`, `rainy`), **3 universal extras** (`borderGlow`, `ribbon`, `cursorTrail`), React support, SSR safety, and a clean plugin API for building your own seasons.

## Screenshots

| ❄ Winter | 🌸 Spring |
| :---: | :---: |
| ![Winter theme](docs/screenshots/winter.png) | ![Spring theme](docs/screenshots/spring.png) |

| ☀️ Summer | 🍂 Autumn |
| :---: | :---: |
| ![Summer theme](docs/screenshots/summer.png) | ![Autumn theme](docs/screenshots/autumn.png) |

| 🎃 Halloween | 🎄 Christmas |
| :---: | :---: |
| ![Halloween theme](docs/screenshots/halloween.png) | ![Christmas theme](docs/screenshots/christmas.png) |

| 🌧 Rainy |
| :---: |
| ![Rainy theme](docs/screenshots/rainy.png) |

---

## Features

- **7 built-in pixel-art seasons**: `winter`, `spring`, `summer`, `autumn`, `halloween`, `christmas`, and `rainy`.
- **Zero dependencies**: Pure TypeScript, inline SVGs, CSS animations, and lightweight DPR-aware `<canvas>` overlays.
- **Swap seasons with one line**: Unified slot names (`snowCap`, `lights`, `scene`, `icicles`, `frost`, `frozen`, `santaHat`, `sparkles`, `edgeNature`) work across **every** season, plus each season supports its own semantic aliases (`petalCap`, `waveCap`, `leafCap`, `gooCap`, `candyCap`, `rippleCap`, etc.).
- **Shared extras for every season**: Add animated `borderGlow`, corner diagonal `ribbon` badges, and interactive `cursorTrail` pointer particles to any built-in or custom season.
- **Deterministic & responsive**: Seeded procedural layouts via `seed` plus `ResizeObserver` support so caps, lights, and scenes always fit cleanly.
- **Accessible & non-blocking**: Every decoration uses `pointer-events: none` and `aria-hidden="true"`, respects `prefers-reduced-motion: reduce`, and cleans up all DOM nodes, styles, observers, listeners, and animation frames on `stop()`.
- **SSR-safe**: No `window`/`document` reads at import time (safe for Next.js, Remix, Astro, Nuxt, etc.).

---

## Installation

```bash
npm install seasons-js
# or
pnpm add seasons-js
# or
yarn add seasons-js
```

### CDN (Plain HTML)

```html
<script src="https://unpkg.com/seasons-js/dist/seasons.global.js"></script>
<script>
  const instance = window.seasons.start({
    season: "christmas",
    targets: {
      snowCap: ".navbar",
      lights: ".navbar",
      scene: "footer",
    },
    particles: true,
  });
</script>
```

---

## Quick Start

### JavaScript / TypeScript

```ts
import { seasons } from "seasons-js";

const instance = seasons.start({
  season: "winter", // "winter" | "spring" | "summer" | "autumn" | "halloween" | "christmas" | "rainy"
  targets: {
    snowCap: [".navbar", ".cta"],
    lights: ".navbar",
    santaHat: ".brand-logo",
    edgeNature: "body",
    sparkles: ".hero",
    borderGlow: ".featured-card",
    ribbon: ".featured-card",
    scene: "footer",
  },
  particles: true,
  cursorTrail: false,
  ribbonText: "NEW", // optional override (defaults to season label)
  zIndex: 10,
  seed: 42,
});

// Remove every injected element, listener, observer, canvas loop, and stylesheet.
instance.stop();
```

### HTML `data-seasons` Attributes

Enabled by default (`useDataAttributes: true`). Combine multiple space-separated tokens on any element:

```html
<nav data-seasons="snow-cap lights">
  <span class="brand" data-seasons="santa-hat">my-site</span>
</nav>

<article class="card" data-seasons="snow-cap frost border-glow ribbon">
  Featured Card
</article>

<footer data-seasons="scene"></footer>
```

```ts
import { seasons } from "seasons-js";

seasons.start({
  season: "halloween",
  particles: true,
});
```

### React (`seasons-js/react`)

Both component and hook forms are included and automatically clean up on unmount or option changes.

```tsx
import { Seasons, useSeasons } from "seasons-js/react";

// Component form
export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Seasons
        season="spring"
        targets={{
          petalCap: ".navbar",
          lights: ".navbar",
          flowerCrown: ".logo",
          scene: "footer",
        }}
        particles
      />
      {children}
    </>
  );
}

// Hook form
export function App() {
  useSeasons({
    season: "rainy",
    targets: {
      rippleCap: ".navbar",
      lights: ".navbar",
      raindrops: ".card",
      scene: "footer",
    },
    particles: true,
    cursorTrail: true,
  });

  return <main>Hello rainy day!</main>;
}
```

---

## Built-in Seasons

Every season supports the unified `winter`-compatible slot names, so switching `season` transforms your whole page immediately — **or** use each season's semantic aliases:

| Season | Top Cap | Dangling | Corners | Glass | Badge | Ambient Particles (`particles: true`) |
| --- | --- | --- | --- | --- | --- | --- |
| **`winter`** | `snowCap` | `icicles` | `frost` | `frozen` | `santaHat` | Falling snowflakes |
| **`spring`** | `petalCap` | `vines` | `blossoms` | `dewy` | `flowerCrown` | Fluttering sakura petals |
| **`summer`** | `waveCap` | `bunting` | `sunGlow` | `sunny` | `sunHat` | Floating golden sun motes |
| **`autumn`** | `leafCap` | `leafGarland` | `warmth` | `amber` | `pumpkin` | Tumbling autumn leaves |
| **`halloween`** | `gooCap` | `spiders` / `cobwebs` | `webs` | `spooky` | `witchHat` | Flying bats & eerie embers |
| **`christmas`** | `candyCap` | `ornaments` | `holly` | `festive` | `santaHat` | Snowflakes & golden stardust |
| **`rainy`** | `rippleCap` | `raindrops` | `mist` | `wet` | `umbrella` | Angled rain & puddle splashes |

---

## Shared Extra Effects (All Seasons)

These work across every built-in and custom registered season:

| Effect | `targets` key / Option | `data-seasons` token | Description |
| --- | --- | --- | --- |
| **Border Glow** | `targets.borderGlow` | `border-glow` | Subtle animated seasonal gradient border glow around cards or CTAs. |
| **Corner Ribbon** | `targets.ribbon` (+ `ribbonText`) | `ribbon` | Diagonal corner badge tinted for the active season (e.g. `WINTER`, `SPOOKY`, `FESTIVE`). |
| **Cursor Trail** | `cursorTrail: true` | *(global option)* | Lightweight `<canvas>` pointer trail spawning seasonal sparkles, petals, drops, or embers. |

---

## Options Reference

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `season` | `string` | `"winter"` | Name of the registered season plugin to mount. |
| `targets` | `SeasonTargets` | `{}` | CSS selector, `Element`, `NodeList`, or array mapped to effect names. |
| `particles` | `boolean` | `false` | Enables the season's fixed ambient particle `<canvas>` overlay. |
| `snowfall` | `boolean` | `false` | Alias for `particles` (kept for backward compatibility). |
| `cursorTrail` | `boolean` | `false` | Enables the interactive seasonal pointer particle trail. |
| `ribbonText` | `string` | Season label | Custom text override for `ribbon` corner badges. |
| `lightColors` | `string[]` | Season default | Custom color palette cycled across string light bulbs. |
| `zIndex` | `number` | `10` | Base `z-index` for injected decorations. |
| `seed` | `number \| string` | `42` | Deterministic seed for procedural layouts and animations. |
| `useDataAttributes` | `boolean` | `true` | Automatically discover targets via `[data-seasons="..."]`. |
| `root` | `ParentNode` | `document` | Scope element for selector and `data-seasons` queries. |

---

## Adding a Custom Season Plugin

Register any custom season with `registerSeason`:

```ts
import { registerSeason, seasons, type Season } from "seasons-js";

const neonNight: Season = {
  name: "neon-night",
  mount(ctx, options) {
    const removeCss = ctx.injectStyles(`
      .sns-neon-badge {
        position: absolute;
        top: 6px;
        right: 6px;
        pointer-events: none;
        color: #22d3ee;
      }
    `);

    const nodes: HTMLElement[] = [];
    for (const el of ctx.resolveTargets(options.targets.badge)) {
      const restorePos = ctx.ensurePositioned(el);
      const badge = ctx.doc.createElement("span");
      badge.className = "sns-neon-badge";
      badge.setAttribute("aria-hidden", "true");
      badge.textContent = "✦";
      el.appendChild(badge);
      nodes.push(badge);
      ctx.addCleanup(restorePos);
    }

    return () => {
      nodes.forEach((n) => n.remove());
      removeCss();
    };
  },
};

registerSeason(neonNight);
seasons.start({
  season: "neon-night",
  targets: { badge: ".card", borderGlow: ".card" },
  cursorTrail: true,
});
```

---

## Development

```bash
npm install
npm run typecheck
npm test
npm run build
```

Open [demo/index.html](demo/index.html) to explore the interactive 7-season playground with live code generation.

## Credits & License

Created and maintained by **rahulxdevv**. Licensed under the [MIT License](LICENSE).
