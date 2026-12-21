import type { Cleanup, MountContext } from "../../core/types";
import { createSvgEl } from "../../core/utils";

/**
 * Mount a cute tilted inline SVG deluxe Santa hat with fluffy white trim and
 * a twinkling gold star pin perched on the top-right corner of a target element.
 */
export function mountChristmasHat(
  ctx: MountContext,
  el: Element,
  zIndex: number
): Cleanup {
  const restorePos = ctx.ensurePositioned(el);
  const wrapper = ctx.doc.createElement("div");
  wrapper.className = ctx.reducedMotion
    ? "sns-xmas-santa-hat sns-still"
    : "sns-xmas-santa-hat";
  wrapper.setAttribute("aria-hidden", "true");
  wrapper.style.zIndex = String(zIndex + 1);

  const svg = createSvgEl(ctx.doc, "svg", {
    class: "sns-xmas-santa-hat-svg",
    viewBox: "0 0 42 36",
    width: "30",
    height: "26",
    focusable: "false",
    "aria-hidden": "true",
  });

  // Main crimson velvet cone sloping softly to the right
  svg.appendChild(
    createSvgEl(ctx.doc, "path", {
      d: "M 5 23 C 7 10, 17 3, 28 7 C 32 8.4, 34 11.4, 34.5 15 L 29 16 C 27 11.5, 22.5 12.5, 24 23 Z",
      fill: "#dc2626",
    })
  );
  // Subtle highlight fold on the cap
  svg.appendChild(
    createSvgEl(ctx.doc, "path", {
      d: "M 10 19 C 12.5 11.5, 18.5 8, 25 9.8",
      fill: "none",
      stroke: "#fca5a5",
      "stroke-width": "2",
      "stroke-linecap": "round",
      opacity: "0.45",
    })
  );
  // Deep crimson crease shadow on the tail
  svg.appendChild(
    createSvgEl(ctx.doc, "path", {
      d: "M 23.5 23 C 23.5 15.5, 26 12.5, 30 14.5 L 25.5 23 Z",
      fill: "#991b1b",
    })
  );
  // Gold embroidered trim piping above the fluffy brim
  svg.appendChild(
    createSvgEl(ctx.doc, "rect", {
      x: "4",
      y: "18.8",
      width: "21",
      height: "2",
      rx: "1",
      fill: "#facc15",
    })
  );
  // Fluffy white brim
  svg.appendChild(
    createSvgEl(ctx.doc, "rect", {
      x: "2",
      y: "20",
      width: "25",
      height: "8",
      rx: "4",
      fill: "#ffffff",
    })
  );
  svg.appendChild(
    createSvgEl(ctx.doc, "rect", {
      x: "3.5",
      y: "24.8",
      width: "22",
      height: "3",
      rx: "1.5",
      fill: "#f1f5f9",
    })
  );
  // Pom-pom
  svg.appendChild(
    createSvgEl(ctx.doc, "circle", {
      cx: "34.2",
      cy: "16.5",
      r: "4.8",
      fill: "#ffffff",
    })
  );
  svg.appendChild(
    createSvgEl(ctx.doc, "circle", {
      cx: "34.8",
      cy: "17.8",
      r: "3",
      fill: "#f1f5f9",
      opacity: "0.8",
    })
  );

  // Twinkling gold star pin on the hat brim
  svg.appendChild(
    createSvgEl(ctx.doc, "path", {
      class: "sns-xmas-hat-star",
      d: "M 14.5 13 L 15.8 16.4 L 19.4 16.6 L 16.6 18.8 L 17.5 22.2 L 14.5 20.2 L 11.5 22.2 L 12.4 18.8 L 9.6 16.6 L 13.2 16.4 Z",
      fill: "#facc15",
      stroke: "#ca8a04",
      "stroke-width": "0.6",
    })
  );

  wrapper.appendChild(svg);
  el.appendChild(wrapper);

  return () => {
    wrapper.remove();
    restorePos();
  };
}
