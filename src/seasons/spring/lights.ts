import type { Cleanup, MountContext } from "../../core/types";
import { clamp, createSvgEl } from "../../core/utils";

export const SPRING_LIGHT_COLORS = ["#f9a8d4", "#86efac", "#fde047", "#c4b5fd"];

const WINTER_DEFAULT_LIGHT_COLORS = ["#ff4d4d", "#ffd23f", "#3ddc84", "#4da3ff"];

export function resolveSpringLightColors(colors?: string[]): string[] {
  if (!colors || colors.length === 0) return [...SPRING_LIGHT_COLORS];
  const isWinterDefault =
    colors.length === WINTER_DEFAULT_LIGHT_COLORS.length &&
    colors.every((c, i) => c.toLowerCase() === WINTER_DEFAULT_LIGHT_COLORS[i]);
  return isWinterDefault ? [...SPRING_LIGHT_COLORS] : colors;
}

export interface SpringBulbLayout {
  x: number;
  y: number;
  color: string;
  outline: string;
  duration: number;
  delay: number;
}

export interface SpringLightsLayout {
  width: number;
  height: number;
  wirePixels: Array<{ x: number; y: number }>;
  leaves: Array<{ x: number; y: number; side: -1 | 1; light: boolean }>;
  bulbs: SpringBulbLayout[];
}

function darkenHex(hex: string, factor = 0.6): string {
  const m = /^#([0-9a-f]{6})$/i.exec(hex.trim());
  if (!m) return "#166534";
  const n = parseInt(m[1], 16);
  const r = Math.max(0, Math.round(((n >> 16) & 0xff) * factor));
  const g = Math.max(0, Math.round(((n >> 8) & 0xff) * factor));
  const b = Math.max(0, Math.round((n & 0xff) * factor));
  return `#${r.toString(16).padStart(2, "0")}${g.toString(16).padStart(2, "0")}${b
    .toString(16)
    .padStart(2, "0")}`;
}

/**
 * Calculate a stepped vine-green wire curve with tiny sprout leaves and
 * pastel fairy bulbs hanging evenly beneath a target element.
 */
export function buildSpringLightsLayout(
  width: number,
  colors: string[],
  rng: () => number
): SpringLightsLayout {
  const px = 2;
  const w = Math.max(60, Math.round(width));
  const padX = Math.min(20, Math.round(w * 0.04));
  const span = Math.max(40, w - padX * 2);

  const swagCount = Math.max(1, Math.round(span / 120));
  const swagWidth = span / swagCount;
  const sagPx = 4;

  const wirePixels: Array<{ x: number; y: number }> = [];
  for (let x = padX; x < w - padX; x += px) {
    const local = ((x - padX) % swagWidth) / swagWidth;
    const rawY = Math.sin(local * Math.PI) * sagPx;
    const py = Math.round(rawY / px) * px;
    wirePixels.push({ x, y: py });
  }

  const leaves: Array<{ x: number; y: number; side: -1 | 1; light: boolean }> = [];
  for (let i = 0; i < wirePixels.length; i += 8) {
    const pt = wirePixels[i];
    leaves.push({
      x: pt.x,
      y: pt.y,
      side: (i / 8) % 2 === 0 ? -1 : 1,
      light: rng() > 0.45,
    });
  }

  const palette = resolveSpringLightColors(colors);
  const bulbSpacing = clamp(w < 360 ? 34 : 38, 30, 44);
  const bulbCount = Math.max(3, Math.floor(span / bulbSpacing));
  const actualStep = span / bulbCount;
  const bulbs: SpringBulbLayout[] = [];

  for (let i = 0; i < bulbCount; i++) {
    const bx = Math.round((padX + actualStep * (i + 0.5)) / px) * px;
    const local = ((bx - padX) % swagWidth) / swagWidth;
    const by = Math.round((Math.sin(local * Math.PI) * sagPx) / px) * px;
    const color = palette[i % palette.length];

    bulbs.push({
      x: bx,
      y: by,
      color,
      outline: darkenHex(color, 0.58),
      duration: 1.9 + rng() * 1.5,
      delay: -(rng() * 3.2),
    });
  }

  return {
    width: w,
    height: 24,
    wirePixels,
    leaves,
    bulbs,
  };
}

/**
 * Mount a stepped vine-green string of twinkling pastel spring fairy bulbs
 * beneath a target element.
 */
