import type { Cleanup, MountContext } from "../../core/types";
import { createSvgEl } from "../../core/utils";

/**
 * Mount a cute tilted inline SVG woven straw sun hat with a turquoise ribbon
 * perched on the top-right corner of a target element (e.g., brand mark or badge).
 */
export function mountSunHat(ctx: MountContext, el: Element, zIndex: number): Cleanup {
  const restorePos = ctx.ensurePositioned(el);
  const wrapper = ctx.doc.createElement("div");
  wrapper.className = "sns-sum-sun-hat";
  wrapper.setAttribute("aria-hidden", "true");
  wrapper.style.zIndex = String(zIndex + 1);

  const svg = createSvgEl(ctx.doc, "svg", {
    class: "sns-sum-sun-hat-svg",
    viewBox: "0 0 44 28",
    width: "32",
    height: "20",
    focusable: "false",
    "aria-hidden": "true",
  });

  // Back brim shadow ellipse
  svg.appendChild(
    createSvgEl(ctx.doc, "ellipse", {
      cx: "22",
      cy: "20",
      rx: "20",
      ry: "6.2",
      fill: "#d97706",
    })
  );
  // Wide woven straw brim
  svg.appendChild(
    createSvgEl(ctx.doc, "ellipse", {
      cx: "22",
      cy: "18.5",
      rx: "20",
      ry: "5.8",
      fill: "#fde68a",
    })
  );
  // Subtle woven rim texture ring
  svg.appendChild(
    createSvgEl(ctx.doc, "ellipse", {
      cx: "22",
      cy: "18.5",
      rx: "15.5",
      ry: "3.8",
      fill: "none",
      stroke: "#f59e0b",
      "stroke-width": "0.9",
      "stroke-dasharray": "3 2",
    })
  );
  // Woven straw crown dome
  svg.appendChild(
    createSvgEl(ctx.doc, "path", {
      d: "M 11 18 C 11 8, 15 4, 22 4 C 29 4, 33 8, 33 18 Z",
      fill: "#fcd34d",
    })
  );
  // Sunlit crown highlight
  svg.appendChild(
    createSvgEl(ctx.doc, "path", {
      d: "M 14 14 C 15 8, 18 6, 22 6",
      fill: "none",
      stroke: "rgba(255, 255, 255, 0.55)",
      "stroke-width": "2",
      "stroke-linecap": "round",
    })
  );
  // Turquoise ribbon band around the crown base
  svg.appendChild(
    createSvgEl(ctx.doc, "path", {
      d: "M 11.2 14.5 Q 22 17.6 32.8 14.5 L 33 18 Q 22 21 11 18 Z",
      fill: "#2dd4bf",
    })
  );
  svg.appendChild(
    createSvgEl(ctx.doc, "path", {
      d: "M 11.5 15.2 Q 22 18.2 32.5 15.2",
      fill: "none",
      stroke: "#0ea5e9",
      "stroke-width": "1",
      opacity: "0.75",
    })
  );
  // Tiny ribbon bow on the right side
  svg.appendChild(
    createSvgEl(ctx.doc, "circle", {
      cx: "30.5",
      cy: "16.5",
      r: "2.1",
      fill: "#fb7185",
    })
  );
  svg.appendChild(
    createSvgEl(ctx.doc, "circle", {
      cx: "30.5",
      cy: "16.5",
      r: "0.8",
      fill: "#fef08a",
    })
  );

  wrapper.appendChild(svg);
  el.appendChild(wrapper);

  return () => {
    wrapper.remove();
    restorePos();
  };
}
