import type { Cleanup, MountContext } from "../../core/types";

/**
 * Mount a dark violet haunted glass overlay with a glowing orange/purple rim
 * and slow diagonal ghostly sheen sweep.
 */
export function mountSpookyGlass(ctx: MountContext, el: Element, zIndex: number): Cleanup {
  const restorePos = ctx.ensurePositioned(el);
  const wrapper = ctx.doc.createElement("div");
  wrapper.className = ctx.reducedMotion
    ? "sns-hal-spooky-glass sns-still"
    : "sns-hal-spooky-glass";
  wrapper.setAttribute("aria-hidden", "true");
  wrapper.style.zIndex = String(zIndex);

  const sheen = ctx.doc.createElement("span");
  sheen.className = "sns-hal-spooky-sheen";
  wrapper.appendChild(sheen);

  el.appendChild(wrapper);

  return () => {
    wrapper.remove();
    restorePos();
  };
}
