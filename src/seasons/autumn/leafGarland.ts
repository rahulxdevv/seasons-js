import type { Cleanup, MountContext } from "../../core/types";
import { clamp, createSvgEl } from "../../core/utils";

const GARLAND_LEAF_COLORS = [
  "#dc2626",
  "#ea580c",
  "#f97316",
  "#f59e0b",
  "#d97706",
  "#b91c1c",
];

export interface GarlandItem {
  x: number;
  length: number;
  kind: "leaf" | "berry" | "double";
  color: string;
  duration: number;
  delay: number;
}

/**
 * Generate a deterministic layout of dangling pixel-art autumn leaf & berry garlands.
 */
export function buildLeafGarlandLayout(
  width: number,
  rng: () => number
): { width: number; height: number; items: GarlandItem[] } {
  const w = Math.max(40, Math.round(width));
  const padX = Math.min(16, Math.round(w * 0.06));
  const span = Math.max(24, w - padX * 2);
  const count = clamp(Math.round(span / 26), 3, 28);
  const step = span / count;

  const items: GarlandItem[] = [];
  let maxLen = 18;
  for (let i = 0; i < count; i++) {
    if (rng() < 0.14) continue;
    const isLong = rng() > 0.55;
    const length = isLong ? 16 + Math.round(rng() * 14) : 8 + Math.round(rng() * 10);
    maxLen = Math.max(maxLen, length);
    const roll = rng();
    const kind: GarlandItem["kind"] = roll < 0.5 ? "leaf" : roll < 0.8 ? "berry" : "double";
    items.push({
      x: Math.round(padX + i * step + step * (0.2 + rng() * 0.6)),
      length,
      kind,
      color: GARLAND_LEAF_COLORS[Math.floor(rng() * GARLAND_LEAF_COLORS.length)],
      duration: 3.4 + rng() * 2.2,
      delay: -(rng() * 4.0),
    });
  }

  return { width: w, height: maxLen + 10, items };
}

/**
 * Mount dangling pixel-art autumn leaf & berry garlands beneath a target element.
 */
export function mountLeafGarland(
  ctx: MountContext,
  el: Element,
  zIndex: number,
  instanceIndex: number
): Cleanup {
  const restorePos = ctx.ensurePositioned(el);
  const wrapper = ctx.doc.createElement("div");
  wrapper.className = ctx.reducedMotion ? "sns-aut-garland sns-still" : "sns-aut-garland";
  wrapper.setAttribute("aria-hidden", "true");
  wrapper.style.zIndex = String(zIndex);

  const svg = createSvgEl(ctx.doc, "svg", {
    class: "sns-aut-garland-svg",
    focusable: "false",
    "aria-hidden": "true",
    "shape-rendering": "crispEdges",
  });
  wrapper.appendChild(svg);
  el.appendChild(wrapper);

  const render = (rect: DOMRectReadOnly) => {
    const htmlEl = el as HTMLElement;
    const width = rect.width || htmlEl.offsetWidth || 0;
    if (width < 40) return;

    const rng = ctx.createRng(`aut-garland:${instanceIndex}`);
    const layout = buildLeafGarlandLayout(width, rng);

    svg.setAttribute("viewBox", `0 0 ${layout.width} ${layout.height}`);
    svg.style.height = `${layout.height}px`;

    while (svg.firstChild) svg.removeChild(svg.firstChild);

    // Thin rustic twig lip hugging the bottom border
    const padX = Math.min(14, layout.width * 0.05);
    svg.appendChild(
      createSvgEl(ctx.doc, "rect", {
        x: padX,
        y: 0,
        width: layout.width - padX * 2,
        height: 2,
        fill: "#78350f",
      })
    );

    for (const item of layout.items) {
      const g = createSvgEl(ctx.doc, "g", {
        class: "sns-aut-garland-sway",
      });
      g.style.setProperty("--sns-dur", `${item.duration.toFixed(2)}s`);
      g.style.setProperty("--sns-delay", `${item.delay.toFixed(2)}s`);

      // Twine string
      g.appendChild(
        createSvgEl(ctx.doc, "rect", {
          x: item.x,
          y: 0,
          width: 2,
          height: item.length,
          fill: "#92400e",
        })
      );

      if (item.kind === "berry") {
        // Cluster of autumn crimson berries
        g.appendChild(
          createSvgEl(ctx.doc, "rect", {
            x: item.x - 2,
            y: item.length,
            width: 4,
            height: 4,
            fill: "#b91c1c",
          })
        );
        g.appendChild(
          createSvgEl(ctx.doc, "rect", {
            x: item.x + 1,
            y: item.length + 2,
            width: 4,
            height: 4,
            fill: "#dc2626",
          })
        );
        g.appendChild(
          createSvgEl(ctx.doc, "rect", {
            x: item.x - 2,
            y: item.length,
            width: 2,
            height: 2,
            fill: "#fca5a5",
          })
        );
      } else if (item.kind === "double") {
        // Two leaves along the twine
        g.appendChild(
          createSvgEl(ctx.doc, "rect", {
            x: item.x - 4,
            y: Math.max(4, Math.floor(item.length * 0.5)),
            width: 4,
            height: 4,
            fill: "#fbbf24",
          })
        );
        g.appendChild(
          createSvgEl(ctx.doc, "rect", {
            x: item.x - 2,
            y: item.length,
            width: 6,
            height: 4,
            fill: item.color,
          })
        );
        g.appendChild(
          createSvgEl(ctx.doc, "rect", {
            x: item.x,
            y: item.length + 4,
            width: 2,
            height: 2,
            fill: "#78350f",
          })
        );
      } else {
        // Single crisp pixel maple leaf tip
        g.appendChild(
          createSvgEl(ctx.doc, "rect", {
            x: item.x - 2,
            y: item.length,
            width: 6,
            height: 4,
            fill: item.color,
          })
        );
        g.appendChild(
          createSvgEl(ctx.doc, "rect", {
            x: item.x,
            y: item.length - 2,
            width: 2,
            height: 2,
            fill: "#fbbf24",
          })
        );
        g.appendChild(
          createSvgEl(ctx.doc, "rect", {
            x: item.x,
            y: item.length + 4,
            width: 2,
            height: 2,
            fill: "#991b1b",
          })
        );
      }

      svg.appendChild(g);
    }
  };

  const stopResize = ctx.observeResize(el, render);

  return () => {
    stopResize();
    wrapper.remove();
    restorePos();
  };
}
