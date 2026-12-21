import type { Cleanup, MountContext } from "../../core/types";
import { clamp, createSvgEl } from "../../core/utils";

export const DEFAULT_AUTUMN_LIGHT_COLORS = ["#f59e0b", "#ea580c", "#fde68a", "#dc2626"];
const WINTER_DEFAULT_LIGHTS = ["#ff4d4d", "#ffd23f", "#3ddc84", "#4da3ff"];

export interface AutumnBulbLayout {
  x: number;
  y: number;
  color: string;
  outline: string;
  duration: number;
  delay: number;
}

export interface AutumnStringLightsLayout {
  width: number;
  height: number;
  wirePixels: Array<{ x: number; y: number }>;
  bulbs: AutumnBulbLayout[];
}

function isWinterDefaultColors(colors: string[]): boolean {
  if (colors.length !== WINTER_DEFAULT_LIGHTS.length) return false;
  return colors.every((c, i) => c.trim().toLowerCase() === WINTER_DEFAULT_LIGHTS[i]);
}

function darkenHex(hex: string, factor = 0.48): string {
  const m = /^#([0-9a-f]{6})$/i.exec(hex.trim());
  if (!m) return "#451a03";
  const n = parseInt(m[1], 16);
  const r = Math.max(0, Math.round(((n >> 16) & 0xff) * factor));
  const g = Math.max(0, Math.round(((n >> 8) & 0xff) * factor));
  const b = Math.max(0, Math.round((n & 0xff) * factor));
  return `#${r.toString(16).padStart(2, "0")}${g.toString(16).padStart(2, "0")}${b
    .toString(16)
    .padStart(2, "0")}`;
}

/**
 * Calculate a rustic stepped dark-bark wire with warm Edison/harvest bulbs.
 */
export function buildAutumnLightsLayout(
  width: number,
  colors: string[],
  rng: () => number
): AutumnStringLightsLayout {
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

  const palette = isWinterDefaultColors(colors) || colors.length === 0
    ? DEFAULT_AUTUMN_LIGHT_COLORS
    : colors;

  const bulbSpacing = clamp(w < 360 ? 34 : 40, 30, 46);
  const bulbCount = Math.max(3, Math.floor(span / bulbSpacing));
  const actualStep = span / bulbCount;
  const bulbs: AutumnBulbLayout[] = [];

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
      duration: 2.0 + rng() * 1.6,
      delay: -(rng() * 3.5),
    });
  }

  return { width: w, height: 26, wirePixels, bulbs };
}

/**
 * Mount a rustic dark-bark wire with cozy warm Edison/harvest bulbs beneath a target element.
 */
export function mountAutumnLights(
  ctx: MountContext,
  el: Element,
  colors: string[],
  zIndex: number,
  instanceIndex: number
): Cleanup {
  const restorePos = ctx.ensurePositioned(el);
  const wrapper = ctx.doc.createElement("div");
  wrapper.className = ctx.reducedMotion ? "sns-aut-lights sns-still" : "sns-aut-lights";
  wrapper.setAttribute("aria-hidden", "true");
  wrapper.style.zIndex = String(zIndex);

  const svg = createSvgEl(ctx.doc, "svg", {
    class: "sns-aut-lights-svg",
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

    const rng = ctx.createRng(`aut-lights:${instanceIndex}`);
    const layout = buildAutumnLightsLayout(width, colors, rng);

    svg.setAttribute("viewBox", `0 0 ${layout.width} ${layout.height}`);
    svg.style.width = `${layout.width}px`;
    svg.style.height = `${layout.height}px`;

    while (wireLayer.firstChild) wireLayer.removeChild(wireLayer.firstChild);
    while (bulbsLayer.firstChild) bulbsLayer.removeChild(bulbsLayer.firstChild);

    // Rustic dark-bark stepped wire
    for (const pt of layout.wirePixels) {
      wireLayer.appendChild(
        createSvgEl(ctx.doc, "rect", {
          x: pt.x,
          y: pt.y,
          width: 2,
          height: 2,
          fill: "#451a03",
        })
      );
    }

    // Small muted sage accent leaf tucked next to every 3rd bulb
    layout.bulbs.forEach((bulb, i) => {
      if (i % 3 === 1) {
        wireLayer.appendChild(
          createSvgEl(ctx.doc, "rect", {
            x: bulb.x + 6,
            y: bulb.y + 2,
            width: 4,
            height: 2,
            fill: "#65a30d",
          })
        );
      }

      const g = createSvgEl(ctx.doc, "g", {
        class: "sns-aut-bulb-group",
        transform: `translate(${bulb.x} ${bulb.y})`,
      });
      g.style.setProperty("--sns-dur", `${bulb.duration.toFixed(2)}s`);
      g.style.setProperty("--sns-delay", `${bulb.delay.toFixed(2)}s`);

      // Warm bronze Edison socket cap
      g.appendChild(
        createSvgEl(ctx.doc, "rect", { x: -2, y: 2, width: 4, height: 4, fill: "#78350f" })
      );
      g.appendChild(
        createSvgEl(ctx.doc, "rect", { x: -2, y: 2, width: 4, height: 2, fill: "#451a03" })
      );

      // Cozy amber ambient glow
      g.appendChild(
        createSvgEl(ctx.doc, "rect", {
          class: "sns-aut-bulb-glow",
          x: -7,
          y: 4,
          width: 14,
          height: 14,
          rx: 7,
          fill: bulb.color,
          opacity: "0.32",
        })
      );

      // Edison globe outline
      g.appendChild(
        createSvgEl(ctx.doc, "rect", { x: -4, y: 6, width: 8, height: 8, fill: bulb.outline })
      );
      g.appendChild(
        createSvgEl(ctx.doc, "rect", { x: -6, y: 8, width: 12, height: 4, fill: bulb.outline })
      );
      g.appendChild(
        createSvgEl(ctx.doc, "rect", { x: -2, y: 14, width: 4, height: 2, fill: bulb.outline })
      );

      // Glowing filament bulb body
      const lit = createSvgEl(ctx.doc, "g", { class: "sns-aut-bulb" });
      lit.appendChild(
        createSvgEl(ctx.doc, "rect", { x: -2, y: 6, width: 4, height: 8, fill: bulb.color })
      );
      lit.appendChild(
        createSvgEl(ctx.doc, "rect", { x: -4, y: 8, width: 8, height: 4, fill: bulb.color })
      );
      // Warm cream filament core
      lit.appendChild(
        createSvgEl(ctx.doc, "rect", { x: -2, y: 8, width: 2, height: 2, fill: "#fef3c7" })
      );
      lit.appendChild(
        createSvgEl(ctx.doc, "rect", { x: 0, y: 10, width: 2, height: 2, fill: "rgba(255,255,255,0.75)" })
      );

      g.appendChild(lit);
      bulbsLayer.appendChild(g);
    });
  };

  const stopResize = ctx.observeResize(el, render);

  return () => {
    stopResize();
    wrapper.remove();
    restorePos();
  };
}
