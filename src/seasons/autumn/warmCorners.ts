import type { Cleanup, MountContext } from "../../core/types";
import { createSvgEl } from "../../core/utils";

/**
 * Draw a delicate pixel-art maple leaf corner accent.
 */
function appendMapleAccent(
  doc: Document,
  parent: SVGElement,
  cx: number,
  cy: number,
  primary: string,
  highlight: string
) {
  const g = createSvgEl(doc, "g", {
    transform: `translate(${cx} ${cy})`,
    "shape-rendering": "crispEdges",
  });
  const rects: Array<[number, number, number, number, string]> = [
    [-2, -6, 4, 2, highlight],
    [-4, -4, 8, 4, primary],
    [-6, -2, 12, 2, primary],
    [-4, 0, 8, 2, primary],
    [-2, 2, 4, 2, "#991b1b"],
    [0, 4, 2, 4, "#78350f"],
    [-2, -4, 2, 2, highlight],
  ];
  for (const [x, y, w, h, fill] of rects) {
    g.appendChild(createSvgEl(doc, "rect", { x, y, width: w, height: h, fill }));
  }
  parent.appendChild(g);
}

/**
 * Mount a warm amber inset vignette sheen with delicate pixel maple leaf accents
 * in the corners of a target element.
 */
export function mountWarmCorners(ctx: MountContext, el: Element, zIndex: number): Cleanup {
  const restorePos = ctx.ensurePositioned(el);
  const wrapper = ctx.doc.createElement("div");
  wrapper.className = "sns-aut-warmth";
  wrapper.setAttribute("aria-hidden", "true");
  wrapper.style.zIndex = String(zIndex);

  const makeCorner = (
    pos: "tr" | "bl" | "br",
    cx: number,
    cy: number,
    primary: string,
    highlight: string
  ) => {
    const svg = createSvgEl(ctx.doc, "svg", {
      class: `sns-aut-warmth-corner sns-aut-warmth-${pos}`,
      viewBox: "0 0 36 36",
      focusable: "false",
      "aria-hidden": "true",
      "shape-rendering": "crispEdges",
    });
    appendMapleAccent(ctx.doc, svg, cx, cy, primary, highlight);
    return svg;
  };

  wrapper.appendChild(makeCorner("tr", 24, 13, "#ea580c", "#fbbf24"));
  wrapper.appendChild(makeCorner("bl", 12, 23, "#dc2626", "#fb923c"));
  wrapper.appendChild(makeCorner("br", 24, 23, "#d97706", "#fde68a"));

  el.appendChild(wrapper);

  return () => {
    wrapper.remove();
    restorePos();
  };
}
