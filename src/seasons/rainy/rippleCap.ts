import type { Cleanup, MountContext } from "../../core/types";
import { clamp, createSvgEl, parsePx } from "../../core/utils";

function getTopRadii(win: Window, el: Element, width: number, height: number): [number, number] {
  const cs = win.getComputedStyle(el);
  const maxR = Math.max(0, Math.min(width / 2, height / 2));
  const tl = clamp(parsePx(cs.borderTopLeftRadius, 0), 0, maxR);
  const tr = clamp(parsePx(cs.borderTopRightRadius, 0), 0, maxR);
  return [tl, tr];
}

function topBorderY(x: number, width: number, rTL: number, rTR: number): number {
  if (x < rTL && rTL > 0) {
    const dx = rTL - x;
    return rTL - Math.sqrt(Math.max(0, rTL * rTL - dx * dx));
  }
  if (x > width - rTR && rTR > 0) {
    const dx = x - (width - rTR);
    return rTR - Math.sqrt(Math.max(0, rTR * rTR - dx * dx));
  }
  return 0;
}

export interface RippleCapColumn {
  x: number;
  topY: number;
  bottomY: number;
  hasGlint: boolean;
}

/**
 * Build a sleek rain-slicked water bead and mist rim hugging the top border
 * and wrapping rounded corners cleanly.
 */
export function buildRippleCapColumns(
  width: number,
  height: number,
  radiusTL: number,
  radiusTR: number,
  rng: () => number
): {
  cols: RippleCapColumn[];
  px: number;
  overhangTop: number;
  viewHeight: number;
} {
  const px = 2;
  const w = Math.max(20, Math.round(width));
  const h = Math.max(16, Math.round(height));
  const isCircleLike = w <= h + 16;

  const maxCurveDrop = isCircleLike
    ? Math.min(h * 0.28, 10)
    : Math.min(Math.max(radiusTL, radiusTR) * 0.72, 10);
  const insetL = isCircleLike ? w * 0.12 : radiusTL > 2 ? Math.max(0, radiusTL * 0.16) : 0;
  const insetR = isCircleLike ? w * 0.12 : radiusTR > 2 ? Math.max(0, radiusTR * 0.16) : 0;
  const startX = Math.floor(insetL / px) * px;
  const endX = Math.ceil((w - insetR) / px) * px;
  const span = Math.max(px * 4, endX - startX);
  const count = Math.max(4, Math.floor(span / px));

  // Low, sleek surface-tension water beads along the edge
  const maxRows = isCircleLike ? 3 : h <= 48 ? 3 : 4;
  const waveCycles = isCircleLike ? 0.5 : Math.max(2, Math.round(span / 68) + 0.5);
  const phase = isCircleLike ? 0 : rng() * Math.PI * 2;
  const secondPhase = rng() * Math.PI * 2;

  const rawHeights: number[] = [];
  for (let i = 0; i < count; i++) {
    const t = (i + 0.5) / count;
    const edgeEnv = Math.pow(Math.sin(t * Math.PI), 0.38);
    if (isCircleLike) {
      rawHeights.push(clamp(Math.round(edgeEnv * maxRows), 1, maxRows));
    } else {
      const wave =
        0.5 +
        0.35 * Math.sin(t * Math.PI * 2 * waveCycles + phase) +
        0.15 * Math.sin(t * Math.PI * 2 * (waveCycles * 0.5) + secondPhase);
      const rows = Math.round(wave * maxRows * (0.45 + 0.55 * edgeEnv));
      rawHeights.push(clamp(rows, 1, maxRows));
    }
  }

  // Slope-limiter for smooth water surface tension steps
  const heights = [...rawHeights];
  for (let i = 1; i < count; i++) {
    if (heights[i] > heights[i - 1] + 1) heights[i] = heights[i - 1] + 1;
  }
  for (let i = count - 2; i >= 0; i--) {
    if (heights[i] > heights[i + 1] + 1) heights[i] = heights[i + 1] + 1;
  }
  if (count >= 4) {
    heights[0] = Math.min(heights[0], 1);
    heights[count - 1] = Math.min(heights[count - 1], 1);
  }

  const cols: RippleCapColumn[] = [];
  let minY = 0;
  let maxBottomY = px;

  for (let i = 0; i < count; i++) {
    const x = startX + i * px;
    const cx = x + px / 2;
    const curveY = topBorderY(clamp(cx, 0, w), w, radiusTL, radiusTR);
    const seatY = Math.round(Math.min(curveY, maxCurveDrop) / px) * px;
    const heightPx = heights[i] * px;
    const topY = seatY - heightPx;
    const bottomY = seatY + px;

    if (topY < minY) minY = topY;
    if (bottomY > maxBottomY) maxBottomY = bottomY;

    const isPeak =
      i > 0 &&
      i < count - 1 &&
      heights[i] >= heights[i - 1] &&
      heights[i] >= heights[i + 1] &&
      heights[i] >= 2 &&
      rng() > 0.45;

    cols.push({ x, topY, bottomY, hasGlint: isPeak });
  }

  const overhangTop = Math.ceil(Math.abs(minY)) + 2;
  const viewHeight = Math.ceil(maxBottomY + overhangTop + 2);

  return { cols, px, overhangTop, viewHeight };
}

