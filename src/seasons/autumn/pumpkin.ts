import type { Cleanup, MountContext } from "../../core/types";
import { createSvgEl } from "../../core/utils";

/**
 * Mount a cute tilted inline SVG plump autumn pumpkin with curling vine stem
 * perched on the top-right corner of a target element (e.g., navbar brand mark or badge).
 */
export function mountPumpkinBadge(ctx: MountContext, el: Element, zIndex: number): Cleanup {
  const restorePos = ctx.ensurePositioned(el);
  const wrapper = ctx.doc.createElement("div");
  wrapper.className = "sns-aut-pumpkin";
  wrapper.setAttribute("aria-hidden", "true");
  wrapper.style.zIndex = String(zIndex + 1);

  const svg = createSvgEl(ctx.doc, "svg", {
    class: "sns-aut-pumpkin-svg",
    viewBox: "0 0 36 30",
    width: "26",
    height: "22",
    focusable: "false",
    "aria-hidden": "true",
  });

  // Curling harvest vine
  svg.appendChild(
    createSvgEl(ctx.doc, "path", {
      d: "M 18 9 C 22 4, 29 4, 28 9 C 27 11, 24 11, 25 8.5",
      fill: "none",
      stroke: "#65a30d",
      "stroke-width": "1.6",
      "stroke-linecap": "round",
    })
  );

  // Sturdy brown stem
  svg.appendChild(
    createSvgEl(ctx.doc, "path", {
      d: "M 16 10 L 17.5 3.5 C 18 2.5, 20.5 2.5, 20.5 4 L 20 10 Z",
      fill: "#78350f",
    })
  );
  svg.appendChild(
    createSvgEl(ctx.doc, "path", {
      d: "M 17 9 L 18 4",
      stroke: "#92400e",
      "stroke-width": "1.1",
      "stroke-linecap": "round",
    })
  );

  // Outer left & right pumpkin lobes
  svg.appendChild(
    createSvgEl(ctx.doc, "ellipse", {
      cx: "11.5",
      cy: "18.5",
      rx: "7.5",
      ry: "8.5",
      fill: "#ea580c",
    })
  );
  svg.appendChild(
    createSvgEl(ctx.doc, "ellipse", {
      cx: "24.5",
      cy: "18.5",
      rx: "7.5",
      ry: "8.5",
      fill: "#c2410c",
    })
  );

  // Center plump lobe
  svg.appendChild(
    createSvgEl(ctx.doc, "ellipse", {
      cx: "18",
      cy: "18.5",
      rx: "6.5",
      ry: "9.2",
      fill: "#f97316",
    })
  );

  // Warm sunlit highlight on left lobe & center
  svg.appendChild(
    createSvgEl(ctx.doc, "ellipse", {
      cx: "15.5",
      cy: "15",
      rx: "2.2",
      ry: "4",
      fill: "#fbbf24",
      opacity: "0.55",
    })
  );
  svg.appendChild(
    createSvgEl(ctx.doc, "ellipse", {
      cx: "9",
      cy: "16",
      rx: "1.6",
      ry: "3.2",
      fill: "#fb923c",
      opacity: "0.65",
    })
  );

  // Subtle green leaf tucked at base of stem
  svg.appendChild(
    createSvgEl(ctx.doc, "path", {
      d: "M 16 10 C 12 7, 9 9, 10 12 C 12.5 12, 15 11.5, 16 10 Z",
      fill: "#65a30d",
    })
  );

  wrapper.appendChild(svg);
  el.appendChild(wrapper);

  return () => {
    wrapper.remove();
    restorePos();
  };
}
