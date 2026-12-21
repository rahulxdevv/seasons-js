import type { Cleanup, MountContext } from "../../core/types";
import { clamp, createSvgEl } from "../../core/utils";

const PENNANT_COLORS = [
  { main: "#fb7185", shade: "#e11d48" }, // sunset coral
  { main: "#2dd4bf", shade: "#0d9488" }, // ocean turquoise
  { main: "#fde047", shade: "#eab308" }, // sunny yellow
  { main: "#fb923c", shade: "#ea580c" }, // warm orange
];

export interface Pennant {
  x: number;
  width: number;
  length: number;
  color: string;
  shade: string;
  duration: number;
  delay: number;
}

/**
 * Generate a deterministic row of triangular summer beach bunting pennants.
 */
export function buildBuntingLayout(
  width: number,
  rng: () => number
): { width: number; height: number; pennants: Pennant[] } {
  const w = Math.max(40, Math.round(width));
  const padX = Math.min(12, Math.round(w * 0.05));
  const span = Math.max(24, w - padX * 2);
  const count = clamp(Math.floor(span / 20), 3, 44);
  const step = span / count;

  const pennants: Pennant[] = [];
  let maxLen = 18;
  for (let i = 0; i < count; i++) {
    const palette = PENNANT_COLORS[i % PENNANT_COLORS.length];
    const pWidth = Math.max(10, Math.round(step * 0.78));
    const length = 15 + Math.round(rng() * 5);
    maxLen = Math.max(maxLen, length);
    pennants.push({
      x: Math.round(padX + i * step + step / 2),
      width: pWidth,
      length,
      color: palette.main,
      shade: palette.shade,
      duration: 3.0 + rng() * 1.6,
      delay: -(rng() * 3.5),
    });
  }

  return {
    width: w,
    height: maxLen + 8,
    pennants,
  };
}

/**
 * Mount festive triangular summer beach pennants dangling beneath a target element.
 */
export function mountSummerBunting(
  ctx: MountContext,
  el: Element,
  zIndex: number,
  instanceIndex: number
): Cleanup {
  const restorePos = ctx.ensurePositioned(el);
  const wrapper = ctx.doc.createElement("div");
  wrapper.className = ctx.reducedMotion ? "sns-sum-bunting sns-still" : "sns-sum-bunting";
  wrapper.setAttribute("aria-hidden", "true");
  wrapper.style.zIndex = String(zIndex);

  const svg = createSvgEl(ctx.doc, "svg", {
    class: "sns-sum-bunting-svg",
    focusable: "false",
    "aria-hidden": "true",
    "shape-rendering": "crispEdges",
  });
  const cord = createSvgEl(ctx.doc, "rect", {
    height: 2,
    y: 0,
    fill: "#b45309",
  });
  const flagsLayer = createSvgEl(ctx.doc, "g");
  svg.appendChild(flagsLayer);
  svg.appendChild(cord);
  wrapper.appendChild(svg);
  el.appendChild(wrapper);

  const render = (rect: DOMRectReadOnly) => {
    const htmlEl = el as HTMLElement;
    const width = rect.width || htmlEl.offsetWidth || 0;
    if (width < 40) return;

    const rng = ctx.createRng(`bunting:${instanceIndex}`);
    const layout = buildBuntingLayout(width, rng);

    svg.setAttribute("viewBox", `0 0 ${layout.width} ${layout.height}`);
    svg.style.height = `${layout.height}px`;

    const padX = Math.min(12, Math.round(layout.width * 0.05));
    cord.setAttribute("x", String(padX));
    cord.setAttribute("width", String(Math.max(12, layout.width - padX * 2)));

    while (flagsLayer.firstChild) flagsLayer.removeChild(flagsLayer.firstChild);

    for (const p of layout.pennants) {
      const half = Math.round(p.width / 2);
      const g = createSvgEl(ctx.doc, "g", {
        class: "sns-sum-pennant",
      });
      g.style.setProperty("--sns-dur", `${p.duration.toFixed(2)}s`);
      g.style.setProperty("--sns-delay", `${p.delay.toFixed(2)}s`);

      // Main triangular pennant
      g.appendChild(
        createSvgEl(ctx.doc, "polygon", {
          points: `${p.x - half},2 ${p.x + half},2 ${p.x},${2 + p.length}`,
          fill: p.color,
        })
      );
      // Right-half subtle shadow crease for crisp folded fabric look
      g.appendChild(
        createSvgEl(ctx.doc, "polygon", {
          points: `${p.x},2 ${p.x + half},2 ${p.x},${2 + p.length}`,
          fill: p.shade,
          opacity: "0.35",
        })
      );
      // Top cream stitching accent
      g.appendChild(
        createSvgEl(ctx.doc, "rect", {
          x: p.x - half,
          y: 2,
          width: half * 2,
          height: 2,
          fill: "rgba(255,255,255,0.45)",
        })
      );

      flagsLayer.appendChild(g);
    }
  };

  const stopResize = ctx.observeResize(el, render);

  return () => {
    stopResize();
    wrapper.remove();
    restorePos();
  };
}
