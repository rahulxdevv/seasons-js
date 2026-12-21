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
 * Draw a swaying pixel-art cherry blossom branch with pink/white flower
 * clusters, fresh green leaves, and tiny dangling buds anchored at `(0, 0)`.
 * Mirrors horizontally for the top-right corner.
 */
function buildCornerBranch(
  doc: Document,
  side: "left" | "right",
  reducedMotion: boolean
): SVGSVGElement {
  const svg = createSvgEl(doc, "svg", {
    class: `sns-spr-edge-branch sns-spr-edge-${side}${reducedMotion ? " sns-still" : ""}`,
    viewBox: "0 0 98 78",
    width: "98",
    height: "78",
    focusable: "false",
    "aria-hidden": "true",
    "shape-rendering": "crispEdges",
  });

  const g = createSvgEl(
    doc,
    "g",
    side === "right" ? { transform: "translate(98 0) scale(-1 1)" } : {}
  );

  const branch = createSvgEl(doc, "g", { class: "sns-spr-sway" });

  // Soft woody cherry branch sweeping down-right from corner
  drawRects(doc, branch, [
    [0, 0, 14, 6, "#78350f"],
    [12, 4, 16, 4, "#78350f"],
    [26, 6, 16, 4, "#92400e"],
    [40, 8, 14, 4, "#92400e"],
    [52, 10, 14, 4, "#78350f"],
    [64, 12, 10, 2, "#92400e"],
    // Secondary downward twig
    [14, 8, 4, 14, "#78350f"],
    [16, 20, 4, 14, "#92400e"],
    [18, 32, 2, 10, "#92400e"],
    // Outer upper fork
    [34, 2, 4, 6, "#92400e"],
    [38, 0, 8, 4, "#78350f"],
  ]);

  // Fresh green pixel leaves tucked around the blooms
  drawRects(doc, branch, [
    [6, 10, 8, 4, "#15803d"],
    [8, 14, 6, 2, "#22c55e"],
    [26, 12, 10, 4, "#166534"],
    [28, 14, 8, 4, "#4ade80"],
    [48, 4, 8, 4, "#22c55e"],
    [50, 2, 4, 2, "#86efac"],
    [62, 16, 8, 4, "#15803d"],
    [64, 18, 6, 2, "#4ade80"],
    [8, 28, 8, 4, "#15803d"],
    [10, 32, 6, 2, "#22c55e"],
    [20, 34, 6, 4, "#4ade80"],
  ]);

  // Lush pixel cherry blossom flower clusters
  drawRects(doc, branch, [
    // Cluster 1 near top-left corner
    [2, 2, 10, 6, "#fbcfe8"],
    [4, 0, 6, 2, "#fce7f3"],
    [0, 6, 10, 6, "#f9a8d4"],
    [6, 4, 4, 4, "#fde047"],
    [14, 2, 10, 6, "#fce7f3"],
    [16, 8, 10, 6, "#fbcfe8"],
    [18, 4, 4, 4, "#f472b6"],
    [20, 6, 2, 2, "#fde047"],

    // Cluster 2 mid-branch full bloom
    [28, 2, 10, 6, "#f9a8d4"],
    [30, 0, 6, 2, "#fce7f3"],
    [24, 6, 12, 6, "#fbcfe8"],
    [36, 4, 10, 8, "#fce7f3"],
    [30, 6, 2, 2, "#fde047"],
    [40, 6, 2, 2, "#ec4899"],

    // Cluster 3 sweeping branch tip
    [46, 10, 12, 6, "#f9a8d4"],
    [50, 8, 10, 6, "#fce7f3"],
    [58, 10, 12, 6, "#fbcfe8"],
    [68, 10, 8, 6, "#f9a8d4"],
    [76, 12, 6, 4, "#fce7f3"],
    [54, 12, 2, 2, "#fde047"],
    [64, 12, 2, 2, "#f472b6"],

    // Hanging lower blossom cluster
    [10, 18, 10, 6, "#fbcfe8"],
    [12, 24, 10, 6, "#f9a8d4"],
    [14, 20, 2, 2, "#fde047"],
    [6, 36, 8, 6, "#fce7f3"],
    [12, 38, 8, 6, "#fbcfe8"],
    [10, 40, 2, 2, "#f472b6"],
  ]);

  // Tiny dangling pink sakura buds & stems
  drawRects(doc, branch, [
    [44, 16, 2, 8, "#15803d"],
    [43, 24, 4, 4, "#f472b6"],
    [44, 26, 2, 2, "#fce7f3"],

    [60, 18, 2, 6, "#15803d"],
    [59, 24, 4, 4, "#f9a8d4"],
    [60, 26, 2, 2, "#ffffff"],

    [16, 44, 2, 8, "#15803d"],
    [15, 52, 4, 4, "#f472b6"],
    [16, 54, 2, 2, "#fbcfe8"],
  ]);

  g.appendChild(branch);
  svg.appendChild(g);
  return svg;
}

/**
 * Mount swaying pixel-art cherry blossom branches at the top corners of the
 * viewport (fixed positioning on `body`/`documentElement`) or a container.
 */
export function mountSpringEdgeNature(
  ctx: MountContext,
  el: Element,
  zIndex: number
): Cleanup {
  const isViewport = el === ctx.doc.body || el === ctx.doc.documentElement;
  const restorePos = isViewport ? () => {} : ctx.ensurePositioned(el);

  const wrapper = ctx.doc.createElement("div");
  wrapper.className = isViewport
    ? "sns-spr-edge-nature sns-spr-edge-nature-fixed"
    : "sns-spr-edge-nature";
  wrapper.setAttribute("aria-hidden", "true");
  wrapper.style.zIndex = String(zIndex);

  wrapper.appendChild(buildCornerBranch(ctx.doc, "left", ctx.reducedMotion));
  wrapper.appendChild(buildCornerBranch(ctx.doc, "right", ctx.reducedMotion));

  el.appendChild(wrapper);

  return () => {
    wrapper.remove();
    restorePos();
  };
}
