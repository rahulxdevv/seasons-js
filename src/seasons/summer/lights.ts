import type { Cleanup, MountContext } from "../../core/types";
import { clamp, createSvgEl } from "../../core/utils";

export const DEFAULT_SUMMER_LIGHT_COLORS = ["#fb7185", "#fde047", "#2dd4bf", "#fb923c"];
const WINTER_DEFAULT_LIGHT_COLORS = ["#ff4d4d", "#ffd23f", "#3ddc84", "#4da3ff"];

export interface SummerBulbLayout {
  x: number;
  y: number;
  color: string;
  outline: string;
  duration: number;
  delay: number;
}

export interface SummerLightsLayout {
  width: number;
  height: number;
  wirePixels: Array<{ x: number; y: number }>;
  bulbs: SummerBulbLayout[];
}

function isWinterDefault(colors: string[]): boolean {
  if (colors.length !== WINTER_DEFAULT_LIGHT_COLORS.length) return false;
  return colors.every((c, i) => c.trim().toLowerCase() === WINTER_DEFAULT_LIGHT_COLORS[i]);
}

function resolveSummerColors(colors: string[]): string[] {
  if (!Array.isArray(colors) || colors.length === 0 || isWinterDefault(colors)) {
    return DEFAULT_SUMMER_LIGHT_COLORS;
  }
  return colors;
}

function darkenHex(hex: string, factor = 0.56): string {
  const m = /^#([0-9a-f]{6})$/i.exec(hex.trim());
  if (!m) return "#78350f";
  const n = parseInt(m[1], 16);
  const r = Math.max(0, Math.round(((n >> 16) & 0xff) * factor));
  const g = Math.max(0, Math.round(((n >> 8) & 0xff) * factor));
  const b = Math.max(0, Math.round((n & 0xff) * factor));
  return `#${r.toString(16).padStart(2, "0")}${g.toString(16).padStart(2, "0")}${b
    .toString(16)
    .padStart(2, "0")}`;
}

/**
 * Calculate a stepped warm rope/twine curve and tropical festoon bulbs
 * beneath a target element.
 */
export function buildSummerLightsLayout(
  width: number,
  colors: string[],
  rng: () => number
): SummerLightsLayout {
  const px = 2;
  const w = Math.max(60, Math.round(width));
  const padX = Math.min(20, Math.round(w * 0.04));
  const span = Math.max(40, w - padX * 2);

  const swagCount = Math.max(1, Math.round(span / 128));
  const swagWidth = span / swagCount;
  const sagPx = 6;

  const wirePixels: Array<{ x: number; y: number }> = [];
  for (let x = padX; x < w - padX; x += px) {
    const local = ((x - padX) % swagWidth) / swagWidth;
    const rawY = Math.sin(local * Math.PI) * sagPx;
    const py = Math.round(rawY / px) * px;
    wirePixels.push({ x, y: py });
  }

  const palette = resolveSummerColors(colors);
  const bulbSpacing = clamp(w < 360 ? 38 : 44, 34, 50);
  const bulbCount = Math.max(3, Math.floor(span / bulbSpacing));
  const actualStep = span / bulbCount;
  const bulbs: SummerBulbLayout[] = [];

  for (let i = 0; i < bulbCount; i++) {
    const bx = Math.round((padX + actualStep * (i + 0.5)) / px) * px;
    const local = ((bx - padX) % swagWidth) / swagWidth;
    const by = Math.round((Math.sin(local * Math.PI) * sagPx) / px) * px;
    const color = palette[i % palette.length];

    bulbs.push({
      x: bx,
      y: by,
      color,
      outline: darkenHex(color, 0.56),
      duration: 2.0 + rng() * 1.6,
      delay: -(rng() * 3.2),
    });
  }

  return {
    width: w,
    height: 28,
    wirePixels,
    bulbs,
  };
}

/**
 * Mount warm pixel-art tropical festoon lights on a stepped twine rope.
 */
export function mountSummerLights(
  ctx: MountContext,
  el: Element,
  colors: string[],
  zIndex: number,
  instanceIndex: number
): Cleanup {
  const restorePos = ctx.ensurePositioned(el);
  const wrapper = ctx.doc.createElement("div");
  wrapper.className = ctx.reducedMotion ? "sns-sum-lights sns-still" : "sns-sum-lights";
  wrapper.setAttribute("aria-hidden", "true");
  wrapper.style.zIndex = String(zIndex);

  const svg = createSvgEl(ctx.doc, "svg", {
    class: "sns-sum-lights-svg",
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

    const rng = ctx.createRng(`summer-lights:${instanceIndex}`);
    const layout = buildSummerLightsLayout(width, colors, rng);

    svg.setAttribute("viewBox", `0 0 ${layout.width} ${layout.height}`);
    svg.style.width = `${layout.width}px`;
    svg.style.height = `${layout.height}px`;

    while (wireLayer.firstChild) wireLayer.removeChild(wireLayer.firstChild);
    while (bulbsLayer.firstChild) bulbsLayer.removeChild(bulbsLayer.firstChild);

    // Warm woven rope/twine wire
    for (let i = 0; i < layout.wirePixels.length; i++) {
      const pt = layout.wirePixels[i];
      wireLayer.appendChild(
        createSvgEl(ctx.doc, "rect", {
          x: pt.x,
          y: pt.y,
          width: 2,
          height: 2,
          fill: i % 2 === 0 ? "#b45309" : "#d97706",
        })
      );
    }

    // Tropical festoon globe bulbs hanging on tiny cords
    for (const bulb of layout.bulbs) {
      const g = createSvgEl(ctx.doc, "g", {
        class: "sns-sum-bulb-group",
        transform: `translate(${bulb.x} ${bulb.y})`,
      });
      g.style.setProperty("--sns-dur", `${bulb.duration.toFixed(2)}s`);
      g.style.setProperty("--sns-delay", `${bulb.delay.toFixed(2)}s`);

      // Twine drop stem & wooden socket cap
      g.appendChild(
        createSvgEl(ctx.doc, "rect", { x: -1, y: 2, width: 2, height: 2, fill: "#92400e" })
      );
      g.appendChild(
        createSvgEl(ctx.doc, "rect", { x: -2, y: 4, width: 4, height: 2, fill: "#78350f" })
      );

      // Soft warm glow halo
      g.appendChild(
        createSvgEl(ctx.doc, "rect", {
          class: "sns-sum-bulb-glow",
          x: -7,
          y: 5,
          width: 14,
          height: 14,
          rx: 7,
          fill: bulb.color,
          opacity: "0.3",
        })
      );

      // Rounded festoon pixel outline
      g.appendChild(
        createSvgEl(ctx.doc, "rect", { x: -4, y: 6, width: 8, height: 10, fill: bulb.outline })
      );
      g.appendChild(
        createSvgEl(ctx.doc, "rect", { x: -6, y: 8, width: 12, height: 6, fill: bulb.outline })
      );

      // Lit tropical bulb body
      const lit = createSvgEl(ctx.doc, "g", { class: "sns-sum-bulb" });
      lit.appendChild(
        createSvgEl(ctx.doc, "rect", { x: -2, y: 6, width: 4, height: 10, fill: bulb.color })
      );
      lit.appendChild(
        createSvgEl(ctx.doc, "rect", { x: -4, y: 8, width: 8, height: 6, fill: bulb.color })
      );
      // Warm cream specular pixel highlight
      lit.appendChild(
        createSvgEl(ctx.doc, "rect", {
          x: -2,
          y: 8,
          width: 2,
          height: 2,
          fill: "rgba(254, 249, 195, 0.9)",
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