/**
 * Mount a rain-slicked water bead & mist rim along the top border of `el`,
 * complete with animated falling teardrop drips.
 */
export function mountRippleCap(
  ctx: MountContext,
  el: Element,
  zIndex: number,
  instanceIndex: number
): Cleanup {
  const restorePos = ctx.ensurePositioned(el);
  const wrapper = ctx.doc.createElement("div");
  wrapper.className = ctx.reducedMotion
    ? "sns-rain-ripple-cap sns-still"
    : "sns-rain-ripple-cap";
  wrapper.setAttribute("aria-hidden", "true");
  wrapper.style.zIndex = String(zIndex);

  const svg = createSvgEl(ctx.doc, "svg", {
    class: "sns-rain-ripple-cap-svg",
    focusable: "false",
    "aria-hidden": "true",
    "shape-rendering": "crispEdges",
  });
  const baseLayer = createSvgEl(ctx.doc, "g");
  const shimmerLayer = createSvgEl(ctx.doc, "g");
  svg.appendChild(baseLayer);
  svg.appendChild(shimmerLayer);
  wrapper.appendChild(svg);
  el.appendChild(wrapper);

  const render = (rect: DOMRectReadOnly) => {
    const htmlEl = el as HTMLElement;
    const width = rect.width || htmlEl.offsetWidth || 0;
    const height = rect.height || htmlEl.offsetHeight || 0;
    if (width < 20 || height < 14) return;

    const [tl, tr] = getTopRadii(ctx.win, el, width, height);
    const rng = ctx.createRng(`rain-ripple-cap:${instanceIndex}`);
    const { cols, px, overhangTop, viewHeight } = buildRippleCapColumns(
      width,
      height,
      tl,
      tr,
      rng
    );

    svg.setAttribute("viewBox", `0 ${-overhangTop} ${width} ${viewHeight}`);
    svg.style.left = "0px";
    svg.style.top = `${-overhangTop}px`;
    svg.style.width = `${width}px`;
    svg.style.height = `${viewHeight}px`;

    while (baseLayer.firstChild) baseLayer.removeChild(baseLayer.firstChild);
    while (shimmerLayer.firstChild) shimmerLayer.removeChild(shimmerLayer.firstChild);

    for (const c of cols) {
      // Translucent cyan water body
      baseLayer.appendChild(
        createSvgEl(ctx.doc, "rect", {
          x: c.x,
          y: c.topY,
          width: px,
          height: c.bottomY - c.topY,
          fill: "#7dd3fc",
          opacity: "0.78",
        })
      );
      // Darker slate-blue underside hugging the border
      baseLayer.appendChild(
        createSvgEl(ctx.doc, "rect", {
          x: c.x,
          y: c.bottomY - px,
          width: px,
          height: px,
          fill: "#0ea5e9",
          opacity: "0.62",
        })
      );
      // Mist-white specular glint on water crests
      if (c.hasGlint) {
        shimmerLayer.appendChild(
          createSvgEl(ctx.doc, "rect", {
            x: c.x,
            y: c.topY,
            width: px,
            height: px,
            fill: "#f8fafc",
            opacity: "0.9",
          })
        );
      }
    }

    // Animated falling teardrop drips off the rim
    if (!ctx.reducedMotion && width >= 88) {
      const dripCount = clamp(Math.floor(width / 150), 1, 4);
      for (let d = 0; d < dripCount; d++) {
        const pick = cols[Math.floor((0.14 + rng() * 0.72) * cols.length)];
        if (!pick) continue;
        const dripG = createSvgEl(ctx.doc, "g", { class: "sns-rain-drip" });
        dripG.style.setProperty("--sns-rain-dur", `${(2.4 + rng() * 2.2).toFixed(2)}s`);
        dripG.style.setProperty("--sns-rain-delay", `${(-rng() * 3.8).toFixed(2)}s`);
        dripG.appendChild(
          createSvgEl(ctx.doc, "rect", {
            x: pick.x,
            y: pick.bottomY,
            width: 2,
            height: 4,
            fill: "#38bdf8",
            opacity: "0.85",
          })
        );
        dripG.appendChild(
          createSvgEl(ctx.doc, "rect", {
            x: pick.x,
            y: pick.bottomY,
            width: 2,
            height: 2,
            fill: "#e2e8f0",
            opacity: "0.9",
          })
        );
        shimmerLayer.appendChild(dripG);
      }
    }
  };

  const stopResize = ctx.observeResize(el, render);

  return () => {
    stopResize();
    wrapper.remove();
    restorePos();
  };
}
