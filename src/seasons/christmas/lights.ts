import type { Cleanup, MountContext } from "../../core/types";
import { clamp, createSvgEl, DEFAULT_LIGHT_COLORS } from "../../core/utils";

export const DEFAULT_CHRISTMAS_LIGHT_COLORS = ["#ef4444", "#facc15", "#22c55e", "#fef9c3"];

export interface ChristmasBulbLayout {
  x: number;
  y: number;
  color: string;
  outline: string;
  duration: number;
  delay: number;
}

export interface ChristmasLightsLayout {
  width: number;
  height: number;
  wirePixels: Array<{ x: number; y: number; needle: boolean }>;
  bulbs: ChristmasBulbLayout[];
}

function darkenHex(hex: string, factor = 0.52): string {
  const m = /^#([0-9a-f]{6})$/i.exec(hex.trim());
  if (!m) return "#1e293b";
  const n = parseInt(m[1], 16);
  const r = Math.max(0, Math.round(((n >> 16) & 0xff) * factor));
  const g = Math.max(0, Math.round(((n >> 8) & 0xff) * factor));
  const b = Math.max(0, Math.round((n & 0xff) * factor));
  return `#${r.toString(16).padStart(2, "0")}${g.toString(16).padStart(2, "0")}${b
    .toString(16)
    .padStart(2, "0")}`;
}

function resolveChristmasColors(colors: string[]): string[] {
  const isDefaultWinter =
    colors.length === DEFAULT_LIGHT_COLORS.length &&
    colors.every((c, i) => c.toLowerCase() === DEFAULT_LIGHT_COLORS[i].toLowerCase());
  if (isDefaultWinter || colors.length === 0) {
    return [...DEFAULT_CHRISTMAS_LIGHT_COLORS];
  }
  return colors;
}

/**
 * Calculate a stepped evergreen pine-garland wire with evenly spaced warm
 * Christmas bulbs beneath a target element.
 */
export function buildChristmasLightsLayout(
  width: number,
  colors: string[],
  rng: () => number
): ChristmasLightsLayout {
  const px = 2;
  const w = Math.max(60, Math.round(width));
  const padX = Math.min(20, Math.round(w * 0.04));
  const span = Math.max(40, w - padX * 2);

  const swagCount = Math.max(1, Math.round(span / 118));
  const swagWidth = span / swagCount;
  const sagPx = 4;

  const wirePixels: Array<{ x: number; y: number; needle: boolean }> = [];
  for (let x = padX; x < w - padX; x += px) {
    const local = ((x - padX) % swagWidth) / swagWidth;
    const rawY = Math.sin(local * Math.PI) * sagPx;
    const py = Math.round(rawY / px) * px;
    const needle = ((x - padX) / px) % 3 === 1;
    wirePixels.push({ x, y: py, needle });
  }

  const palette = resolveChristmasColors(colors);
  const bulbSpacing = clamp(w < 360 ? 32 : 36, 28, 42);
  const bulbCount = Math.max(3, Math.floor(span / bulbSpacing));
  const actualStep = span / bulbCount;
  const bulbs: ChristmasBulbLayout[] = [];

  for (let i = 0; i < bulbCount; i++) {
    const bx = Math.round((padX + actualStep * (i + 0.5)) / px) * px;
    const local = ((bx - padX) % swagWidth) / swagWidth;
    const by = Math.round((Math.sin(local * Math.PI) * sagPx) / px) * px;
    const color = palette[i % palette.length];

    bulbs.push({
      x: bx,
      y: by,
      color,
      outline: darkenHex(color, 0.5),
      duration: 1.7 + rng() * 1.3,
      delay: -(rng() * 3.0),
    });
  }

  return {
    width: w,
    height: 26,
    wirePixels,
    bulbs,
  };
}

/**
 * Mount a stepped evergreen pine-garland wire with warm twinkling red, gold,
 * emerald, and snow-white Christmas bulbs beneath a target element.
 */
