import type { Cleanup, MountContext } from "../../core/types";
import { createSvgEl } from "../../core/utils";

/**
 * Mount a cute tilted inline SVG Santa hat perched on the top-right corner
 * of a target element (e.g., navbar brand mark or hero badge).
 */
export function mountSantaHat(ctx: MountContext, el: Element, zIndex: number): Cleanup {
  const restorePos = ctx.ensurePositioned(el);
  const wrapper = ctx.doc.createElement("div");
  wrapper.className = "sns-santa-hat";
  wrapper.setAttribute("aria-hidden", "true");
  wrapper.style.zIndex = String(zIndex + 1);

  const svg = createSvgEl(ctx.doc, "svg", {
    class: "sns-santa-hat-svg",
    viewBox: "0 0 40 34",
    width: "28",
    height: "24",
    focusable: "false",
    "aria-hidden": "true",
  });

  // Main red velvet cone sloping softly to the right
  svg.appendChild(
    createSvgEl(ctx.doc, "path", {
      d: "M 5 22 C 7 10, 17 4, 27 7 C 31 8.2, 33 11, 33.5 14 L 28 15 C 26 11, 22 12, 23 22 Z",
      fill: "#dc2626",
    })
  );
  // Subtle highlight fold on the cap
  svg.appendChild(
    createSvgEl(ctx.doc, "path", {
      d: "M 10 18 C 12 11, 18 8, 24 9.5",
      fill: "none",
      stroke: "rgba(255, 255, 255, 0.28)",
      "stroke-width": "2.2",
      "stroke-linecap": "round",
    })
  );
  // Darker crease shadow on the tail
  svg.appendChild(
    createSvgEl(ctx.doc, "path", {
      d: "M 23 22 C 23 15, 25 12, 29 14 L 25 22 Z",
      fill: "#b91c1c",
    })
  );
  // Fluffy white brim
  svg.appendChild(
    createSvgEl(ctx.doc, "rect", {
      x: "2",
      y: "19",
      width: "24",
      height: "7.5",
      rx: "3.75",
      fill: "#ffffff",
    })
  );
  svg.appendChild(
    createSvgEl(ctx.doc, "rect", {
      x: "3",
      y: "23.5",
      width: "22",
      height: "3",
      rx: "1.5",
      fill: "#e2e8f0",
    })
  );
  // Pom-pom
  svg.appendChild(
    createSvgEl(ctx.doc, "circle", {
      cx: "33",
      cy: "15.5",
      r: "4.6",
      fill: "#ffffff",
    })
  );
  svg.appendChild(
    createSvgEl(ctx.doc, "circle", {
      cx: "33.5",
      cy: "16.8",
      r: "3",
      fill: "#e2e8f0",
      opacity: "0.55",
    })
  );

  wrapper.appendChild(svg);
  el.appendChild(wrapper);

  return () => {
    wrapper.remove();
    restorePos();
  };
}
