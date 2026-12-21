import type { Cleanup, MountContext } from "../../core/types";
import { clamp, createSvgEl } from "../../core/utils";

export interface WebDrip {
  x: number;
  length: number;
  hasSpider: boolean;
  duration: number;
  delay: number;
}

/**
 * Generate a deterministic row of dangling silk threads and tiny spiders.
 */
export function buildWebDripsLayout(
  width: number,
  rng: () => number
): {
  width: number;
  height: number;
  drips: WebDrip[];
} {
  const w = Math.max(40, Math.round(width));
  const padX = Math.min(18, w * 0.06);
  const span = Math.max(24, w - padX * 2);
  const count = clamp(Math.round(span / 46), 2, 16);
  const step = span / count;

  const drips: WebDrip[] = [];
  let maxLen = 18;
  for (let i = 0; i < count; i++) {
    if (rng() < 0.16 && count > 2) continue;
    const hasSpider = rng() > 0.35;
    const length = Math.round(12 + rng() * (hasSpider ? 22 : 14));
    maxLen = Math.max(maxLen, length + (hasSpider ? 10 : 4));
    drips.push({
      x: Math.round(padX + i * step + step * (0.2 + rng() * 0.6)),
      length,
      hasSpider,
      duration: 2.8 + rng() * 2.2,
      delay: -(rng() * 3.5),
    });
  }

  return {
    width: w,
    height: Math.ceil(maxLen + 6),
    drips,
  };
}

/**
 * Mount dangling pixel-art silk spider threads with bobbing tiny pixel spiders
 * beneath a target element.
 */
export function mountHalloweenWebs(
  ctx: MountContext,
  el: Element,
  zIndex: number,
  instanceIndex: number
): Cleanup {
  const restorePos = ctx.ensurePositioned(el);
  const wrapper = ctx.doc.createElement("div");
  wrapper.className = ctx.reducedMotion ? "sns-hal-cobwebs sns-still" : "sns-hal-cobwebs";
  wrapper.setAttribute("aria-hidden", "true");
  wrapper.style.zIndex = String(zIndex);

  const svg = createSvgEl(ctx.doc, "svg", {
    class: "sns-hal-cobwebs-svg",
    focusable: "false",
    "aria-hidden": "true",
    "shape-rendering": "crispEdges",
  });
  const layer = createSvgEl(ctx.doc, "g");
  svg.appendChild(layer);
  wrapper.appendChild(svg);
  el.appendChild(wrapper);

  const render = (rect: DOMRectReadOnly) => {
    const htmlEl = el as HTMLElement;
    const width = rect.width || htmlEl.offsetWidth || 0;
    if (width < 40) return;

    const rng = ctx.createRng(`hal-cobwebs:${instanceIndex}`);
    const layout = buildWebDripsLayout(width, rng);

    svg.setAttribute("viewBox", `0 0 ${layout.width} ${layout.height}`);
    svg.style.height = `${layout.height}px`;

    while (layer.firstChild) layer.removeChild(layer.firstChild);

    // Subtle horizontal silk lip along the bottom edge
    layer.appendChild(
      createSvgEl(ctx.doc, "rect", {
        x: Math.min(12, layout.width * 0.04),
        y: 0,
        width: Math.max(16, layout.width - Math.min(24, layout.width * 0.08)),
        height: 1,
        fill: "#e2e8f0",
        opacity: "0.45",
      })
    );

    for (const d of layout.drips) {
      const g = createSvgEl(ctx.doc, "g", {
        class: "sns-hal-spider-bob",
      });
      g.style.setProperty("--sns-dur", `${d.duration.toFixed(2)}s`);
      g.style.setProperty("--sns-delay", `${d.delay.toFixed(2)}s`);

      // Thin silk thread
      g.appendChild(
        createSvgEl(ctx.doc, "rect", {
          x: d.x,
          y: 0,
          width: 1,
          height: d.length,
          fill: "#e2e8f0",
          opacity: "0.75",
        })
      );

      if (d.hasSpider) {
        const sy = d.length;
        // Spider legs (pixel-crisp symmetrical charcoal legs)
        const legs: Array<[number, number, number, number]> = [
          [-5, sy - 2, 2, 1],
          [-4, sy - 1, 2, 1],
          [-5, sy + 1, 2, 1],
          [-4, sy + 2, 2, 1],
          [4, sy - 2, 2, 1],
          [3, sy - 1, 2, 1],
          [4, sy + 1, 2, 1],
          [3, sy + 2, 2, 1],
        ];
        for (const [lx, ly, lw, lh] of legs) {
          g.appendChild(
            createSvgEl(ctx.doc, "rect", {
              x: d.x + lx,
              y: ly,
              width: lw,
              height: lh,
              fill: "#1f2937",
            })
          );
        }
        // Body
        g.appendChild(
          createSvgEl(ctx.doc, "rect", {
            x: d.x - 2,
            y: sy - 2,
            width: 5,
            height: 5,
            fill: "#0f172a",
          })
        );
        // Tiny eerie glowing eyes
        g.appendChild(
          createSvgEl(ctx.doc, "rect", { x: d.x - 1, y: sy + 1, width: 1, height: 1, fill: "#a3e635" })
        );
        g.appendChild(
          createSvgEl(ctx.doc, "rect", { x: d.x + 1, y: sy + 1, width: 1, height: 1, fill: "#a3e635" })
        );
      } else {
        // Dew/silk bead at end of plain thread
        g.appendChild(
          createSvgEl(ctx.doc, "rect", {
            x: d.x - 1,
            y: d.length,
            width: 3,
            height: 3,
            fill: "#e2e8f0",
            opacity: "0.7",
          })
        );
      }

      layer.appendChild(g);
    }
  };

  const stopResize = ctx.observeResize(el, render);

  return () => {
    stopResize();
    wrapper.remove();
    restorePos();
  };
}
