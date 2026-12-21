import type { Cleanup, MountContext } from "../../core/types";
import { createSvgEl } from "../../core/utils";

/**
 * Draw a delicate pixel-art sunburst icon inside an SVG group.
 */
function appendSunburst(
  doc: Document,
  parent: SVGElement,
  cx: number,
  cy: number,
  opacity: number
) {
  const g = createSvgEl(doc, "g", {
    transform: `translate(${cx} ${cy})`,
    opacity: String(opacity),
    "shape-rendering": "crispEdges",
  });
  const rects: Array<[number, number, number, number, string]> = [
    [-2, -2, 4, 4, "#fde047"],
    [-3, -1, 6, 2, "#fef08a"],
    [-1, -3, 2, 6, "#fef08a"],
    [-1, -6, 2, 2, "#facc15"],
    [-1, 4, 2, 2, "#facc15"],
    [-6, -1, 2, 2, "#facc15"],
    [4, -1, 2, 2, "#facc15"],
    [-5, -5, 2, 2, "#fef08a"],
    [3, -5, 2, 2, "#fef08a"],
    [-5, 3, 2, 2, "#fef08a"],
    [3, 3, 2, 2, "#fef08a"],
  ];
  for (const [x, y, w, h, fill] of rects) {
    g.appendChild(createSvgEl(doc, "rect", { x, y, width: w, height: h, fill }));
  }
  parent.appendChild(g);
}

/**
 * Draw a cute pixel-art coral starfish inside an SVG group.
 */
function appendStarfish(
  doc: Document,
  parent: SVGElement,
  cx: number,
  cy: number,
  opacity: number
) {
  const g = createSvgEl(doc, "g", {
    transform: `translate(${cx} ${cy})`,
    opacity: String(opacity),
    "shape-rendering": "crispEdges",
  });
  const rects: Array<[number, number, number, number, string]> = [
    [-1, -6, 2, 4, "#fb7185"],
    [-2, -2, 4, 4, "#fb7185"],
    [-6, -2, 4, 2, "#fb7185"],
    [2, -2, 4, 2, "#fb7185"],
    [-4, 2, 2, 4, "#fb923c"],
    [2, 2, 2, 4, "#fb923c"],
    [-1, -1, 2, 2, "#fef08a"],
  ];
  for (const [x, y, w, h, fill] of rects) {
    g.appendChild(createSvgEl(doc, "rect", { x, y, width: w, height: h, fill }));
  }
  parent.appendChild(g);
}

/**
 * Mount a warm golden sunlit inset sheen with delicate pixel sunburst
 * and starfish corner accents on a target element.
 */
export function mountSunGlow(ctx: MountContext, el: Element, zIndex: number): Cleanup {
  const restorePos = ctx.ensurePositioned(el);
  const wrapper = ctx.doc.createElement("div");
  wrapper.className = "sns-sum-sun-glow";
  wrapper.setAttribute("aria-hidden", "true");
  wrapper.style.zIndex = String(zIndex);

  const makeCorner = (
    pos: "tr" | "bl" | "br",
    kind: "sun" | "starfish",
    cx: number,
    cy: number,
    op: number
  ) => {
    const svg = createSvgEl(ctx.doc, "svg", {
      class: `sns-sum-sun-corner sns-sum-sun-${pos}`,
      viewBox: "0 0 36 36",
      focusable: "false",
      "aria-hidden": "true",
    });
    if (kind === "sun") appendSunburst(ctx.doc, svg, cx, cy, op);
    else appendStarfish(ctx.doc, svg, cx, cy, op);
    return svg;
  };

  wrapper.appendChild(makeCorner("tr", "sun", 24, 12, 0.62));
  wrapper.appendChild(makeCorner("bl", "starfish", 12, 24, 0.52));
  wrapper.appendChild(makeCorner("br", "sun", 24, 24, 0.45));

  el.appendChild(wrapper);

  return () => {
    wrapper.remove();
    restorePos();
  };
}
