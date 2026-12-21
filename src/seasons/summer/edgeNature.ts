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
 * Draw swaying pixel-art tropical palm fronds with coconuts and a coral
 * hibiscus flower anchored at the top-left corner `(0, 0)`.
 * Mirrors cleanly horizontally for the top-right corner.
 */
function buildCornerFrond(
  doc: Document,
  side: "left" | "right",
  reducedMotion: boolean
): SVGSVGElement {
  const svg = createSvgEl(doc, "svg", {
    class: `sns-sum-frond sns-sum-edge-${side}${reducedMotion ? " sns-still" : ""}`,
    viewBox: "0 0 104 82",
    width: "104",
    height: "82",
    focusable: "false",
    "aria-hidden": "true",
    "shape-rendering": "crispEdges",
  });

  const g = createSvgEl(
    doc,
    "g",
    side === "right" ? { transform: "translate(104 0) scale(-1 1)" } : {}
  );

  const branch = createSvgEl(doc, "g", { class: "sns-sum-frond-sway" });

  // Main upper arching palm frond
  drawRects(doc, branch, [
    // Woody stem spine
    [0, 0, 16, 4, "#78350f"],
    [14, 2, 16, 4, "#92400e"],
    [28, 4, 18, 4, "#14532d"],
    [44, 6, 18, 4, "#15803d"],
    [60, 10, 16, 4, "#16a34a"],
    [74, 14, 12, 4, "#22c55e"],
    [84, 18, 8, 2, "#4ade80"],

    // Upper palm leaflets sweeping out & down
    [6, 4, 14, 10, "#14532d"],
    [10, 12, 12, 10, "#15803d"],
    [20, 6, 16, 10, "#15803d"],
    [24, 14, 14, 10, "#16a34a"],
    [28, 22, 10, 8, "#22c55e"],
    [36, 8, 16, 10, "#16a34a"],
    [40, 16, 14, 10, "#22c55e"],
    [44, 24, 10, 6, "#4ade80"],
    [52, 10, 16, 10, "#16a34a"],
    [56, 18, 14, 8, "#22c55e"],
    [60, 24, 8, 6, "#4ade80"],
    [68, 14, 14, 8, "#22c55e"],
    [72, 20, 10, 6, "#4ade80"],
    [80, 18, 10, 4, "#4ade80"],

    // Sunlit top-edge highlights on palm frond
    [16, 2, 14, 2, "#4ade80"],
    [34, 4, 14, 2, "#4ade80"],
    [52, 6, 12, 2, "#4ade80"],
    [68, 10, 10, 2, "#4ade80"],
  ]);

  // Secondary lower drooping palm frond
  drawRects(doc, branch, [
    [0, 6, 8, 14, "#14532d"],
    [4, 18, 12, 14, "#15803d"],
    [8, 30, 14, 12, "#16a34a"],
    [12, 40, 12, 10, "#22c55e"],
    [16, 48, 8, 8, "#16a34a"],
    [18, 54, 6, 6, "#4ade80"],
    [20, 60, 4, 4, "#4ade80"],
    // Side leaflet notch
    [2, 26, 6, 10, "#14532d"],
    [4, 34, 6, 8, "#15803d"],
    [6, 42, 4, 6, "#22c55e"],
  ]);

  // Pair of warm brown coconuts tucked at the corner
  drawRects(doc, branch, [
    [14, 12, 8, 8, "#451a03"],
    [14, 12, 6, 6, "#78350f"],
    [16, 14, 2, 2, "#b45309"],
    [22, 16, 8, 8, "#451a03"],
    [22, 16, 6, 6, "#78350f"],
    [24, 18, 2, 2, "#b45309"],
  ]);

  // Coral hibiscus flower accent with golden center
  drawRects(doc, branch, [
    [32, 14, 6, 6, "#fb7185"],
    [38, 14, 6, 6, "#f43f5e"],
    [30, 20, 6, 6, "#f43f5e"],
    [40, 20, 6, 6, "#fb7185"],
    [34, 24, 6, 6, "#fb7185"],
    // Bright sunlit petal tips
    [32, 14, 2, 2, "#fda4af"],
    [42, 20, 2, 2, "#fda4af"],
    // Golden center stamen
    [36, 19, 4, 4, "#fde047"],
    [37, 20, 2, 2, "#f97316"],
  ]);

  g.appendChild(branch);
  svg.appendChild(g);
  return svg;
}

/**
 * Mount swaying pixel-art tropical palm fronds, coconuts, and a coral hibiscus
 * flower at the top corners of the viewport or target container.
 */
export function mountSummerEdgeNature(ctx: MountContext, el: Element, zIndex: number): Cleanup {
  const isViewport = el === ctx.doc.body || el === ctx.doc.documentElement;
  const restorePos = isViewport ? () => {} : ctx.ensurePositioned(el);

  const wrapper = ctx.doc.createElement("div");
  wrapper.className = isViewport
    ? "sns-sum-edge-nature sns-sum-edge-nature-fixed"
    : "sns-sum-edge-nature";
  wrapper.setAttribute("aria-hidden", "true");
  wrapper.style.zIndex = String(zIndex);

  wrapper.appendChild(buildCornerFrond(ctx.doc, "left", ctx.reducedMotion));
  wrapper.appendChild(buildCornerFrond(ctx.doc, "right", ctx.reducedMotion));

  el.appendChild(wrapper);

  return () => {
    wrapper.remove();
    restorePos();
  };
}
