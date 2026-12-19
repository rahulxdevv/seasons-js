import type { Cleanup, MountContext } from "../../core/types";
import { clamp, createSvgEl } from "../../core/utils";

export interface IcicleSpike {
  x: number;
  width: number;
  length: number;
}

/**
 * Generate a deterministic row of varied icicles spanning `width`.
 */
export function buildIciclesLayout(width: number, rng: () => number): {
  width: number;
  height: number;
  spikes: IcicleSpike[];
} {
  const w = Math.max(40, width);
  const padX = Math.min(14, w * 0.06);
  const span = Math.max(24, w - padX * 2);
  const count = clamp(Math.round(span / 18), 3, 42);
  const step = span / count;

  const spikes: IcicleSpike[] = [];
  let maxLen = 14;
  for (let i = 0; i < count; i++) {
    // Cluster longer icicles near the middle-edges, vary organically
    const isLong = rng() > 0.62;
    const isGap = rng() < 0.14;
    if (isGap) continue;
    const spikeW = clamp(step * (0.45 + rng() * 0.4), 5, 13);
    const length = isLong ? 16 + rng() * 16 : 7 + rng() * 10;
    maxLen = Math.max(maxLen, length);
    spikes.push({
      x: padX + i * step + step * (0.2 + rng() * 0.6),
      width: spikeW,
      length,
    });
  }

  return {
    width: w,
    height: Math.ceil(maxLen + 6),
    spikes,
  };
}

/**
 * Mount translucent dangling icicles beneath a target element.
 */
export function mountIcicles(
  ctx: MountContext,
  el: Element,
  zIndex: number,
  instanceIndex: number
): Cleanup {
  const restorePos = ctx.ensurePositioned(el);
  const wrapper = ctx.doc.createElement("div");
  wrapper.className = "sns-icicles";
  wrapper.setAttribute("aria-hidden", "true");
  wrapper.style.zIndex = String(zIndex);

  const svg = createSvgEl(ctx.doc, "svg", {
    class: "sns-icicles-svg",
    focusable: "false",
    "aria-hidden": "true",
  });

  const defs = createSvgEl(ctx.doc, "defs");
  const gradId = `sns-icicle-grad-${instanceIndex}`;
  const grad = createSvgEl(ctx.doc, "linearGradient", {
    id: gradId,
    x1: "0%",
    y1: "0%",
    x2: "0%",
    y2: "100%",
  });
  grad.appendChild(createSvgEl(ctx.doc, "stop", { offset: "0%", "stop-color": "#ffffff", "stop-opacity": "0.95" }));
  grad.appendChild(createSvgEl(ctx.doc, "stop", { offset: "45%", "stop-color": "#bae6fd", "stop-opacity": "0.86" }));
  grad.appendChild(createSvgEl(ctx.doc, "stop", { offset: "100%", "stop-color": "#e0f2fe", "stop-opacity": "0.7" }));
  defs.appendChild(grad);
  svg.appendChild(defs);

  const ridge = createSvgEl(ctx.doc, "path", {
    fill: "rgba(240, 249, 255, 0.9)",
  });
  const spikesLayer = createSvgEl(ctx.doc, "g");
  svg.appendChild(spikesLayer);
  svg.appendChild(ridge);
  wrapper.appendChild(svg);
  el.appendChild(wrapper);

  const render = (rect: DOMRectReadOnly) => {
    const width = rect.width || (el as HTMLElement).offsetWidth || 0;
    if (width < 40) return;

    const rng = ctx.createRng(`icicles:${instanceIndex}`);
    const layout = buildIciclesLayout(width, rng);

    svg.setAttribute("viewBox", `0 0 ${layout.width} ${layout.height}`);
    svg.style.height = `${layout.height}px`;

    // Thin frosty lip right under the element edge
    const padX = Math.min(14, layout.width * 0.06);
    ridge.setAttribute(
      "d",
      `M ${padX.toFixed(1)} 0 L ${(layout.width - padX).toFixed(1)} 0 L ${(layout.width - padX - 4).toFixed(1)} 2.5 L ${(padX + 4).toFixed(1)} 2.5 Z`
    );

    while (spikesLayer.firstChild) {
      spikesLayer.removeChild(spikesLayer.firstChild);
    }

    for (const s of layout.spikes) {
      const half = s.width / 2;
      const g = createSvgEl(ctx.doc, "g");
      g.appendChild(
        createSvgEl(ctx.doc, "path", {
          d: `M ${(s.x - half).toFixed(1)} 0 Q ${(s.x - half * 0.35).toFixed(1)} ${(s.length * 0.52).toFixed(1)}, ${s.x.toFixed(1)} ${s.length.toFixed(1)} Q ${(s.x + half * 0.35).toFixed(1)} ${(s.length * 0.52).toFixed(1)}, ${(s.x + half).toFixed(1)} 0 Z`,
          fill: `url(#${gradId})`,
        })
      );
      // Crisp left-edge specular sheen
      g.appendChild(
        createSvgEl(ctx.doc, "path", {
          d: `M ${(s.x - half * 0.32).toFixed(1)} 1.5 L ${(s.x - 0.3).toFixed(1)} ${(s.length * 0.72).toFixed(1)}`,
          stroke: "rgba(255, 255, 255, 0.9)",
          "stroke-width": "0.9",
          "stroke-linecap": "round",
        })
      );
      spikesLayer.appendChild(g);
    }
  };

  const stopResize = ctx.observeResize(el, render);

  return () => {
    stopResize();
    wrapper.remove();
    restorePos();
  };
}
