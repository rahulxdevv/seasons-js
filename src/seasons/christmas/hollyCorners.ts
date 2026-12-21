import type { Cleanup, MountContext } from "../../core/types";
import { createSvgEl } from "../../core/utils";

function drawRects(
  doc: Document,
  parent: SVGGElement,
  rects: Array<[number, number, number, number, string]>
) {
  for (const [x, y, w, h, fill] of rects) {
    parent.appendChild(createSvgEl(doc, "rect", { x, y, width: w, height: h, fill }));
  }
}

/**
 * Draw a crisp pixel-art holly leaf pair with bright crimson berries anchored
 * near `(0, 0)` and oriented according to corner position.
 */
function buildHollyCorner(
  doc: Document,
  pos: "tr" | "bl" | "br"
): SVGSVGElement {
  const svg = createSvgEl(doc, "svg", {
    class: `sns-xmas-holly-corner sns-xmas-holly-${pos}`,
    viewBox: "0 0 40 40",
    focusable: "false",
    "aria-hidden": "true",
    "shape-rendering": "crispEdges",
  });

  const transforms: Record<typeof pos, string> = {
    tr: "translate(40 0) scale(-1 1)",
    bl: "translate(0 40) scale(1 -1)",
    br: "translate(40 40) scale(-1 -1)",
  };

  const g = createSvgEl(doc, "g", { transform: transforms[pos] });

  // Horizontal evergreen holly leaf
  drawRects(doc, g, [
    [8, 6, 14, 6, "#14532d"],
    [10, 4, 10, 10, "#15803d"],
    [14, 6, 8, 4, "#16a34a"],
    [20, 6, 4, 4, "#14532d"],
    [24, 8, 4, 2, "#15803d"],
    [12, 8, 10, 2, "#22c55e"],
  ]);

  // Vertical evergreen holly leaf
  drawRects(doc, g, [
    [6, 10, 6, 14, "#14532d"],
    [4, 12, 10, 10, "#15803d"],
    [6, 14, 4, 8, "#16a34a"],
    [6, 22, 4, 4, "#14532d"],
    [8, 26, 2, 4, "#15803d"],
    [8, 14, 2, 10, "#22c55e"],
  ]);

  // Trio of glowing crimson holly berries
  drawRects(doc, g, [
    // Berry 1
    [6, 6, 4, 4, "#dc2626"],
    [6, 6, 2, 2, "#fca5a5"],
    // Berry 2
    [10, 10, 4, 4, "#991b1b"],
    [10, 10, 2, 2, "#ef4444"],
    // Berry 3
    [4, 10, 4, 4, "#ef4444"],
    [4, 10, 2, 2, "#ffffff"],
  ]);

  // Tiny warm gold sparkle accent nearby
  drawRects(doc, g, [
    [18, 16, 2, 2, "#facc15"],
    [16, 18, 6, 2, "#fde047"],
    [18, 20, 2, 2, "#fef08a"],
  ]);

  svg.appendChild(g);
  return svg;
}

/**
 * Mount a warm festive gold/red inset sheen with crisp pixel holly leaves and
 * red berry clusters in the corners of a target element.
 */
export function mountHollyCorners(
  ctx: MountContext,
  el: Element,
  zIndex: number
): Cleanup {
  const restorePos = ctx.ensurePositioned(el);
  const wrapper = ctx.doc.createElement("div");
  wrapper.className = "sns-xmas-holly";
  wrapper.setAttribute("aria-hidden", "true");
  wrapper.style.zIndex = String(zIndex);

  wrapper.appendChild(buildHollyCorner(ctx.doc, "tr"));
  wrapper.appendChild(buildHollyCorner(ctx.doc, "bl"));
  wrapper.appendChild(buildHollyCorner(ctx.doc, "br"));

  el.appendChild(wrapper);

  return () => {
    wrapper.remove();
    restorePos();
  };
}
