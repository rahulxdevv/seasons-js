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
 * Draw a crisp pixel-art frosty pine branch with snow dusting and red holly
 * berries anchored at the top-left corner `(0, 0)`.
 * Mirrors cleanly horizontally for the top-right corner.
 */
function buildCornerBough(doc: Document, side: "left" | "right", reducedMotion: boolean): SVGSVGElement {
  const svg = createSvgEl(doc, "svg", {
    class: `sns-edge-bough sns-edge-${side}${reducedMotion ? " sns-still" : ""}`,
    viewBox: "0 0 96 76",
    width: "96",
    height: "76",
    focusable: "false",
    "aria-hidden": "true",
    "shape-rendering": "crispEdges",
  });

  const g = createSvgEl(
    doc,
    "g",
    side === "right" ? { transform: "translate(96 0) scale(-1 1)" } : {}
  );

  // Subtle swaying inner branch group
  const branch = createSvgEl(doc, "g", { class: "sns-sway" });

  // Main woody twig sweeping down-right from corner
  drawRects(doc, branch, [
    [0, 0, 12, 6, "#5c3a21"],
    [10, 4, 14, 4, "#5c3a21"],
    [22, 6, 14, 4, "#6b4423"],
    [34, 8, 12, 4, "#6b4423"],
    [44, 10, 10, 4, "#78350f"],
    // Secondary downward sprig
    [12, 8, 4, 12, "#5c3a21"],
    [14, 18, 4, 10, "#6b4423"],
  ]);

  // Lush layered evergreen pine needles (dark / mid / bright green)
  drawRects(doc, branch, [
    // Upper dense cluster
    [0, 6, 26, 8, "#14532d"],
    [2, 12, 22, 6, "#166534"],
    [6, 16, 14, 6, "#15803d"],
    // Mid branch needles
    [20, 4, 24, 10, "#14532d"],
    [22, 10, 26, 8, "#166534"],
    [26, 16, 20, 6, "#15803d"],
    [30, 20, 12, 4, "#22c55e"],
    // Tip needles sweeping outward
    [42, 6, 20, 8, "#14532d"],
    [46, 12, 22, 6, "#166534"],
    [54, 16, 18, 4, "#15803d"],
    [64, 18, 12, 4, "#22c55e"],
    [72, 20, 6, 2, "#22c55e"],
    // Hanging lower sprig
    [4, 20, 18, 12, "#14532d"],
    [6, 26, 16, 10, "#166534"],
    [8, 34, 12, 8, "#15803d"],
    [10, 40, 8, 6, "#22c55e"],
    [12, 44, 4, 4, "#22c55e"],
  ]);

  // Crisp pixel snow dusting along the top edge of the pine bough
  drawRects(doc, branch, [
    [0, 0, 24, 4, "#ffffff"],
    [2, 4, 18, 2, "#dbeafe"],
    [24, 2, 22, 4, "#ffffff"],
    [26, 6, 16, 2, "#dbeafe"],
    [44, 6, 18, 4, "#ffffff"],
    [48, 10, 12, 2, "#dbeafe"],
    [62, 12, 10, 4, "#ffffff"],
    [6, 22, 10, 4, "#ffffff"],
    [8, 26, 6, 2, "#dbeafe"],
  ]);

  // Red winter holly berries with bright pixel highlights
  drawRects(doc, branch, [
    // Cluster 1 near corner
    [18, 12, 6, 6, "#dc2626"],
    [18, 12, 2, 2, "#fca5a5"],
    [24, 16, 6, 6, "#b91c1c"],
    [24, 16, 2, 2, "#fca5a5"],
    [14, 18, 6, 6, "#ef4444"],
    [14, 18, 2, 2, "#fecaca"],
    // Cluster 2 mid branch
    [42, 14, 6, 6, "#dc2626"],
    [42, 14, 2, 2, "#fca5a5"],
    [48, 18, 6, 6, "#b91c1c"],
    [48, 18, 2, 2, "#fca5a5"],
    // Tiny pinecone under branch
    [28, 24, 8, 8, "#78350f"],
    [30, 22, 4, 2, "#92400e"],
    [30, 26, 2, 2, "#b45309"],
    [32, 28, 2, 2, "#b45309"],
  ]);

  // Tiny hanging pixel icicle drops under the pine branch
  drawRects(doc, branch, [
    [54, 22, 2, 8, "#bae6fd"],
    [54, 30, 2, 4, "#e0f2fe"],
    [16, 48, 2, 6, "#bae6fd"],
    [16, 54, 2, 4, "#e0f2fe"],
  ]);

  g.appendChild(branch);
  svg.appendChild(g);
  return svg;
}

/**
 * Mount crisp pixel-art frosty pine boughs, holly berries, and icicles at
 * the top corners of the viewport (when target is `body`/`documentElement`)
 * or inside a target container element.
 */
export function mountEdgeNature(ctx: MountContext, el: Element, zIndex: number): Cleanup {
  const isViewport = el === ctx.doc.body || el === ctx.doc.documentElement;
  const restorePos = isViewport ? () => {} : ctx.ensurePositioned(el);

  const wrapper = ctx.doc.createElement("div");
  wrapper.className = isViewport
    ? "sns-edge-nature sns-edge-nature-fixed"
    : "sns-edge-nature";
  wrapper.setAttribute("aria-hidden", "true");
  wrapper.style.zIndex = String(zIndex);

  wrapper.appendChild(buildCornerBough(ctx.doc, "left", ctx.reducedMotion));
  wrapper.appendChild(buildCornerBough(ctx.doc, "right", ctx.reducedMotion));

  el.appendChild(wrapper);

  return () => {
    wrapper.remove();
    restorePos();
  };
}
