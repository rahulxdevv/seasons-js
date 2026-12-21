import type { Cleanup, MountContext } from "../../core/types";
import { clamp, createSvgEl, DEFAULT_LIGHT_COLORS } from "../../core/utils";

export const DEFAULT_HALLOWEEN_LIGHT_COLORS = [
  "#f97316",
  "#a855f7",
  "#84cc16",
  "#fde047",
];

export interface HalloweenBulbLayout {
  x: number;
  y: number;
  color: string;
  outline: string;
  duration: number;
  delay: number;
}

export interface HalloweenLightsLayout {
  width: number;
  height: number;
  wirePixels: Array<{ x: number; y: number }>;
  bulbs: HalloweenBulbLayout[];
}

function isWinterDefaultPalette(colors: string[]): boolean {
  if (!colors || colors.length !== DEFAULT_LIGHT_COLORS.length) return false;
  return colors.every((c, i) => c.toLowerCase() === DEFAULT_LIGHT_COLORS[i].toLowerCase());
}

function darkenHex(hex: string, factor = 0.45): string {
  const m = /^#([0-9a-f]{6})$/i.exec(hex.trim());
  if (!m) return "#1e1b4b";
  const n = parseInt(m[1], 16);
  const r = Math.max(0, Math.round(((n >> 16) & 0xff) * factor));
  const g = Math.max(0, Math.round(((n >> 8) & 0xff) * factor));
  const b = Math.max(0, Math.round((n & 0xff) * factor));
  return `#${r.toString(16).padStart(2, "0")}${g.toString(16).padStart(2, "0")}${b
    .toString(16)
    .padStart(2, "0")}`;
}

/**
 * Calculate a stepped dark iron wire and evenly spaced eerie flickering bulbs.
 */
export function buildHalloweenLightsLayout(
  width: number,
  colors: string[],
  rng: () => number
): HalloweenLightsLayout {
  const px = 2;
  const w = Math.max(60, Math.round(width));
  const padX = Math.min(20, Math.round(w * 0.04));
  const span = Math.max(40, w - padX * 2);

  const palette =
    colors.length === 0 || isWinterDefaultPalette(colors)
      ? DEFAULT_HALLOWEEN_LIGHT_COLORS
      : colors;

  const swagCount = Math.max(1, Math.round(span / 116));
  const swagWidth = span / swagCount;
  const sagPx = 4;

  const wirePixels: Array<{ x: number; y: number }> = [];
  for (let x = padX; x < w - padX; x += px) {
    const local = ((x - padX) % swagWidth) / swagWidth;
    const py = Math.round((Math.sin(local * Math.PI) * sagPx) / px) * px;
    wirePixels.push({ x, y: py });
  }

  const bulbSpacing = clamp(w < 360 ? 34 : 38, 30, 44);
  const bulbCount = Math.max(3, Math.floor(span / bulbSpacing));
  const actualStep = span / bulbCount;
  const bulbs: HalloweenBulbLayout[] = [];

  for (let i = 0; i < bulbCount; i++) {
    const bx = Math.round((padX + actualStep * (i + 0.5)) / px) * px;
    const local = ((bx - padX) % swagWidth) / swagWidth;
    const by = Math.round((Math.sin(local * Math.PI) * sagPx) / px) * px;
    const color = palette[i % palette.length];

    bulbs.push({
      x: bx,
      y: by,
      color,
      outline: darkenHex(color, 0.45),
      duration: 1.8 + rng() * 1.8,
      delay: -(rng() * 3.5),
    });
  }

  return {
    width: w,
    height: 24,
    wirePixels,
    bulbs,
  };
}

/**
 * Mount spooky flickering Halloween string lights beneath a target element.
 */
export function mountHalloweenLights(
  ctx: MountContext,
  el: Element,
  colors: string[],
  zIndex: number,
  instanceIndex: number
): Cleanup {
  const restorePos = ctx.ensurePositioned(el);
  const wrapper = ctx.doc.createElement("div");
  wrapper.className = ctx.reducedMotion ? "sns-hal-lights sns-still" : "sns-hal-lights";
  wrapper.setAttribute("aria-hidden", "true");
  wrapper.style.zIndex = String(zIndex);

  const svg = createSvgEl(ctx.doc, "svg", {
    class: "sns-hal-lights-svg",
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

    const rng = ctx.createRng(`hal-lights:${instanceIndex}`);
    const layout = buildHalloweenLightsLayout(width, colors, rng);

    svg.setAttribute("viewBox", `0 0 ${layout.width} ${layout.height}`);
    svg.style.width = `${layout.width}px`;
    svg.style.height = `${layout.height}px`;

    while (wireLayer.firstChild) wireLayer.removeChild(wireLayer.firstChild);
    while (bulbsLayer.firstChild) bulbsLayer.removeChild(bulbsLayer.firstChild);

    // Dark iron stepped wire
    for (const pt of layout.wirePixels) {
      wireLayer.appendChild(
        createSvgEl(ctx.doc, "rect", {
          x: pt.x,
          y: pt.y,
          width: 2,
          height: 2,
          fill: "#1f2937",
        })
      );
    }

    for (const bulb of layout.bulbs) {
      const g = createSvgEl(ctx.doc, "g", {
        class: "sns-hal-bulb-group",
        transform: `translate(${bulb.x} ${bulb.y})`,
      });
      g.style.setProperty("--sns-dur", `${bulb.duration.toFixed(2)}s`);
      g.style.setProperty("--sns-delay", `${bulb.delay.toFixed(2)}s`);

      // Dark iron socket cap
      g.appendChild(
        createSvgEl(ctx.doc, "rect", { x: -2, y: 2, width: 4, height: 2, fill: "#0f172a" })
      );

      // Eerie colored halo
      g.appendChild(
        createSvgEl(ctx.doc, "rect", {
          class: "sns-hal-bulb-glow",
          x: -6,
          y: 3,
          width: 12,
          height: 12,
          rx: 6,
          fill: bulb.color,
          opacity: "0.3",
        })
      );

      // Crisp dark outline
      g.appendChild(
        createSvgEl(ctx.doc, "rect", { x: -4, y: 4, width: 8, height: 8, fill: bulb.outline })
      );
      g.appendChild(
        createSvgEl(ctx.doc, "rect", { x: -6, y: 6, width: 12, height: 4, fill: bulb.outline })
      );
      g.appendChild(
        createSvgEl(ctx.doc, "rect", { x: -2, y: 12, width: 4, height: 2, fill: bulb.outline })
      );

      // Glowing pixel bulb body
      const lit = createSvgEl(ctx.doc, "g", { class: "sns-hal-bulb" });
      lit.appendChild(
        createSvgEl(ctx.doc, "rect", { x: -2, y: 4, width: 4, height: 8, fill: bulb.color })
      );
      lit.appendChild(
        createSvgEl(ctx.doc, "rect", { x: -4, y: 6, width: 8, height: 4, fill: bulb.color })
      );
      lit.appendChild(
        createSvgEl(ctx.doc, "rect", { x: -2, y: 6, width: 2, height: 2, fill: "rgba(248,250,252,0.85)" })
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
