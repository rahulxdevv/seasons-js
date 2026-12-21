import type { Cleanup, MountContext } from "../../core/types";

/**
 * Mount a warm translucent sunlit ocean-glass rim with a diagonal golden
 * sheen sweep on a target element (great for buttons and cards).
 */
export function mountSunnyGlass(ctx: MountContext, el: Element, zIndex: number): Cleanup {
  const restorePos = ctx.ensurePositioned(el);
  const wrapper = ctx.doc.createElement("div");
  wrapper.className = ctx.reducedMotion ? "sns-sum-sunny sns-still" : "sns-sum-sunny";
  wrapper.setAttribute("aria-hidden", "true");
  wrapper.style.zIndex = String(zIndex);

  const sheen = ctx.doc.createElement("span");
  sheen.className = "sns-sum-sunny-sheen";
  wrapper.appendChild(sheen);

  el.appendChild(wrapper);

  return () => {
    wrapper.remove();
    restorePos();
  };
}
