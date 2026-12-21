import type { Cleanup, MountContext } from "../../core/types";
import { clamp, createSvgEl } from "../../core/utils";

export interface VineSprig {
  x: number;
  length: number;
  leaves: Array<{ dy: number; side: -1 | 1; light: boolean }>;
  blossoms: Array<{ dy: number; side: -1 | 1; color: string }>;
  hasBud: boolean;
  duration: number;
  delay: number;
}

const BLOSSOM_COLORS = ["#fce7f3", "#fbcfe8", "#f9a8d4", "#f472b6"];

/**
 * Deterministic generator for dangling pixel-art spring vines with leaves,
 * tiny cherry blossoms, and terminal buds.
 */
export function buildVinesLayout(
  width: number,
  rng: () => number
): {
  width: number;
  height: number;
  vines: VineSprig[];
} {
  const w = Math.max(40, Math.round(width));
  const padX = Math.min(16, w * 0.06);
  const span = Math.max(24, w - padX * 2);
  const count = clamp(Math.round(span / 46), 2, 20);
  const step = span / count;

  const vines: VineSprig[] = [];
  let maxLen = 18;

  for (let i = 0; i < count; i++) {
    if (rng() < 0.14 && count > 3) continue;
    const x = Math.round((padX + i * step + step * (0.2 + rng() * 0.6)) / 2) * 2;
    const isLong = rng() > 0.55;
    const length = Math.round((isLong ? 22 + rng() * 16 : 12 + rng() * 12) / 2) * 2;
    maxLen = Math.max(maxLen, length);

    const leaves: VineSprig["leaves"] = [];
    const blossoms: VineSprig["blossoms"] = [];

    for (let dy = 4; dy < length - 2; dy += 6) {
      const side: -1 | 1 = (dy / 6 + i) % 2 === 0 ? -1 : 1;
      leaves.push({ dy, side, light: rng() > 0.45 });
      if (rng() > 0.52) {
        blossoms.push({
          dy: dy + 2,
          side: side === 1 ? -1 : 1,
          color: BLOSSOM_COLORS[Math.floor(rng() * BLOSSOM_COLORS.length)],
        });
      }
    }

    vines.push({
      x,
      length,
      leaves,
      blossoms,
      hasBud: rng() > 0.2,
      duration: 3.6 + rng() * 2.2,
      delay: -(rng() * 4.0),
    });
  }

  return {
    width: w,
    height: Math.ceil(maxLen + 10),
    vines,
  };
}

/**
 * Mount dangling pixel-art green vine sprigs with tiny pink blossoms and buds
 * hanging beneath a target element.
 */
export function mountSpringVines(
  ctx: MountContext,
  el: Element,
  zIndex: number,
  idx: number
): Cleanup {
  const restorePos = ctx.ensurePositioned(el);
  const wrapper = ctx.doc.createElement("div");
  wrapper.className = ctx.reducedMotion ? "sns-spr-vines sns-still" : "sns-spr-vines";
  wrapper.setAttribute("aria-hidden", "true");
  wrapper.style.zIndex = String(zIndex);

  const svg = createSvgEl(ctx.doc, "svg", {
    class: "sns-spr-vines-svg",
    focusable: "false",
    "aria-hidden": "true",
    "shape-rendering": "crispEdges",
  });
  const ridgeLayer = createSvgEl(ctx.doc, "g");
  const vinesLayer = createSvgEl(ctx.doc, "g");
  svg.appendChild(vinesLayer);
  svg.appendChild(ridgeLayer);
  wrapper.appendChild(svg);
  el.appendChild(wrapper);

  const render = (rect: DOMRectReadOnly) => {
    const htmlEl = el as HTMLElement;
    const width = rect.width || htmlEl.offsetWidth || 0;
    if (width < 40) return;

    const rng = ctx.createRng(`spring-vines:${idx}`);
    const layout = buildVinesLayout(width, rng);

    svg.setAttribute("viewBox", `0 0 ${layout.width} ${layout.height}`);
    svg.style.height = `${layout.height}px`;

    while (ridgeLayer.firstChild) ridgeLayer.removeChild(ridgeLayer.firstChild);
    while (vinesLayer.firstChild) vinesLayer.removeChild(vinesLayer.firstChild);

    // Thin mossy vine lip right along the bottom edge
    const padX = Math.min(16, layout.width * 0.06);
    ridgeLayer.appendChild(
      createSvgEl(ctx.doc, "rect", {
        x: Math.round(padX),
        y: 0,
        width: Math.max(8, Math.round(layout.width - padX * 2)),
        height: 2,
        fill: "#166534",
      })
    );

    for (const v of layout.vines) {
      const g = createSvgEl(ctx.doc, "g", {
        class: "sns-spr-vine-sway",
        transform: `translate(${v.x} 0)`,
      });
      g.style.setProperty("--sns-dur", `${v.duration.toFixed(2)}s`);
      g.style.setProperty("--sns-delay", `${v.delay.toFixed(2)}s`);

      // Main stepped stem
      g.appendChild(
        createSvgEl(ctx.doc, "rect", {
          x: -1,
          y: 0,
          width: 2,
          height: v.length,
          fill: "#15803d",
        })
      );

      // Alternating pixel leaves
      for (const lf of v.leaves) {
        const lx = lf.side > 0 ? 1 : -5;
        g.appendChild(
          createSvgEl(ctx.doc, "rect", {
            x: lx,
            y: lf.dy,
            width: 4,
            height: 2,
            fill: lf.light ? "#4ade80" : "#22c55e",
          })
        );
        g.appendChild(
          createSvgEl(ctx.doc, "rect", {
            x: lf.side > 0 ? 3 : -5,
            y: lf.dy + 2,
            width: 2,
            height: 2,
            fill: "#166534",
          })
        );
      }

      // Tiny pink pixel blossoms
      for (const bl of v.blossoms) {
        const bx = bl.side > 0 ? 3 : -5;
        g.appendChild(
          createSvgEl(ctx.doc, "rect", {
            x: bx,
            y: bl.dy,
            width: 4,
            height: 4,
            fill: bl.color,
          })
        );
        g.appendChild(
          createSvgEl(ctx.doc, "rect", {
            x: bx + 1,
            y: bl.dy + 1,
            width: 2,
            height: 2,
            fill: "#fde047",
          })
        );
      }

      // Delicate pink bud at the tip
      if (v.hasBud) {
        g.appendChild(
          createSvgEl(ctx.doc, "rect", {
            x: -2,
            y: v.length,
            width: 4,
            height: 4,
            fill: "#f472b6",
          })
        );
        g.appendChild(
          createSvgEl(ctx.doc, "rect", {
            x: -1,
            y: v.length + 2,
            width: 2,
            height: 2,
            fill: "#fce7f3",
          })
        );
      }

      vinesLayer.appendChild(g);
    }
  };

  const stopResize = ctx.observeResize(el, render);

  return () => {
    stopResize();
    wrapper.remove();
    restorePos();
  };
}
