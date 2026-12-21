import type { Cleanup, MountContext } from "../../core/types";
import { clamp, createSvgEl } from "../../core/utils";

/**
 * Mount warm twinkling gold & snow-white 4-point holiday stars biased toward
 * the outer edges of a target element so inner text stays crisp.
 */
export function mountChristmasSparkles(
  ctx: MountContext,
  el: Element,
  zIndex: number,
  instanceIndex: number
): Cleanup {
  const restorePos = ctx.ensurePositioned(el);
  const wrapper = ctx.doc.createElement("div");
  wrapper.className = ctx.reducedMotion
    ? "sns-xmas-sparkles sns-still"
    : "sns-xmas-sparkles";
  wrapper.setAttribute("aria-hidden", "true");
  wrapper.style.zIndex = String(Math.max(0, zIndex));

  const svg = createSvgEl(ctx.doc, "svg", {
    class: "sns-xmas-sparkles-svg",
    focusable: "false",
    "aria-hidden": "true",
  });
  wrapper.appendChild(svg);
  el.appendChild(wrapper);

  const render = (rect: DOMRectReadOnly) => {
    const htmlEl = el as HTMLElement;
    const width = rect.width || htmlEl.offsetWidth || 0;
    const height = rect.height || htmlEl.offsetHeight || 0;
    if (width < 40 || height < 24) return;

    const rng = ctx.createRng(`xmas-sparkles:${instanceIndex}`);
    const count = clamp(Math.round((width * height) / 21000), 4, 14);

    svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
    while (svg.firstChild) svg.removeChild(svg.firstChild);

    const colors = ["#facc15", "#fde047", "#fef08a", "#ffffff"];

    for (let i = 0; i < count; i++) {
      const edgeBand = rng();
      let x: number;
      let y: number;
      if (edgeBand < 0.36) {
        x = 18 + rng() * (width - 36);
        y = 10 + rng() * Math.min(48, height * 0.25);
      } else if (edgeBand < 0.68) {
        x = 14 + rng() * Math.min(90, width * 0.16);
        y = 18 + rng() * (height - 36);
      } else {
        x = width - 14 - rng() * Math.min(90, width * 0.16);
        y = 18 + rng() * (height - 36);
      }

      const size = 3.2 + rng() * 4.0;
      const dur = 2.4 + rng() * 2.5;
      const delay = -(rng() * 4.5);
      const color = colors[Math.floor(rng() * colors.length)];

      const star = createSvgEl(ctx.doc, "path", {
        class: "sns-xmas-sparkle",
        d: `M 0 ${-size} Q 0 0 ${size} 0 Q 0 0 0 ${size} Q 0 0 ${-size} 0 Q 0 0 0 ${-size} Z`,
        fill: color,
        transform: `translate(${x.toFixed(1)} ${y.toFixed(1)})`,
      });
      star.style.setProperty("--sns-xmas-dur", `${dur.toFixed(2)}s`);
      star.style.setProperty("--sns-xmas-delay", `${delay.toFixed(2)}s`);
      svg.appendChild(star);
    }
  };

  const stopResize = ctx.observeResize(el, render);

  return () => {
    stopResize();
    wrapper.remove();
    restorePos();
  };
}
