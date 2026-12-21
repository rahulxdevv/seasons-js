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
 * Draw a swaying lush pixel-art evergreen wreath bough decorated with a red
 * velvet bow, holly berries, gold baubles, and a peppermint candy cane
 * anchored at `(0, 0)`. Mirrors horizontally for the right corner.
 */
function buildChristmasCornerBough(
  doc: Document,
  side: "left" | "right",
  reducedMotion: boolean
): SVGSVGElement {
  const svg = createSvgEl(doc, "svg", {
    class: `sns-xmas-edge-bough sns-xmas-edge-${side}${reducedMotion ? " sns-still" : ""}`,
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

  const branch = createSvgEl(doc, "g", { class: "sns-xmas-sway" });

  // Lush layered evergreen wreath boughs
  drawRects(doc, branch, [
    // Upper dense corner cluster
    [0, 0, 34, 12, "#14532d"],
    [0, 10, 28, 10, "#15803d"],
    [4, 18, 20, 8, "#16a34a"],
    // Sweeping horizontal bough
    [28, 4, 28, 10, "#14532d"],
    [32, 10, 26, 8, "#15803d"],
    [38, 16, 20, 6, "#16a34a"],
    [52, 6, 24, 8, "#14532d"],
    [58, 12, 22, 6, "#15803d"],
    [66, 16, 18, 4, "#16a34a"],
    [78, 18, 14, 4, "#22c55e"],
    [86, 20, 6, 2, "#22c55e"],
    // Cascading downward wreath sprig
    [4, 22, 18, 14, "#14532d"],
    [6, 32, 16, 12, "#15803d"],
    [8, 42, 12, 10, "#16a34a"],
    [10, 50, 8, 6, "#22c55e"],
    [12, 54, 4, 4, "#22c55e"],
  ]);

  // Crisp light snow dusting across top edge
  drawRects(doc, branch, [
    [0, 0, 24, 3, "#ffffff"],
    [28, 4, 16, 3, "#ffffff"],
    [30, 7, 10, 1, "#f1f5f9"],
    [54, 6, 14, 3, "#ffffff"],
    [68, 12, 10, 2, "#f1f5f9"],
  ]);

  // Plush crimson velvet bow with flowing tails near the corner
  drawRects(doc, branch, [
    // Left bow loop
    [10, 6, 10, 8, "#dc2626"],
    [12, 8, 6, 4, "#ef4444"],
    [12, 6, 2, 2, "#fca5a5"],
    // Right bow loop
    [24, 6, 10, 8, "#dc2626"],
    [26, 8, 6, 4, "#ef4444"],
    [26, 6, 2, 2, "#fca5a5"],
    // Center knot
    [20, 8, 4, 6, "#991b1b"],
    [20, 8, 2, 2, "#ef4444"],
    // Flowing ribbon tails
    [16, 14, 4, 12, "#dc2626"],
    [14, 24, 4, 6, "#991b1b"],
    [24, 14, 4, 12, "#dc2626"],
    [26, 24, 4, 6, "#991b1b"],
    // Gold ribbon trim accent
    [16, 26, 2, 2, "#facc15"],
    [26, 26, 2, 2, "#facc15"],
  ]);

  // Bright red holly berries with pixel highlights
  drawRects(doc, branch, [
    [38, 12, 5, 5, "#dc2626"],
    [38, 12, 2, 2, "#fca5a5"],
    [43, 15, 5, 5, "#991b1b"],
    [43, 15, 2, 2, "#ef4444"],
    [8, 36, 5, 5, "#dc2626"],
    [8, 36, 2, 2, "#fca5a5"],
    [14, 40, 5, 5, "#ef4444"],
    [14, 40, 2, 2, "#ffffff"],
  ]);

  // Hanging glossy gold baubles
  drawRects(doc, branch, [
    // Bauble 1
    [56, 20, 2, 6, "#ca8a04"],
    [54, 26, 6, 2, "#fde047"],
    [52, 28, 10, 8, "#facc15"],
    [54, 26, 6, 12, "#facc15"],
    [54, 28, 2, 2, "#ffffff"],
    [58, 34, 4, 2, "#ca8a04"],
    // Bauble 2
    [72, 20, 2, 4, "#ca8a04"],
    [68, 24, 10, 6, "#dc2626"],
    [70, 22, 6, 10, "#ef4444"],
    [70, 24, 2, 2, "#fca5a5"],
    [68, 26, 10, 2, "#fde047"],
  ]);

  // Cute diagonal peppermint candy cane tucked into the wreath
  drawRects(doc, branch, [
    // Curved hook
    [44, 22, 8, 4, "#dc2626"],
    [46, 22, 4, 4, "#ffffff"],
    [42, 24, 4, 6, "#ef4444"],
    // Straight striped stem
    [48, 26, 4, 4, "#ffffff"],
    [46, 30, 4, 4, "#dc2626"],
    [44, 34, 4, 4, "#ffffff"],
    [42, 38, 4, 4, "#dc2626"],
    [40, 42, 4, 4, "#ffffff"],
  ]);

  g.appendChild(branch);
  svg.appendChild(g);
  return svg;
}

/**
 * Mount swaying lush pixel-art evergreen wreath boughs with red velvet bows,
 * holly berries, gold baubles, and candy canes at the top corners.
 */
export function mountChristmasEdgeNature(
  ctx: MountContext,
  el: Element,
  zIndex: number
): Cleanup {
  const isViewport = el === ctx.doc.body || el === ctx.doc.documentElement;
  const restorePos = isViewport ? () => {} : ctx.ensurePositioned(el);

  const wrapper = ctx.doc.createElement("div");
  wrapper.className = isViewport
    ? "sns-xmas-edge-nature sns-xmas-edge-nature-fixed"
    : "sns-xmas-edge-nature";
  wrapper.setAttribute("aria-hidden", "true");
  wrapper.style.zIndex = String(zIndex);

  wrapper.appendChild(buildChristmasCornerBough(ctx.doc, "left", ctx.reducedMotion));
  wrapper.appendChild(buildChristmasCornerBough(ctx.doc, "right", ctx.reducedMotion));

  el.appendChild(wrapper);

  return () => {
    wrapper.remove();
    restorePos();
  };
}
