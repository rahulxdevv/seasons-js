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
 * Draw a crisp pixel-art spooky corner spiderweb with gnarled bare branch
 * twigs and a tiny perched bat/crow silhouette anchored at `(0, 0)`.
 */
function buildCornerCluster(
  doc: Document,
  side: "left" | "right",
  reducedMotion: boolean
): SVGSVGElement {
  const svg = createSvgEl(doc, "svg", {
    class: `sns-hal-edge-corner sns-hal-edge-${side}${reducedMotion ? " sns-still" : ""}`,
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

  // Delicate spiderweb tucked behind the gnarled twigs
  const webGroup = createSvgEl(doc, "g", {
    stroke: "#e2e8f0",
    "stroke-width": "1",
    fill: "none",
    opacity: "0.42",
  });
  const spokes = [
    [0, 0, 82, 10],
    [0, 0, 68, 34],
    [0, 0, 50, 54],
    [0, 0, 28, 68],
    [0, 0, 8, 76],
  ];
  for (const [x1, y1, x2, y2] of spokes) {
    webGroup.appendChild(createSvgEl(doc, "line", { x1, y1, x2, y2 }));
  }
  const arcs = [
    "M 22 3 Q 19 10, 19 10 Q 14 15, 14 15 Q 8 19, 8 19 Q 2 22, 2 22",
    "M 44 6 Q 38 19, 38 19 Q 28 29, 28 29 Q 16 37, 16 37 Q 4 42, 4 42",
    "M 66 8 Q 56 28, 56 28 Q 41 44, 41 44 Q 23 56, 23 56 Q 6 62, 6 62",
  ];
  for (const d of arcs) {
    webGroup.appendChild(createSvgEl(doc, "path", { d }));
  }
  g.appendChild(webGroup);

  const branch = createSvgEl(doc, "g", { class: "sns-hal-sway" });

  // Gnarled bare branch twigs sweeping down-right from top-left corner
  drawRects(doc, branch, [
    [0, 0, 16, 6, "#1f2937"],
    [14, 4, 16, 4, "#1f2937"],
    [28, 6, 18, 4, "#0f172a"],
    [44, 8, 14, 4, "#1f2937"],
    [56, 10, 12, 2, "#0f172a"],
    [66, 8, 10, 2, "#1f2937"],
    [74, 6, 8, 2, "#334155"],
    // Subtle eerie purple moss/bark accents
    [4, 2, 10, 2, "#3b0764"],
    [20, 6, 8, 2, "#581c87"],
    [36, 8, 8, 2, "#3b0764"],
    // Downward forked twigs
    [14, 8, 4, 12, "#0f172a"],
    [16, 18, 4, 10, "#1f2937"],
    [18, 26, 2, 10, "#0f172a"],
    [20, 22, 8, 2, "#1f2937"],
    [26, 20, 6, 2, "#334155"],
    [46, 12, 4, 8, "#0f172a"],
    [48, 18, 4, 6, "#1f2937"],
    [52, 20, 6, 2, "#0f172a"],
  ]);

  // Tiny dangling pixel spider under the outer branch
  drawRects(doc, branch, [
    [62, 12, 1, 18, "#e2e8f0"],
    [59, 30, 7, 5, "#0f172a"],
    [57, 29, 2, 1, "#1f2937"],
    [66, 29, 2, 1, "#1f2937"],
    [57, 34, 2, 1, "#1f2937"],
    [66, 34, 2, 1, "#1f2937"],
    [60, 33, 1, 1, "#f97316"],
    [64, 33, 1, 1, "#f97316"],
  ]);

  // Tiny perched crow/raven silhouette near mid branch
  drawRects(doc, branch, [
    [30, 0, 8, 6, "#0f172a"],
    [26, -2, 6, 6, "#0f172a"],
    [24, 0, 2, 2, "#f97316"],
    [28, 0, 1, 1, "#a3e635"],
    [36, 2, 6, 4, "#1e1b4b"],
    [30, 6, 2, 2, "#0f172a"],
    [34, 6, 2, 2, "#0f172a"],
  ]);

  g.appendChild(branch);
  svg.appendChild(g);
  return svg;
}

/**
 * Mount crisp pixel-art corner spiderwebs with gnarled bare branch twigs and
 * tiny perched silhouettes at the top corners.
 */
export function mountHalloweenEdgeNature(
  ctx: MountContext,
  el: Element,
  zIndex: number
): Cleanup {
  const isViewport = el === ctx.doc.body || el === ctx.doc.documentElement;
  const restorePos = isViewport ? () => {} : ctx.ensurePositioned(el);

  const wrapper = ctx.doc.createElement("div");
  wrapper.className = isViewport
    ? "sns-hal-edge-nature sns-hal-edge-nature-fixed"
    : "sns-hal-edge-nature";
  wrapper.setAttribute("aria-hidden", "true");
  wrapper.style.zIndex = String(zIndex);

  wrapper.appendChild(buildCornerCluster(ctx.doc, "left", ctx.reducedMotion));
  wrapper.appendChild(buildCornerCluster(ctx.doc, "right", ctx.reducedMotion));

  el.appendChild(wrapper);

  return () => {
    wrapper.remove();
    restorePos();
  };
}
