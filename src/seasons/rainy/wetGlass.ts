import type { Cleanup, MountContext } from "../../core/types";
import { createSvgEl } from "../../core/utils";

/**
 * Mount a cool rain-streaked glass overlay with vertical condensation beads
 * and a slow diagonal misty sheen sweep.
 */
export function mountWetGlass(
  ctx: MountContext,
  el: Element,
  zIndex: number
): Cleanup {
  const restorePos = ctx.ensurePositioned(el);
  const wrapper = ctx.doc.createElement("div");
  wrapper.className = ctx.reducedMotion
    ? "sns-rain-wet sns-still"
    : "sns-rain-wet";
  wrapper.setAttribute("aria-hidden", "true");
  wrapper.style.zIndex = String(zIndex);

  // Subtle vertical condensation streaks & micro beads
  const svg = createSvgEl(ctx.doc, "svg", {
    class: "sns-rain-wet-streaks",
    viewBox: "0 0 100 100",
    preserveAspectRatio: "none",
    focusable: "false",
    "aria-hidden": "true",
  });

  const streaks: Array<[number, number, number, number]> = [
    [14, 8, 34, 0.22],
    [32, 22, 46, 0.16],
    [58, 12, 30, 0.2],
    [76, 30, 42, 0.18],
    [88, 6, 28, 0.24],
  ];

  for (const [x, y, len, op] of streaks) {
    svg.appendChild(
      createSvgEl(ctx.doc, "line", {
        x1: x,
        y1: y,
        x2: x,
        y2: y + len,
        stroke: "#e2e8f0",
        "stroke-width": "0.6",
        "stroke-opacity": String(op),
        "stroke-linecap": "round",
      })
    );
    svg.appendChild(
      createSvgEl(ctx.doc, "circle", {
        cx: x,
        cy: y + len,
        r: "1.1",
        fill: "#7dd3fc",
        opacity: String(Math.min(0.65, op + 0.25)),
      })
    );
  }

  wrapper.appendChild(svg);

  const sheen = ctx.doc.createElement("span");
  sheen.className = "sns-rain-wet-sheen";
  wrapper.appendChild(sheen);

  el.appendChild(wrapper);

  return () => {
    wrapper.remove();
    restorePos();
  };
}
