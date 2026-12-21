import type { Cleanup, MountContext } from "../../core/types";

/**
 * Mount a warm champagne-gold & crimson frosted rim with a sparkling diagonal
 * holiday sheen sweep on a target element without blocking pointer events.
 */
export function mountFestiveGlass(
  ctx: MountContext,
  el: Element,
  zIndex: number
): Cleanup {
  const restorePos = ctx.ensurePositioned(el);
  const wrapper = ctx.doc.createElement("div");
  wrapper.className = ctx.reducedMotion
    ? "sns-xmas-festive sns-still"
    : "sns-xmas-festive";
  wrapper.setAttribute("aria-hidden", "true");
  wrapper.style.zIndex = String(zIndex);

  const sheen = ctx.doc.createElement("span");
  sheen.className = "sns-xmas-festive-sheen";
  wrapper.appendChild(sheen);

  el.appendChild(wrapper);

  return () => {
    wrapper.remove();
    restorePos();
  };
}
