import type { Cleanup, MountContext } from "../../core/types";

/**
 * Mount a dewy pastel spring glass tint with a soft pink/mint rim and gentle
 * diagonal shimmer sweep across a target element.
 */
export function mountDewyGlass(ctx: MountContext, el: Element, zIndex: number): Cleanup {
  const restorePos = ctx.ensurePositioned(el);
  const wrapper = ctx.doc.createElement("div");
  wrapper.className = ctx.reducedMotion ? "sns-spr-dewy sns-still" : "sns-spr-dewy";
  wrapper.setAttribute("aria-hidden", "true");
  wrapper.style.zIndex = String(zIndex);

  const sheen = ctx.doc.createElement("span");
  sheen.className = "sns-spr-dewy-sheen";
  wrapper.appendChild(sheen);

  el.appendChild(wrapper);

  return () => {
    wrapper.remove();
    restorePos();
  };
}
