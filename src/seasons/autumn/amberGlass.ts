import type { Cleanup, MountContext } from "../../core/types";

/**
 * Mount a warm cozy amber-tinted glass rim with diagonal golden sheen sweep
 * over a target element (great for buttons, badges, and cards).
 */
export function mountAmberGlass(ctx: MountContext, el: Element, zIndex: number): Cleanup {
  const restorePos = ctx.ensurePositioned(el);
  const wrapper = ctx.doc.createElement("div");
  wrapper.className = ctx.reducedMotion ? "sns-aut-amber sns-still" : "sns-aut-amber";
  wrapper.setAttribute("aria-hidden", "true");
  wrapper.style.zIndex = String(zIndex);

  const sheen = ctx.doc.createElement("span");
  sheen.className = "sns-aut-amber-sheen";
  wrapper.appendChild(sheen);

  el.appendChild(wrapper);

  return () => {
    wrapper.remove();
    restorePos();
  };
}
