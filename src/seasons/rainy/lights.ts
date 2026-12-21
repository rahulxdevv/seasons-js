import type { Cleanup, MountContext } from "../../core/types";
import { clamp, createSvgEl } from "../../core/utils";

export const DEFAULT_RAINY_LIGHT_COLORS = ["#fbbf24", "#38bdf8", "#5eead4", "#fde68a"];

const WINTER_DEFAULT_LIGHT_COLORS = ["#ff4d4d", "#ffd23f", "#3ddc84", "#4da3ff"];

function resolveRainyLightColors(colors?: string[]): string[] {
  if (!colors || colors.length === 0) return [...DEFAULT_RAINY_LIGHT_COLORS];
  const isWinterDefault =
    colors.length === WINTER_DEFAULT_LIGHT_COLORS.length &&
    colors.every((c, i) => c.toLowerCase() === WINTER_DEFAULT_LIGHT_COLORS[i]);
  return isWinterDefault ? [...DEFAULT_RAINY_LIGHT_COLORS] : colors;
}

export interface RainyBulbLayout {
  x: number;
  y: number;
  color: string;
  outline: string;
  duration: number;
  delay: number;
}

export interface RainyLightsLayout {
  width: number;
  height: number;
  wirePixels: Array<{ x: number; y: number }>;
  bulbs: RainyBulbLayout[];
}

function darkenHex(hex: string, factor = 0.5): string {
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

/**
 * Calculate a stepped dark-slate wire and cozy café lantern bulbs
 * hanging beneath a target element.
 */
export function buildRainyLightsLayout(
  width: number,
  colors: string[],
  rng: () => number
): RainyLightsLayout {
  const px = 2;
  const w = Math.max(60, Math.round(width));
  const padX = Math.min(20, Math.round(w * 0.04));
  const span = Math.max(40, w - padX * 2);

  const swagCount = Math.max(1, Math.round(span / 124));
  const swagWidth = span / swagCount;
  const sagPx = 4;

  const wirePixels: Array<{ x: number; y: number }> = [];
  for (let x = padX; x < w - padX; x += px) {
    const local = ((x - padX) % swagWidth) / swagWidth;
    const rawY = Math.sin(local * Math.PI) * sagPx;
    const py = Math.round(rawY / px) * px;
    wirePixels.push({ x, y: py });
  }

  const palette = resolveRainyLightColors(colors);
  const bulbSpacing = clamp(w < 360 ? 36 : 42, 32, 48);
  const bulbCount = Math.max(3, Math.floor(span / bulbSpacing));
  const actualStep = span / bulbCount;
  const bulbs: RainyBulbLayout[] = [];

  for (let i = 0; i < bulbCount; i++) {
    const bx = Math.round((padX + actualStep * (i + 0.5)) / px) * px;
    const local = ((bx - padX) % swagWidth) / swagWidth;
    const by = Math.round((Math.sin(local * Math.PI) * sagPx) / px) * px;
    const color = palette[i % palette.length];

    bulbs.push({
      x: bx,
      y: by,
      color,
      outline: darkenHex(color, 0.48),
      duration: 2.2 + rng() * 1.8,
      delay: -(rng() * 3.6),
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
 * Mount cozy rain-softened café lantern string lights beneath `el`.
 */
export function mountRainyLights(
  ctx: MountContext,
  el: Element,
  colors: string[],
  zIndex: number,
  instanceIndex: number
): Cleanup {
  const restorePos = ctx.ensurePositioned(el);
  const wrapper = ctx.doc.createElement("div");
  wrapper.className = ctx.reducedMotion
    ? "sns-rain-lights sns-still"
    : "sns-rain-lights";
  wrapper.setAttribute("aria-hidden", "true");
  wrapper.style.zIndex = String(zIndex);

  const svg = createSvgEl(ctx.doc, "svg", {
    class: "sns-rain-lights-svg",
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

    const rng = ctx.createRng(`rain-lights:${instanceIndex}`);
    const layout = buildRainyLightsLayout(width, colors, rng);

    svg.setAttribute("viewBox", `0 0 ${layout.width} ${layout.height}`);
    svg.style.width = `${layout.width}px`;
    svg.style.height = `${layout.height}px`;

    while (wireLayer.firstChild) wireLayer.removeChild(wireLayer.firstChild);
    while (bulbsLayer.firstChild) bulbsLayer.removeChild(bulbsLayer.firstChild);

    // Dark slate stepped wire
    for (const pt of layout.wirePixels) {
      wireLayer.appendChild(
        createSvgEl(ctx.doc, "rect", {
          x: pt.x,
          y: pt.y,
          width: 2,
          height: 2,
          fill: "#1e293b",
        })
      );
    }

    // Café lantern bulbs with soft misty halo
    for (const bulb of layout.bulbs) {
      const g = createSvgEl(ctx.doc, "g", {
        class: "sns-rain-bulb-group",
        transform: `translate(${bulb.x} ${bulb.y})`,
      });
      g.style.setProperty("--sns-rain-dur", `${bulb.duration.toFixed(2)}s`);
      g.style.setProperty("--sns-rain-delay", `${bulb.delay.toFixed(2)}s`);

      // Lantern stem & slate cap
      g.appendChild(
        createSvgEl(ctx.doc, "rect", { x: -1, y: 2, width: 2, height: 2, fill: "#334155" })
      );
      g.appendChild(
        createSvgEl(ctx.doc, "rect", { x: -4, y: 4, width: 8, height: 2, fill: "#1e293b" })
      );

      // Soft warm/cool misty halo
      g.appendChild(
        createSvgEl(ctx.doc, "rect", {
          class: "sns-rain-bulb-glow",
          x: -7,
          y: 4,
          width: 14,
          height: 14,
          rx: 7,
          fill: bulb.color,
          opacity: "0.3",
        })
      );

      // Lantern frame outline
      g.appendChild(
        createSvgEl(ctx.doc, "rect", { x: -4, y: 6, width: 8, height: 8, fill: bulb.outline })
      );
      g.appendChild(
        createSvgEl(ctx.doc, "rect", { x: -2, y: 14, width: 4, height: 2, fill: "#334155" })
      );

      // Glowing lantern core
      const lit = createSvgEl(ctx.doc, "g", { class: "sns-rain-bulb" });
      lit.appendChild(
        createSvgEl(ctx.doc, "rect", { x: -2, y: 6, width: 4, height: 8, fill: bulb.color })
      );
      lit.appendChild(
        createSvgEl(ctx.doc, "rect", { x: -2, y: 8, width: 2, height: 2, fill: "#f8fafc", opacity: "0.85" })
      );
      g.appendChild(lit);

      // Tiny hanging raindrop on every other lantern
      if (bulb.x % 4 === 0) {
        g.appendChild(
          createSvgEl(ctx.doc, "rect", {
            x: 0,
            y: 16,
            width: 2,
            height: 2,
            fill: "#7dd3fc",
            opacity: "0.8",
          })
        );
      }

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