export function mountSpringLights(
  ctx: MountContext,
  el: Element,
  colors: string[],
  zIndex: number,
  idx: number
): Cleanup {
  const restorePos = ctx.ensurePositioned(el);
  const wrapper = ctx.doc.createElement("div");
  wrapper.className = ctx.reducedMotion ? "sns-spr-lights sns-still" : "sns-spr-lights";
  wrapper.setAttribute("aria-hidden", "true");
  wrapper.style.zIndex = String(zIndex);

  const svg = createSvgEl(ctx.doc, "svg", {
    class: "sns-spr-lights-svg",
    focusable: "false",
    "aria-hidden": "true",
    "shape-rendering": "crispEdges",
  });

  const wireLayer = createSvgEl(ctx.doc, "g");
  const leafLayer = createSvgEl(ctx.doc, "g");
  const bulbsLayer = createSvgEl(ctx.doc, "g");
  svg.appendChild(wireLayer);
  svg.appendChild(leafLayer);
  svg.appendChild(bulbsLayer);

  wrapper.appendChild(svg);
  el.appendChild(wrapper);

  const render = (rect: DOMRectReadOnly) => {
    const htmlEl = el as HTMLElement;
    const width = rect.width || htmlEl.offsetWidth || 0;
    if (width < 48) return;

    const rng = ctx.createRng(`spring-lights:${idx}`);
    const layout = buildSpringLightsLayout(width, colors, rng);

    svg.setAttribute("viewBox", `0 0 ${layout.width} ${layout.height}`);
    svg.style.width = `${layout.width}px`;
    svg.style.height = `${layout.height}px`;

    while (wireLayer.firstChild) wireLayer.removeChild(wireLayer.firstChild);
    while (leafLayer.firstChild) leafLayer.removeChild(leafLayer.firstChild);
    while (bulbsLayer.firstChild) bulbsLayer.removeChild(bulbsLayer.firstChild);

    // Stepped vine-green wire
    for (const pt of layout.wirePixels) {
      wireLayer.appendChild(
        createSvgEl(ctx.doc, "rect", {
          x: pt.x,
          y: pt.y,
          width: 2,
          height: 2,
          fill: "#15803d",
        })
      );
    }

    // Tiny vine sprout leaves
    for (const lf of layout.leaves) {
      leafLayer.appendChild(
        createSvgEl(ctx.doc, "rect", {
          x: lf.x + (lf.side > 0 ? 2 : -2),
          y: lf.y + 2,
          width: 2,
          height: 2,
          fill: lf.light ? "#4ade80" : "#22c55e",
        })
      );
    }

    // Soft twinkling pastel fairy bulbs
    for (const bulb of layout.bulbs) {
      const g = createSvgEl(ctx.doc, "g", {
        class: "sns-spr-bulb-group",
        transform: `translate(${bulb.x} ${bulb.y})`,
      });
      g.style.setProperty("--sns-dur", `${bulb.duration.toFixed(2)}s`);
      g.style.setProperty("--sns-delay", `${bulb.delay.toFixed(2)}s`);

      // Leaf-green socket calyx
      g.appendChild(
        createSvgEl(ctx.doc, "rect", { x: -2, y: 2, width: 4, height: 2, fill: "#166534" })
      );

      // Soft pastel aura glow
      g.appendChild(
        createSvgEl(ctx.doc, "rect", {
          class: "sns-spr-bulb-glow",
          x: -6,
          y: 3,
          width: 12,
          height: 12,
          rx: 6,
          fill: bulb.color,
          opacity: "0.3",
        })
      );

      // Subtle tinted outline
      g.appendChild(
        createSvgEl(ctx.doc, "rect", { x: -4, y: 4, width: 8, height: 8, fill: bulb.outline })
      );
      g.appendChild(
        createSvgEl(ctx.doc, "rect", { x: -6, y: 6, width: 12, height: 4, fill: bulb.outline })
      );
      g.appendChild(
        createSvgEl(ctx.doc, "rect", { x: -2, y: 12, width: 4, height: 2, fill: bulb.outline })
      );

      // Lit pastel bulb body
      const lit = createSvgEl(ctx.doc, "g", { class: "sns-spr-bulb" });
      lit.appendChild(
        createSvgEl(ctx.doc, "rect", { x: -2, y: 4, width: 4, height: 8, fill: bulb.color })
      );
      lit.appendChild(
        createSvgEl(ctx.doc, "rect", { x: -4, y: 6, width: 8, height: 4, fill: bulb.color })
      );
      // Bright pixel specular dot
      lit.appendChild(
        createSvgEl(ctx.doc, "rect", { x: -2, y: 6, width: 2, height: 2, fill: "rgba(255,255,255,0.88)" })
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
