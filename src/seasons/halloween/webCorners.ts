import type { Cleanup, MountContext } from "../../core/types";
import { createSvgEl } from "../../core/utils";

/**
 * Draw a delicate spiderweb anchored in the top-left corner `(0, 0)` of a 44x44 viewBox.
 */
function appendCornerWeb(doc: Document, parent: SVGElement, opacity: number) {
  const g = createSvgEl(doc, "g", {
    stroke: "#e2e8f0",
    "stroke-width": "1",
    fill: "none",
    opacity: String(opacity),
  });

  // Radial anchor spokes
  const spokes = [
    [0, 0, 42, 4],
    [0, 0, 38, 18],
    [0, 0, 29, 29],
    [0, 0, 18, 38],
    [0, 0, 4, 42],
  ];
  for (const [x1, y1, x2, y2] of spokes) {
    g.appendChild(createSvgEl(doc, "line", { x1, y1, x2, y2 }));
  }

  // Concentric curved web arcs
  const rings = [
    "M 11 1 Q 10 5, 10 5 Q 7 8, 8 8 Q 5 10, 5 10 Q 1 11, 1 11",
    "M 21 2 Q 19 9, 19 9 Q 14 14, 15 15 Q 9 19, 9 19 Q 2 21, 2 21",
    "M 32 3 Q 28 14, 29 14 Q 21 21, 22 22 Q 14 28, 14 29 Q 3 32, 3 32",
  ];
  for (const d of rings) {
    g.appendChild(createSvgEl(doc, "path", { d }));
  }

  parent.appendChild(g);
}

/**
 * Mount an eerie purple inset vignette with crisp delicate spiderweb SVGs in the corners.
 */
export function mountWebCorners(ctx: MountContext, el: Element, zIndex: number): Cleanup {
  const restorePos = ctx.ensurePositioned(el);
  const wrapper = ctx.doc.createElement("div");
  wrapper.className = "sns-hal-web-corners";
  wrapper.setAttribute("aria-hidden", "true");
  wrapper.style.zIndex = String(zIndex);

  const makeCorner = (pos: "tl" | "tr" | "bl" | "br", transform: string, op: number) => {
    const svg = createSvgEl(ctx.doc, "svg", {
      class: `sns-hal-web-corner sns-hal-web-${pos}`,
      viewBox: "0 0 44 44",
      focusable: "false",
      "aria-hidden": "true",
    });
    const inner = createSvgEl(ctx.doc, "g", transform ? { transform } : {});
    appendCornerWeb(ctx.doc, inner, op);
    svg.appendChild(inner);
    return svg;
  };

  wrapper.appendChild(makeCorner("tr", "translate(44 0) scale(-1 1)", 0.62));
  wrapper.appendChild(makeCorner("bl", "translate(0 44) scale(1 -1)", 0.48));
  wrapper.appendChild(makeCorner("br", "translate(44 44) scale(-1 -1)", 0.56));

  el.appendChild(wrapper);

  return () => {
    wrapper.remove();
    restorePos();
  };
}
