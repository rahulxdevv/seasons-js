import type { Cleanup, MountContext } from "../../core/types";
import { createSvgEl } from "../../core/utils";

/**
 * Draw a crisp, delicate 6-point snowflake crystal inside an SVG group.
 */
function appendSnowflake(
  doc: Document,
  parent: SVGElement,
  cx: number,
  cy: number,
  radius: number,
  opacity: number
) {
  const g = createSvgEl(doc, "g", {
    transform: `translate(${cx} ${cy})`,
    opacity: String(opacity),
    stroke: "#e0f2fe",
    "stroke-width": "1.1",
    "stroke-linecap": "round",
    fill: "none",
  });

  for (let i = 0; i < 6; i++) {
    const angle = i * 60;
    const arm = createSvgEl(doc, "g", { transform: `rotate(${angle})` });
    arm.appendChild(createSvgEl(doc, "line", { x1: "0", y1: "0", x2: "0", y2: String(-radius) }));
    const b1 = -radius * 0.58;
    const bLen = radius * 0.28;
    arm.appendChild(
      createSvgEl(doc, "path", {
        d: `M ${(-bLen * 0.72).toFixed(1)} ${(b1 - bLen * 0.62).toFixed(1)} L 0 ${b1.toFixed(1)} L ${(bLen * 0.72).toFixed(1)} ${(b1 - bLen * 0.62).toFixed(1)}`,
      })
    );
    g.appendChild(arm);
  }
  parent.appendChild(g);
}

/**
 * Mount a clean, subtle frosted-glass icy sheen with delicate 6-point
 * snowflake accents in the corners of a target element.
 */
export function mountFrost(ctx: MountContext, el: Element, zIndex: number): Cleanup {
  const restorePos = ctx.ensurePositioned(el);
  const wrapper = ctx.doc.createElement("div");
  wrapper.className = "sns-frost";
  wrapper.setAttribute("aria-hidden", "true");
  wrapper.style.zIndex = String(zIndex);

  // Subtle corner snowflake accents (bottom corners keep top clean under snow caps)
  const makeCorner = (pos: "tr" | "bl" | "br", cx: number, cy: number, r: number, op: number) => {
    const svg = createSvgEl(ctx.doc, "svg", {
      class: `sns-frost-corner sns-frost-${pos}`,
      viewBox: "0 0 36 36",
      focusable: "false",
      "aria-hidden": "true",
    });
    appendSnowflake(ctx.doc, svg, cx, cy, r, op);
    return svg;
  };

  wrapper.appendChild(makeCorner("tr", 24, 12, 7.5, 0.55));
  wrapper.appendChild(makeCorner("bl", 12, 24, 6.5, 0.45));
  wrapper.appendChild(makeCorner("br", 24, 24, 8.5, 0.5));

  el.appendChild(wrapper);

  return () => {
    wrapper.remove();
    restorePos();
  };
}
