import type { Cleanup, MountContext } from "../../core/types";
import { createSvgEl } from "../../core/utils";

/**
 * Mount a cute tilted inline SVG yellow rain umbrella perched on the
 * top-right corner of a brand mark or hero badge.
 */
export function mountUmbrellaBadge(
  ctx: MountContext,
  el: Element,
  zIndex: number
): Cleanup {
  const restorePos = ctx.ensurePositioned(el);
  const wrapper = ctx.doc.createElement("div");
  wrapper.className = "sns-rain-umbrella";
  wrapper.setAttribute("aria-hidden", "true");
  wrapper.style.zIndex = String(zIndex + 1);

  const svg = createSvgEl(ctx.doc, "svg", {
    class: "sns-rain-umbrella-svg",
    viewBox: "0 0 40 36",
    width: "28",
    height: "25",
    focusable: "false",
    "aria-hidden": "true",
  });

  // Top ferrule tip
  svg.appendChild(
    createSvgEl(ctx.doc, "rect", {
      x: "18.5",
      y: "2",
      width: "3",
      height: "4",
      rx: "1.5",
      fill: "#334155",
    })
  );

  // Curved wooden handle shaft + J-hook
  svg.appendChild(
    createSvgEl(ctx.doc, "path", {
      d: "M 20 18 L 20 29 C 20 32.5, 14.5 32.5, 14.5 29",
      fill: "none",
      stroke: "#475569",
      "stroke-width": "2.4",
      "stroke-linecap": "round",
    })
  );
  svg.appendChild(
    createSvgEl(ctx.doc, "path", {
      d: "M 20 28 C 20 32, 14.5 32, 14.5 29",
      fill: "none",
      stroke: "#f59e0b",
      "stroke-width": "2.6",
      "stroke-linecap": "round",
    })
  );

  // Main bright yellow canopy with scalloped bottom edge
  svg.appendChild(
    createSvgEl(ctx.doc, "path", {
      d: "M 4 19 C 4 9.5, 11 5, 20 5 C 29 5, 36 9.5, 36 19 Q 32 16.5, 28 19 Q 24 16.5, 20 19 Q 16 16.5, 12 19 Q 8 16.5, 4 19 Z",
      fill: "#fbbf24",
    })
  );

  // Center rib panel in warm amber for depth
  svg.appendChild(
    createSvgEl(ctx.doc, "path", {
      d: "M 20 5 C 15.5 5.6, 12.5 10.5, 12 19 Q 16 16.5, 20 19 Q 24 16.5, 28 19 C 27.5 10.5, 24.5 5.6, 20 5 Z",
      fill: "#f59e0b",
    })
  );

  // Soft cream-yellow highlight on left panel
  svg.appendChild(
    createSvgEl(ctx.doc, "path", {
      d: "M 8 14 C 9.5 10, 12.5 7.6, 16 6.8",
      fill: "none",
      stroke: "#fde68a",
      "stroke-width": "2",
      "stroke-linecap": "round",
    })
  );

  // Tiny cyan raindrop rolling off the rim
  svg.appendChild(
    createSvgEl(ctx.doc, "circle", {
      cx: "34.5",
      cy: "22.5",
      r: "1.6",
      fill: "#38bdf8",
    })
  );
  svg.appendChild(
    createSvgEl(ctx.doc, "circle", {
      cx: "7",
      cy: "23",
      r: "1.2",
      fill: "#7dd3fc",
    })
  );

  wrapper.appendChild(svg);
  el.appendChild(wrapper);

  return () => {
    wrapper.remove();
    restorePos();
  };
}
