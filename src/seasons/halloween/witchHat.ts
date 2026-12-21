import type { Cleanup, MountContext } from "../../core/types";
import { createSvgEl } from "../../core/utils";

/**
 * Mount a cute tilted inline SVG pointed witch hat with purple band and gold
 * buckle perched on the top-right corner of a target brand mark or badge.
 */
export function mountWitchHat(ctx: MountContext, el: Element, zIndex: number): Cleanup {
  const restorePos = ctx.ensurePositioned(el);
  const wrapper = ctx.doc.createElement("div");
  wrapper.className = "sns-hal-witch-hat";
  wrapper.setAttribute("aria-hidden", "true");
  wrapper.style.zIndex = String(zIndex + 1);

  const svg = createSvgEl(ctx.doc, "svg", {
    class: "sns-hal-witch-hat-svg",
    viewBox: "0 0 42 36",
    width: "30",
    height: "26",
    focusable: "false",
    "aria-hidden": "true",
  });

  // Wide curved dark brim
  svg.appendChild(
    createSvgEl(ctx.doc, "ellipse", {
      cx: "20",
      cy: "29",
      rx: "17",
      ry: "4.5",
      fill: "#1e1b4b",
    })
  );
  svg.appendChild(
    createSvgEl(ctx.doc, "ellipse", {
      cx: "20",
      cy: "28",
      rx: "15.5",
      ry: "3.2",
      fill: "#0f172a",
    })
  );

  // Pointed crooked witch hat cone
  svg.appendChild(
    createSvgEl(ctx.doc, "path", {
      d: "M 10 28 C 12 18, 16 10, 22 4 C 24 2, 29 3, 28 7 C 27 8.5, 25 8.5, 24.5 11 C 25.5 16, 27.5 22, 30 28 Z",
      fill: "#1f2937",
    })
  );
  // Subtle midnight highlight fold
  svg.appendChild(
    createSvgEl(ctx.doc, "path", {
      d: "M 14 24 C 16 17, 18.5 11, 22.5 6.5",
      fill: "none",
      stroke: "rgba(168, 85, 247, 0.45)",
      "stroke-width": "1.6",
      "stroke-linecap": "round",
    })
  );
  // Crease shadow
  svg.appendChild(
    createSvgEl(ctx.doc, "path", {
      d: "M 22 28 C 23 22, 23 16, 23.5 12 C 25.5 17, 27 22, 29 28 Z",
      fill: "#0f172a",
      opacity: "0.7",
    })
  );

  // Purple hatband
  svg.appendChild(
    createSvgEl(ctx.doc, "path", {
      d: "M 10.8 24.5 Q 20 27.2 29.2 24.5 L 30 28 Q 20 30.8 10 28 Z",
      fill: "#7e22ce",
    })
  );

  // Gold buckle
  svg.appendChild(
    createSvgEl(ctx.doc, "rect", {
      x: "17.2",
      y: "24.8",
      width: "5.8",
      height: "4.6",
      rx: "0.8",
      fill: "#fbbf24",
    })
  );
  svg.appendChild(
    createSvgEl(ctx.doc, "rect", {
      x: "18.8",
      y: "26.1",
      width: "2.6",
      height: "2",
      rx: "0.3",
      fill: "#3b0764",
    })
  );

  wrapper.appendChild(svg);
  el.appendChild(wrapper);

  return () => {
    wrapper.remove();
    restorePos();
  };
}
