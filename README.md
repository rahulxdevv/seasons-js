# seasons-js

Add lightweight, zero-dependency seasonal decorations to any website.
**v0.1** ships with the **winter** season (snow caps, twinkling string lights, pixel-art footer scene, and optional falling snow) plus a plugin API for adding `spring`, `summer`, `autumn`, `halloween`, and more later.

## Features

- **Snow caps**: Smooth 2px pixel-art snow resting flush on top borders, wrapping rounded corners, with subtle snow drips.
- **String lights**: Stepped pixel wire with evenly spaced red, yellow, green, and blue bulbs and retro twinkle.
- **Winter footer scene**: Full-width pixel snow ground with layered pine trees, saplings, snowman, wrapped gifts, bushes, and snowy rocks.
- **Optional falling snow**: Lightweight DPR-aware `<canvas>` overlay mixing round and pixel snowflakes (`snowfall: false` by default).
- **Accessible & clean**: `pointer-events: none`, `aria-hidden="true"`, respects `prefers-reduced-motion`, single scoped `.sns-` `<style>` tag removed on `stop()`.
- **SSR-safe**: No `window`/`document` reads at import time (safe for Next.js).

## Winter Effects (v0.1)

Every effect works via `targets: { ... }` or HTML `data-seasons="..."` attributes, uses `pointer-events: none` and `aria-hidden="true"`, and cleans up completely on `stop()`.

| Effect | `targets` key | `data-seasons` token | Description |
| --- | --- | --- | --- |
| **Snow caps** | `snowCap` | `snow-cap` | Smooth 2px pixel-art snow resting flush on top borders, wrapping rounded corners, with subtle falling snow drips. |
| **String lights** | `lights` | `lights` | Stepped forest-green pixel wire with evenly spaced red/yellow/green/blue bulbs and retro `step-end` twinkle. |
| **Winter footer scene** | `scene` | `scene` | Full-width pixel snow ground with layered pine trees (with twinkling stars), saplings, snowman, wrapped gifts, bushes, and snowy rocks. |
| **Icicles** | `icicles` | `icicles` | Seeded translucent ice-blue dangling spikes with specular highlights beneath target elements. |
| **Corner frost** | `frost` | `frost` | Soft icy inset sheen with delicate 6-point hexagonal snowflake accents in the corners. |
| **Frozen glass** | `frozen` | `frozen` | Crisp icy-blue frosted rim, glacial glass tint, and animated diagonal sheen sweep. |
| **Santa hat** | `santaHat` | `santa-hat` | Tilted inline SVG Santa hat perched on the top-right corner of a brand mark/badge. |
| **Edge nature** | `edgeNature` | `edge-nature` | Swaying pixel-art frosty pine boughs with snow dusting, red holly berries, pinecones, and tiny icicles at top corners. |
| **Sparkles** | `sparkles` | `sparkles` | Optional subtle twinkling 4-point winter stars around a container (disabled under `prefers-reduced-motion`). |
| **Falling snow** | `snowfall: true` | *(global option)* | Full-viewport `<canvas>` overlay mixing soft white round snowflakes and crisp pixel snowflakes drifting top to bottom. |

## Install

```bash
npm install seasons-js
```

## Quick Start

```ts
import { seasons } from "seasons-js";

const instance = seasons.start({
  season: "winter",
  targets: {
    snowCap: [".navbar", ".navbar .active"],
    lights: ".navbar",
    scene: "footer",
  },
  snowfall: false,
  lightColors: ["#ff4d4d", "#ffd23f", "#3ddc84", "#4da3ff"],
  zIndex: 10,
});

// Removes all decorations, observers, listeners, animation frames, and styles.
instance.stop();
```

### Data-attribute mode

You can mark elements directly in HTML (enabled by default):

```html
<nav data-seasons="snow-cap lights">...</nav>
<footer data-seasons="scene">...</footer>
```

```ts
seasons.start({ season: "winter" });
```

### CDN / Plain HTML

```html
<script src="https://unpkg.com/seasons-js/dist/seasons.global.js"></script>
<script>
  const instance = window.seasons.start({
    season: "winter",
    targets: {
      snowCap: ".navbar",
      lights: ".navbar",
      scene: "footer",
    },
  });
</script>
```

## Options

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `season` | `string` | `"winter"` | Name of the registered season plugin to mount. |
| `targets` | `{ snowCap?, lights?, scene?, [effect]? }` | `{}` | CSS selector, `Element`, array, or `NodeList` for each effect. |
| `snowfall` | `boolean` | `false` | Enables the fixed pixel-snowfall `<canvas>` overlay. |
| `lightColors` | `string[]` | `["#ff4d4d", "#ffd23f", "#3ddc84", "#4da3ff"]` | Colors cycled across string light bulbs. |
| `zIndex` | `number` | `10` | Base `z-index` for injected decorations (`snowfall` uses `zIndex - 1`). |
| `seed` | `number \| string` | `42` | Deterministic seed for procedural snow caps, twinkle timing, and footer scene layout. |
| `useDataAttributes` | `boolean` | `true` | Also discover targets via `[data-seasons]`. |
| `root` | `ParentNode` | `document` | Scope element for selector and `data-seasons` queries. |

## React Usage

```tsx
import { Seasons, useSeasons } from "seasons-js/react";

// Component form
export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Seasons
        season="winter"
        targets={{
          snowCap: ".navbar",
          lights: ".navbar",
          scene: "footer",
        }}
        snowfall={false}
      />
      {children}
    </>
  );
}

// Hook form
export function App() {
  useSeasons({
    season: "winter",
    targets: { snowCap: ".navbar", lights: ".navbar", scene: "footer" },
  });
  return <div />;
}
```

## Adding a New Season

Implement the `Season` interface and register it with `registerSeason`:

```ts
import { registerSeason, seasons, type Season } from "seasons-js";

const autumn: Season = {
  name: "autumn",
  mount(ctx, options) {
    const removeCss = ctx.injectStyles(`.sns-leaf { pointer-events: none; }`);
    const targets = ctx.resolveTargets(options.targets.leaves);
    // Attach your overlays, observers, or canvas loops...
    return () => {
      removeCss();
      // Remove any injected elements / listeners here
    };
  },
};

registerSeason(autumn);
seasons.start({ season: "autumn", targets: { leaves: ".hero" } });
```

## Development

```bash
npm install
npm run typecheck
npm test
npm run build
```

Open `demo/index.html` after building to preview the winter effects.

## Credits & License

Created and maintained by **rahulxdevv**. Licensed under the [MIT License](LICENSE).