export function mountChristmasLights(
  ctx: MountContext,
  el: Element,
  colors: string[],
  zIndex: number,
  instanceIndex: number
): Cleanup {
  const restorePos = ctx.ensurePositioned(el);
  const wrapper = ctx.doc.createElement("div");
  wrapper.className = ctx.reducedMotion
    ? "sns-xmas-lights sns-still"
    : "sns-xmas-lights";
  wrapper.setAttribute("aria-hidden", "true");
  wrapper.style.zIndex = String(zIndex);

  const svg = createSvgEl(ctx.doc, "svg", {
    class: "sns-xmas-lights-svg",
    focusable: "false",
    "aria-hidden": "true",
    "shape-rendering": "crispEdges",
  });

  const wireLayer = createSvgEl(ctx.doc, "g");
  const bulbsLayer = createSvgEl(ctx.doc, "g");
  svg.appendChild(wireLayer);
  svg.appendChild(bulbsLayer);

  wrapper.appendChild(svg);
  el.appendChild(wrapper);

  const render = (rect: DOMRectReadOnly) => {
    const htmlEl = el as HTMLElement;
    const width = rect.width || htmlEl.offsetWidth || 0;
    if (width < 48) return;

    const rng = ctx.createRng(`xmas-lights:${instanceIndex}`);
    const layout = buildChristmasLightsLayout(width, colors, rng);

    svg.setAttribute("viewBox", `0 0 ${layout.width} ${layout.height}`);
    svg.style.width = `${layout.width}px`;
    svg.style.height = `${layout.height}px`;

    while (wireLayer.firstChild) wireLayer.removeChild(wireLayer.firstChild);
    while (bulbsLayer.firstChild) bulbsLayer.removeChild(bulbsLayer.firstChild);

    // Stepped evergreen pine-garland cord with tiny needle tufts
    for (const pt of layout.wirePixels) {
      wireLayer.appendChild(
        createSvgEl(ctx.doc, "rect", {
          x: pt.x,
          y: pt.y,
          width: 2,
          height: 2,
          fill: "#14532d",
        })
      );
      if (pt.needle) {
        wireLayer.appendChild(
          createSvgEl(ctx.doc, "rect", {
            x: pt.x,
            y: pt.y + 2,
            width: 2,
            height: 2,
            fill: "#15803d",
          })
        );
        wireLayer.appendChild(
          createSvgEl(ctx.doc, "rect", {
            x: pt.x,
            y: pt.y - 1,
            width: 2,
            height: 1,
            fill: "#16a34a",
          })
        );
      }
    }

    // Classic warm holiday bulbs with crisp pixel outline and soft glow
    for (const bulb of layout.bulbs) {
      const g = createSvgEl(ctx.doc, "g", {
        class: "sns-xmas-bulb-group",
        transform: `translate(${bulb.x} ${bulb.y})`,
      });
      g.style.setProperty("--sns-xmas-dur", `${bulb.duration.toFixed(2)}s`);
      g.style.setProperty("--sns-xmas-delay", `${bulb.delay.toFixed(2)}s`);

      // Brass/gold socket cap
      g.appendChild(
        createSvgEl(ctx.doc, "rect", { x: -2, y: 2, width: 4, height: 2, fill: "#ca8a04" })
      );

      // Warm ambient glow halo
      g.appendChild(
        createSvgEl(ctx.doc, "rect", {
          class: "sns-xmas-bulb-glow",
          x: -6,
          y: 3,
          width: 12,
          height: 12,
          rx: 6,
          fill: bulb.color,
          opacity: "0.34",
        })
      );

      // Dark-tinted pixel outline
      g.appendChild(
        createSvgEl(ctx.doc, "rect", { x: -4, y: 4, width: 8, height: 8, fill: bulb.outline })
      );
      g.appendChild(
        createSvgEl(ctx.doc, "rect", { x: -6, y: 6, width: 12, height: 4, fill: bulb.outline })
      );
      g.appendChild(
        createSvgEl(ctx.doc, "rect", { x: -2, y: 12, width: 4, height: 2, fill: bulb.outline })
      );

      // Lit festive bulb body
      const lit = createSvgEl(ctx.doc, "g", { class: "sns-xmas-bulb" });
      lit.appendChild(
        createSvgEl(ctx.doc, "rect", { x: -2, y: 4, width: 4, height: 8, fill: bulb.color })
      );
      lit.appendChild(
        createSvgEl(ctx.doc, "rect", { x: -4, y: 6, width: 8, height: 4, fill: bulb.color })
      );
      lit.appendChild(
        createSvgEl(ctx.doc, "rect", {
          x: -2,
          y: 6,
          width: 2,
          height: 2,
          fill: "rgba(255,255,255,0.88)",
        })
      );

      g.appendChild(lit);
      bulbsLayer.appendChild(g);
    }
  };

  const stopResize = ctx.observeResize(el, render);

  return () => {
    stopResize();
    wrapper.remove();
    restorePos();
  };
}
