import type { Cleanup, MountContext } from "../../core/types";
import { clamp, createSvgEl } from "../../core/utils";

export interface RaindropBead {
  x: number;
  width: number;
  length: number;
  falling: boolean;
  duration: number;
  delay: number;
}

/**
 * Generate a deterministic row of dangling translucent water beads and
 * hanging teardrops spanning `width`.
 */
export function buildRaindropsLayout(
  width: number,
  rng: () => number
): {
  width: number;
  height: number;
  beads: RaindropBead[];
} {
  const w = Math.max(40, Math.round(width));
  const padX = Math.min(14, w * 0.05);
  const span = Math.max(24, w - padX * 2);
  const count = clamp(Math.round(span / 20), 3, 36);
  const step = span / count;

  const beads: RaindropBead[] = [];
  let maxLen = 12;

  for (let i = 0; i < count; i++) {
    if (rng() < 0.16) continue;
    const isLong = rng() > 0.56;
    const length = Math.round(isLong ? 12 + rng() * 12 : 6 + rng() * 7);
    const beadW = rng() > 0.5 ? 4 : 6;
    maxLen = Math.max(maxLen, length);

    beads.push({
      x: Math.round((padX + i * step + step * (0.2 + rng() * 0.6)) / 2) * 2,
      width: beadW,
      length,
      falling: isLong && rng() > 0.35,
      duration: 2.6 + rng() * 2.2,
      delay: -(rng() * 4.2),
    });
  }

  return {
    width: w,
    height: Math.ceil(maxLen + 18),
    beads,
  };
}

/**
 * Mount dangling translucent pixel-art water beads and rhythmic hanging
 * teardrops beneath a target element.
 */
export function mountRainyDrops(
  ctx: MountContext,
  el: Element,
  zIndex: number,
  instanceIndex: number
): Cleanup {
  const restorePos = ctx.ensurePositioned(el);
  const wrapper = ctx.doc.createElement("div");
  wrapper.className = ctx.reducedMotion
    ? "sns-rain-drops sns-still"
    : "sns-rain-drops";
  wrapper.setAttribute("aria-hidden", "true");
  wrapper.style.zIndex = String(zIndex);

  const svg = createSvgEl(ctx.doc, "svg", {
    class: "sns-rain-drops-svg",
    focusable: "false",
    "aria-hidden": "true",
    "shape-rendering": "crispEdges",
  });
  const ridge = createSvgEl(ctx.doc, "rect", {
    fill: "#7dd3fc",
    opacity: "0.52",
  });
  const dropsLayer = createSvgEl(ctx.doc, "g");
  svg.appendChild(ridge);
  svg.appendChild(dropsLayer);
  wrapper.appendChild(svg);
  el.appendChild(wrapper);

  const render = (rect: DOMRectReadOnly) => {
    const htmlEl = el as HTMLElement;
    const width = rect.width || htmlEl.offsetWidth || 0;
    if (width < 40) return;

    const rng = ctx.createRng(`rain-drops:${instanceIndex}`);
    const layout = buildRaindropsLayout(width, rng);

    svg.setAttribute("viewBox", `0 0 ${layout.width} ${layout.height}`);
    svg.style.height = `${layout.height}px`;

    const padX = Math.min(14, layout.width * 0.05);
    ridge.setAttribute("x", String(Math.round(padX)));
    ridge.setAttribute("y", "0");
    ridge.setAttribute("width", String(Math.max(12, Math.round(layout.width - padX * 2))));
    ridge.setAttribute("height", "2");

    while (dropsLayer.firstChild) dropsLayer.removeChild(dropsLayer.firstChild);

    for (const b of layout.beads) {
      const g = createSvgEl(ctx.doc, "g");
      const stemLen = Math.max(2, b.length - 6);
      const dropY = stemLen;

      // Thin glistening water thread from the edge
      g.appendChild(
        createSvgEl(ctx.doc, "rect", {
          x: b.x,
          y: 0,
          width: 2,
          height: stemLen,
          fill: "#7dd3fc",
          opacity: "0.58",
        })
      );

      // Pixel teardrop body
      const dropGroup = b.falling && !ctx.reducedMotion
        ? createSvgEl(ctx.doc, "g", { class: "sns-rain-hanging-drop" })
        : createSvgEl(ctx.doc, "g");

      if (b.falling && !ctx.reducedMotion) {
        dropGroup.style.setProperty("--sns-rain-dur", `${b.duration.toFixed(2)}s`);
        dropGroup.style.setProperty("--sns-rain-delay", `${b.delay.toFixed(2)}s`);
      }

      dropGroup.appendChild(
        createSvgEl(ctx.doc, "rect", {
          x: b.x - Math.floor((b.width - 2) / 2),
          y: dropY,
          width: b.width,
          height: 4,
          fill: "#38bdf8",
          opacity: "0.86",
        })
      );
      dropGroup.appendChild(
        createSvgEl(ctx.doc, "rect", {
          x: b.x,
          y: dropY + 4,
          width: 2,
          height: 2,
          fill: "#0ea5e9",
          opacity: "0.78",
        })
      );
      // Specular highlight pixel
      dropGroup.appendChild(
        createSvgEl(ctx.doc, "rect", {
          x: b.x - Math.floor((b.width - 2) / 2),
          y: dropY,
          width: 2,
          height: 2,
          fill: "#f8fafc",
          opacity: "0.9",
        })
      );

      g.appendChild(dropGroup);
      dropsLayer.appendChild(g);
    }
  };

  const stopResize = ctx.observeResize(el, render);

  return () => {
    stopResize();
    wrapper.remove();
    restorePos();
  };
}
