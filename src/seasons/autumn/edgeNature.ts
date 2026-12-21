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
 * Draw a crisp pixel-art swaying maple/oak branch heavy with red, orange, and
 * golden autumn leaves plus tiny acorns, anchored at the top-left corner `(0, 0)`.
 * Mirrors horizontally for the top-right corner.
 */
function buildAutumnCornerBranch(
  doc: Document,
  side: "left" | "right",
  reducedMotion: boolean
): SVGSVGElement {
  const svg = createSvgEl(doc, "svg", {
    class: `sns-aut-edge-bough sns-aut-edge-${side}${reducedMotion ? " sns-still" : ""}`,
    viewBox: "0 0 100 80",
    width: "100",
    height: "80",
    focusable: "false",
    "aria-hidden": "true",
    "shape-rendering": "crispEdges",
  });

  const g = createSvgEl(
    doc,
    "g",
    side === "right" ? { transform: "translate(100 0) scale(-1 1)" } : {}
  );

  const branch = createSvgEl(doc, "g", { class: "sns-aut-sway" });

  // Woody oak/maple branch sweeping inward from corner
  drawRects(doc, branch, [
    [0, 0, 14, 6, "#451a03"],
    [12, 4, 14, 4, "#451a03"],
    [24, 6, 16, 4, "#78350f"],
    [38, 8, 14, 4, "#78350f"],
    [50, 10, 12, 4, "#92400e"],
    // Secondary hanging twig
    [12, 8, 4, 14, "#451a03"],
    [14, 20, 4, 12, "#78350f"],
  ]);

  // Dense layered red/orange/gold maple & oak foliage
  drawRects(doc, branch, [
    // Deep crimson corner cluster
    [0, 6, 26, 10, "#991b1b"],
    [2, 14, 22, 6, "#b91c1c"],
    [6, 18, 14, 6, "#dc2626"],
    [10, 8, 10, 4, "#ef4444"],
    // Mid burnt-orange canopy cluster
    [20, 2, 24, 12, "#c2410c"],
    [24, 10, 24, 8, "#ea580c"],
    [28, 16, 18, 6, "#f97316"],
    [32, 6, 10, 4, "#fb923c"],
    // Golden amber outer leaf tips
    [42, 4, 22, 10, "#d97706"],
    [48, 10, 22, 8, "#f59e0b"],
    [56, 14, 18, 6, "#fbbf24"],
    [66, 16, 12, 4, "#fde68a"],
    [74, 18, 6, 4, "#f97316"],
    // Hanging lower sprig foliage
    [2, 22, 20, 10, "#b91c1c"],
    [4, 28, 18, 8, "#ea580c"],
    [8, 34, 12, 8, "#f59e0b"],
    [10, 40, 8, 6, "#fbbf24"],
    [12, 44, 4, 4, "#dc2626"],
    // Occasional muted sage accent leaf
    [20, 6, 4, 4, "#65a30d"],
    [40, 12, 4, 4, "#65a30d"],
  ]);

  // Tiny pixel acorns dangling underneath
  drawRects(doc, branch, [
    // Acorn 1
    [28, 22, 8, 4, "#451a03"],
    [29, 26, 6, 6, "#92400e"],
    [30, 26, 2, 4, "#d97706"],
    [31, 32, 2, 2, "#78350f"],
    // Acorn 2
    [52, 20, 8, 4, "#451a03"],
    [53, 24, 6, 6, "#78350f"],
    [54, 24, 2, 4, "#b45309"],
    [55, 30, 2, 2, "#451a03"],
  ]);

  g.appendChild(branch);
  svg.appendChild(g);
  return svg;
}

/**
 * Mount swaying pixel-art maple/oak branches with autumn leaves and acorns
 * at the top corners of the viewport (when target is `body`/`documentElement`)
 * or inside a container element.
 */
export function mountAutumnEdgeNature(
  ctx: MountContext,
  el: Element,
  zIndex: number
): Cleanup {
  const isViewport = el === ctx.doc.body || el === ctx.doc.documentElement;
  const restorePos = isViewport ? () => {} : ctx.ensurePositioned(el);

  const wrapper = ctx.doc.createElement("div");
  wrapper.className = isViewport
    ? "sns-aut-edge-nature sns-aut-edge-nature-fixed"
    : "sns-aut-edge-nature";
  wrapper.setAttribute("aria-hidden", "true");
  wrapper.style.zIndex = String(zIndex);

  wrapper.appendChild(buildAutumnCornerBranch(ctx.doc, "left", ctx.reducedMotion));
  wrapper.appendChild(buildAutumnCornerBranch(ctx.doc, "right", ctx.reducedMotion));

  el.appendChild(wrapper);

  return () => {
    wrapper.remove();
    restorePos();
  };
}
