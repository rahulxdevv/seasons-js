import type { Cleanup, MountContext } from "../../core/types";

/**
 * Mount a clean frozen-ice glass overlay on a target element (great for buttons
 * and cards). Adds a crisp icy-blue frosted rim, subtle crystalline sheen sweep,
 * and delicate frost tint without blocking clicks.
 */
export function mountFrozen(ctx: MountContext, el: Element, zIndex: number): Cleanup {
  const restorePos = ctx.ensurePositioned(el);
  const wrapper = ctx.doc.createElement("div");
  wrapper.className = ctx.reducedMotion ? "sns-frozen sns-still" : "sns-frozen";
  wrapper.setAttribute("aria-hidden", "true");
  wrapper.style.zIndex = String(zIndex);

  const sheen = ctx.doc.createElement("span");
  sheen.className = "sns-frozen-sheen";
  wrapper.appendChild(sheen);

  el.appendChild(wrapper);

  return () => {
    wrapper.remove();
    restorePos();
  };
}
