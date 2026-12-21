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
 * Draw swaying pixel-art wet fern fronds and drooping willow twigs with
 * glistening cyan raindrops anchored at the top-left corner `(0, 0)`.
 */
function buildRainyCornerFronds(
  doc: Document,
  side: "left" | "right",
  reducedMotion: boolean
): SVGSVGElement {
  const svg = createSvgEl(doc, "svg", {
    class: `sns-rain-edge-bough sns-rain-edge-${side}${reducedMotion ? " sns-still" : ""}`,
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

  const branch = createSvgEl(doc, "g", { class: "sns-rain-sway" });

  // Main drooping dark-slate / mossy willow twig sweeping out from corner
  drawRects(doc, branch, [
    [0, 0, 14, 4, "#334155"],
    [12, 2, 16, 4, "#334155"],
    [26, 6, 16, 2, "#475569"],
    [40, 8, 16, 2, "#15803d"],
    [54, 12, 14, 2, "#15803d"],
    [66, 16, 12, 2, "#16a34a"],
    // Secondary drooping willow strand
    [16, 6, 2, 14, "#15803d"],
    [18, 20, 2, 14, "#16a34a"],
    [20, 34, 2, 10, "#16a34a"],
    // Inner strand
    [6, 4, 2, 18, "#15803d"],
    [8, 22, 2, 16, "#16a34a"],
  ]);

  // Lush wet fern fronds
  drawRects(doc, branch, [
    // Upper corner dense fern cluster
    [0, 4, 22, 6, "#15803d"],
    [2, 10, 18, 4, "#16a34a"],
    [4, 14, 12, 4, "#4ade80"],
    // Mid frond leaflets
    [22, 8, 18, 6, "#15803d"],
    [24, 14, 14, 4, "#16a34a"],
    [28, 18, 8, 2, "#4ade80"],
    // Outer sweeping frond tip
    [40, 10, 18, 6, "#15803d"],
    [44, 16, 14, 4, "#16a34a"],
    [56, 14, 16, 6, "#16a34a"],
    [60, 20, 12, 2, "#4ade80"],
    [70, 18, 8, 4, "#4ade80"],
    // Drooping willow leaf pairs
    [2, 18, 6, 4, "#15803d"],
    [10, 20, 6, 4, "#16a34a"],
    [4, 26, 6, 4, "#16a34a"],
    [10, 30, 6, 4, "#4ade80"],
    [14, 14, 6, 4, "#15803d"],
    [20, 22, 6, 4, "#16a34a"],
    [14, 28, 6, 4, "#16a34a"],
    [22, 34, 6, 4, "#4ade80"],
    [16, 40, 6, 4, "#4ade80"],
  ]);

  // Wet cyan sheen highlights along the upper leaf rims
  drawRects(doc, branch, [
    [4, 4, 14, 2, "#5eead4"],
    [26, 8, 12, 2, "#7dd3fc"],
    [44, 10, 12, 2, "#5eead4"],
    [60, 14, 8, 2, "#7dd3fc"],
  ]);

  // Glistening hanging cyan raindrops beneath fronds
  const drops: Array<[number, number, string, string]> = [
    [8, 38, "2.8s", "-0.6s"],
    [20, 44, "3.4s", "-1.8s"],
    [52, 20, "3.1s", "-2.4s"],
    [72, 22, "2.6s", "-1.1s"],
  ];

  for (const [dx, dy, dur, delay] of drops) {
    const drop = createSvgEl(doc, "g", {
      class: reducedMotion ? "" : "sns-rain-drip",
    });
    if (!reducedMotion) {
      drop.style.setProperty("--sns-rain-dur", dur);
      drop.style.setProperty("--sns-rain-delay", delay);
    }
    drop.appendChild(createSvgEl(doc, "rect", { x: dx, y: dy, width: 2, height: 6, fill: "#38bdf8" }));
    drop.appendChild(createSvgEl(doc, "rect", { x: dx, y: dy, width: 2, height: 2, fill: "#f8fafc" }));
    branch.appendChild(drop);
  }

  g.appendChild(branch);
  svg.appendChild(g);
  return svg;
}

/**
 * Mount swaying wet fern fronds and drooping willow twigs with glistening
 * raindrops at the top corners of the viewport or a target element.
 */
export function mountRainyEdgeNature(
  ctx: MountContext,
  el: Element,
  zIndex: number
): Cleanup {
  const isViewport = el === ctx.doc.body || el === ctx.doc.documentElement;
  const restorePos = isViewport ? () => {} : ctx.ensurePositioned(el);

  const wrapper = ctx.doc.createElement("div");
  wrapper.className = isViewport
    ? "sns-rain-edge-nature sns-rain-edge-nature-fixed"
    : "sns-rain-edge-nature";
  wrapper.setAttribute("aria-hidden", "true");
  wrapper.style.zIndex = String(zIndex);

  wrapper.appendChild(buildRainyCornerFronds(ctx.doc, "left", ctx.reducedMotion));
  wrapper.appendChild(buildRainyCornerFronds(ctx.doc, "right", ctx.reducedMotion));

  el.appendChild(wrapper);

  return () => {
    wrapper.remove();
    restorePos();
  };
}
