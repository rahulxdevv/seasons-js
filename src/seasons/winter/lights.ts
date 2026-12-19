import type { Cleanup, MountContext } from "../../core/types";
import { clamp, createSvgEl } from "../../core/utils";

export interface BulbLayout {
  x: number;
  y: number;
  color: string;
  outline: string;
  angle: number;
  duration: number;
  delay: number;
}

export interface StringLightsLayout {
  width: number;
  height: number;
  wirePath: string;
  wirePixels: Array<{ x: number; y: number }>;
  bulbs: BulbLayout[];
}

const DEFAULT_OUTLINE = "#1e293b";

function darkenHex(hex: string, factor = 0.52): string {
  const m = /^#([0-9a-f]{6})$/i.exec(hex.trim());
  if (!m) return DEFAULT_OUTLINE;
  const n = parseInt(m[1], 16);
  const r = Math.max(0, Math.round(((n >> 16) & 0xff) * factor));
  const g = Math.max(0, Math.round(((n >> 8) & 0xff) * factor));
  const b = Math.max(0, Math.round((n & 0xff) * factor));
  return `#${r.toString(16).padStart(2, "0")}${g.toString(16).padStart(2, "0")}${b
    .toString(16)
    .padStart(2, "0")}`;
}

/**
 * Calculate a stepped pixel-art wire curve and evenly spaced pixel bulbs
 * beneath a target element.
 */
export function buildStringLightsLayout(
  width: number,
  colors: string[],
  rng: () => number
): StringLightsLayout {
  const px = 2;
  const w = Math.max(60, Math.round(width));
  const padX = Math.min(20, Math.round(w * 0.04));
  const span = Math.max(40, w - padX * 2);

  // Rhythmic gentle swags (like classic draped holiday lights)
  const swagCount = Math.max(1, Math.round(span / 120));
  const swagWidth = span / swagCount;
  const sagPx = 4; // Crisp 2-step gentle sag

  const wirePixels: Array<{ x: number; y: number }> = [];
  const wirePathParts: string[] = [];

  for (let x = padX; x < w - padX; x += px) {
    const local = ((x - padX) % swagWidth) / swagWidth;
    const rawY = Math.sin(local * Math.PI) * sagPx;
    const py = Math.round(rawY / px) * px;
    wirePixels.push({ x, y: py });
    wirePathParts.push(`${x === padX ? "M" : "L"} ${x} ${py}`);
  }

  // Place crisp bulbs evenly along the wire (calculated from element width)
  const bulbSpacing = clamp(w < 360 ? 34 : 38, 30, 44);
  const bulbCount = Math.max(3, Math.floor(span / bulbSpacing));
  const actualStep = span / bulbCount;
  const bulbs: BulbLayout[] = [];

  for (let i = 0; i < bulbCount; i++) {
    const bx = Math.round((padX + actualStep * (i + 0.5)) / px) * px;
    const local = ((bx - padX) % swagWidth) / swagWidth;
    const by = Math.round((Math.sin(local * Math.PI) * sagPx) / px) * px;
    const color = colors[i % colors.length];

    bulbs.push({
      x: bx,
      y: by,
      color,
      outline: darkenHex(color, 0.52),
      angle: 0,
      duration: 1.6 + rng() * 1.4,
      delay: -(rng() * 3.0),
    });
  }

  return {
    width: w,
    height: 24,
    wirePath: wirePathParts.join(" "),
    wirePixels,
    bulbs,
  };
}

/**
 * Mount crisp pixel-art twinkling string lights beneath a target element.
 */
export function mountLights(
  ctx: MountContext,
  el: Element,
  colors: string[],
  zIndex: number,
  instanceIndex: number
): Cleanup {
  const restorePos = ctx.ensurePositioned(el);
  const wrapper = ctx.doc.createElement("div");
  wrapper.className = ctx.reducedMotion ? "sns-lights sns-still" : "sns-lights";
  wrapper.setAttribute("aria-hidden", "true");
  wrapper.style.zIndex = String(zIndex);

  const svg = createSvgEl(ctx.doc, "svg", {
    class: "sns-lights-svg",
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

    const rng = ctx.createRng(`lights:${instanceIndex}`);
    const layout = buildStringLightsLayout(width, colors, rng);

    svg.setAttribute("viewBox", `0 0 ${layout.width} ${layout.height}`);
    svg.style.width = `${layout.width}px`;
    svg.style.height = `${layout.height}px`;

    while (wireLayer.firstChild) wireLayer.removeChild(wireLayer.firstChild);
    while (bulbsLayer.firstChild) bulbsLayer.removeChild(bulbsLayer.firstChild);

    // Forest-green stepped pixel wire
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
    }

    // Crisp pixel-art bulbs hanging from the wire
    for (const bulb of layout.bulbs) {
      const g = createSvgEl(ctx.doc, "g", {
        class: "sns-bulb-group",
        transform: `translate(${bulb.x} ${bulb.y})`,
      });
      g.style.setProperty("--sns-dur", `${bulb.duration.toFixed(2)}s`);
      g.style.setProperty("--sns-delay", `${bulb.delay.toFixed(2)}s`);

      // Subtle dark socket cap connected to wire
      g.appendChild(
        createSvgEl(ctx.doc, "rect", { x: -2, y: 2, width: 4, height: 2, fill: "#1f2937" })
      );

      // Soft colored glow behind bulb when lit
      const glow = createSvgEl(ctx.doc, "rect", {
        class: "sns-bulb-glow",
        x: -6,
        y: 3,
        width: 12,
        height: 12,
        rx: 6,
        fill: bulb.color,
        opacity: "0.28",
      });
      g.appendChild(glow);

      // Dark-tinted pixel outline for sharp pop on both dark & light themes
      g.appendChild(
        createSvgEl(ctx.doc, "rect", { x: -4, y: 4, width: 8, height: 8, fill: bulb.outline })
      );
      g.appendChild(
        createSvgEl(ctx.doc, "rect", { x: -6, y: 6, width: 12, height: 4, fill: bulb.outline })
      );
      g.appendChild(
        createSvgEl(ctx.doc, "rect", { x: -2, y: 12, width: 4, height: 2, fill: bulb.outline })
      );

      // Lit jewel-colored bulb body (twinkles)
      const lit = createSvgEl(ctx.doc, "g", { class: "sns-bulb" });
      lit.appendChild(
        createSvgEl(ctx.doc, "rect", { x: -2, y: 4, width: 4, height: 8, fill: bulb.color })
      );
      lit.appendChild(
        createSvgEl(ctx.doc, "rect", { x: -4, y: 6, width: 8, height: 4, fill: bulb.color })
      );
      // Crisp 2x2 pixel highlight
      lit.appendChild(
        createSvgEl(ctx.doc, "rect", { x: -2, y: 6, width: 2, height: 2, fill: "rgba(255,255,255,0.82)" })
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
