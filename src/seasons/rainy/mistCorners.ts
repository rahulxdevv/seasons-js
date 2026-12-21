import type { Cleanup, MountContext } from "../../core/types";
import { createSvgEl } from "../../core/utils";

function appendCloudCurl(
  doc: Document,
  parent: SVGElement,
  x: number,
  y: number,
  opacity: number
) {
  const g = createSvgEl(doc, "g", {
    transform: `translate(${x} ${y})`,
    opacity: String(opacity),
    "shape-rendering": "crispEdges",
  });
  // Soft pixel mist curl puff
  g.appendChild(createSvgEl(doc, "rect", { x: 2, y: 4, width: 12, height: 4, fill: "#e2e8f0" }));
  g.appendChild(createSvgEl(doc, "rect", { x: 4, y: 2, width: 6, height: 2, fill: "#f8fafc" }));
  g.appendChild(createSvgEl(doc, "rect", { x: 0, y: 6, width: 16, height: 2, fill: "#cbd5e1" }));
  // Tiny glistening dewdrop beneath
  g.appendChild(createSvgEl(doc, "rect", { x: 6, y: 11, width: 2, height: 4, fill: "#38bdf8" }));
  g.appendChild(createSvgEl(doc, "rect", { x: 6, y: 11, width: 2, height: 2, fill: "#f8fafc" }));
  g.appendChild(createSvgEl(doc, "rect", { x: 12, y: 13, width: 2, height: 2, fill: "#5eead4" }));
  parent.appendChild(g);
}

/**
 * Mount a cool slate-blue misty inset sheen with delicate pixel cloud-curl
 * and dewdrop accents in the corners of `el`.
 */
export function mountMistCorners(
  ctx: MountContext,
  el: Element,
  zIndex: number
): Cleanup {
  const restorePos = ctx.ensurePositioned(el);
  const wrapper = ctx.doc.createElement("div");
  wrapper.className = "sns-rain-mist";
  wrapper.setAttribute("aria-hidden", "true");
  wrapper.style.zIndex = String(zIndex);

  const makeCorner = (
    pos: "tl" | "tr" | "bl" | "br",
    cx: number,
    cy: number,
    op: number
  ) => {
    const svg = createSvgEl(ctx.doc, "svg", {
      class: `sns-rain-mist-corner sns-rain-mist-${pos}`,
      viewBox: "0 0 42 42",
      focusable: "false",
      "aria-hidden": "true",
      "shape-rendering": "crispEdges",
    });
    appendCloudCurl(ctx.doc, svg, cx, cy, op);
    return svg;
  };

  wrapper.appendChild(makeCorner("tl", 6, 8, 0.58));
  wrapper.appendChild(makeCorner("tr", 20, 8, 0.5));
  wrapper.appendChild(makeCorner("bl", 6, 20, 0.48));
  wrapper.appendChild(makeCorner("br", 20, 20, 0.56));

  el.appendChild(wrapper);

  return () => {
    wrapper.remove();
    restorePos();
  };
}
