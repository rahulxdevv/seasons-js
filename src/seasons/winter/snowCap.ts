import type { Cleanup, MountContext } from "../../core/types";
import { clamp, createSvgEl, parsePx } from "../../core/utils";

/**
 * Compute effective top corner radii clamped to the element's half-dimensions
 * so pill-shaped elements (`border-radius: 9999px`) and circles resolve accurately.
 */
function getTopRadii(win: Window, el: Element, width: number, height: number): [number, number] {
  const cs = win.getComputedStyle(el);
  const maxR = Math.max(0, Math.min(width / 2, height / 2));
  const tl = clamp(parsePx(cs.borderTopLeftRadius, 0), 0, maxR);
  const tr = clamp(parsePx(cs.borderTopRightRadius, 0), 0, maxR);
  return [tl, tr];
}

/**
 * Compute the y-offset of a rounded rectangle's top outer border at `x`.
 */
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

export interface SnowColumn {
  x: number;
  topY: number;
  bottomY: number;
}

/**
 * Generate a clean, smooth, natural pixel-art snow cap that hugs the FULL top
 * border AND wraps snugly down the left and right rounded corners, with zero
 * noisy single-column spikes.
 */
export function buildSnowCapColumns(
  width: number,
  height: number,
  radiusTL: number,
  radiusTR: number,
  rng: () => number
): {
  cols: SnowColumn[];
  px: number;
  overhangTop: number;
  viewHeight: number;
} {
  const px = 2;
  const w = Math.max(20, Math.round(width));
  const h = Math.max(16, Math.round(height));
  const isCircleLike = w <= h + 16;

  // Cover the full width cleanly across rounded corners, stopping just before the vertical side drop
  const maxCurveDrop = isCircleLike ? Math.min(h * 0.28, 10) : Math.min(Math.max(radiusTL, radiusTR) * 0.72, 10);
  const insetL = isCircleLike ? w * 0.12 : radiusTL > 2 ? Math.max(0, radiusTL * 0.16) : 0;
  const insetR = isCircleLike ? w * 0.12 : radiusTR > 2 ? Math.max(0, radiusTR * 0.16) : 0;
  const startX = Math.floor(insetL / px) * px;
  const endX = Math.ceil((w - insetR) / px) * px;
  const span = Math.max(px * 4, endX - startX);
  const count = Math.max(4, Math.floor(span / px));

  // Smooth rhythmic drifts (no per-column random spikes!)
  const maxRows = isCircleLike ? 4 : h <= 48 ? 4 : 5;
  const waveCycles = isCircleLike ? 0.5 : Math.max(1.5, Math.round(span / 88) + 0.5);
  const phase = isCircleLike ? 0 : rng() * Math.PI * 2;
  const secondaryPhase = rng() * Math.PI * 2;

  const rawHeights: number[] = [];
  for (let i = 0; i < count; i++) {
    const t = (i + 0.5) / count;
    // Gentle rounded envelope at left and right ends so tips taper cleanly
    const edgeEnv = Math.pow(Math.sin(t * Math.PI), 0.42);
    if (isCircleLike) {
      rawHeights.push(clamp(Math.round(edgeEnv * maxRows), 1, maxRows));
    } else {
      const primary = 0.5 + 0.5 * Math.sin(t * Math.PI * 2 * waveCycles + phase);
      const secondary = 0.5 + 0.5 * Math.sin(t * Math.PI * 2 * (waveCycles * 0.5) + secondaryPhase);
      const smooth = 0.35 + 0.45 * primary + 0.2 * secondary;
      const rows = Math.round(smooth * maxRows * (0.45 + 0.55 * edgeEnv));
      rawHeights.push(clamp(rows, 1, maxRows));
    }
  }

  // Slope-limiter pass: guarantee natural stair-steps (neighbor difference <= 1 row)
  const heights = [...rawHeights];
  for (let i = 1; i < count; i++) {
    if (heights[i] > heights[i - 1] + 1) heights[i] = heights[i - 1] + 1;
  }
  for (let i = count - 2; i >= 0; i--) {
    if (heights[i] > heights[i + 1] + 1) heights[i] = heights[i + 1] + 1;
  }

  // Ensure very first and last columns taper softly to 1px height on the corner
  if (count >= 4) {
    heights[0] = Math.min(heights[0], 1);
    heights[count - 1] = Math.min(heights[count - 1], 1);
  }

  const cols: SnowColumn[] = [];
  let minY = 0;
  let maxBottomY = px;

  for (let i = 0; i < count; i++) {
    const x = startX + i * px;
    const cx = x + px / 2;
    const curveY = topBorderY(clamp(cx, 0, w), w, radiusTL, radiusTR);
    const clampedCurve = Math.min(curveY, maxCurveDrop);
    // Seat directly on the top outer border contour
    const seatY = Math.round(clampedCurve / px) * px;
    const heightPx = heights[i] * px;
    const topY = seatY - heightPx;
    const bottomY = seatY + px; // overlaps border cleanly by 1 row

    if (topY < minY) minY = topY;
    if (bottomY > maxBottomY) maxBottomY = bottomY;

    cols.push({ x, topY, bottomY });
  }

  const overhangTop = Math.ceil(Math.abs(minY)) + 2;
  const viewHeight = Math.ceil(maxBottomY + overhangTop + 2);

  return { cols, px, overhangTop, viewHeight };
}

/**
 * Helper kept exported for API compatibility and unit tests.
 */
export function buildSnowCapPath(
  width: number,
  height: number,
  radiusTL: number,
  radiusTR: number,
  rng: () => number
): { path: string; highlightPath: string; overhangTop: number; viewHeight: number } {
  const { cols, px, overhangTop, viewHeight } = buildSnowCapColumns(
    width,
    height,
    radiusTL,
    radiusTR,
    rng
  );
  const rects = cols.map(
    (c) => `M ${c.x} ${c.topY} h ${px} v ${c.bottomY - c.topY} h ${-px} Z`
  );
  const first = cols[0];
  const last = cols[cols.length - 1];
  return {
    path: rects.join(" "),
    highlightPath: first && last ? `M ${first.x} ${first.topY} H ${last.x + px}` : "",
    overhangTop,
    viewHeight,
  };
}

/**
 * Mount a clean, smooth pixel-art snow cap on a single target element.
 */
export function mountSnowCap(
  ctx: MountContext,
  el: Element,
  zIndex: number,
  instanceIndex: number
): Cleanup {
  const restorePos = ctx.ensurePositioned(el);
  const wrapper = ctx.doc.createElement("div");
  wrapper.className = "sns-snow-cap";
  wrapper.setAttribute("aria-hidden", "true");
  wrapper.style.zIndex = String(zIndex);

  const svg = createSvgEl(ctx.doc, "svg", {
    class: "sns-snow-cap-svg",
    focusable: "false",
    "aria-hidden": "true",
    "shape-rendering": "crispEdges",
  });
  const baseLayer = createSvgEl(ctx.doc, "g");
  const shadowLayer = createSvgEl(ctx.doc, "g");
  svg.appendChild(baseLayer);
  svg.appendChild(shadowLayer);
  wrapper.appendChild(svg);
  el.appendChild(wrapper);

  const render = (rect: DOMRectReadOnly) => {
    const htmlEl = el as HTMLElement;
    const width = rect.width || htmlEl.offsetWidth || 0;
    const height = rect.height || htmlEl.offsetHeight || 0;
    if (width < 20 || height < 14) return;

    const [tl, tr] = getTopRadii(ctx.win, el, width, height);
    const rng = ctx.createRng(`snow-cap:${instanceIndex}`);
    const { cols, px, overhangTop, viewHeight } = buildSnowCapColumns(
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
    while (shadowLayer.firstChild) shadowLayer.removeChild(shadowLayer.firstChild);

    for (const c of cols) {
      baseLayer.appendChild(
        createSvgEl(ctx.doc, "rect", {
          x: c.x,
          y: c.topY,
          width: px,
          height: c.bottomY - c.topY,
          fill: "#ffffff",
        })
      );
      shadowLayer.appendChild(
        createSvgEl(ctx.doc, "rect", {
          x: c.x,
          y: c.bottomY - px,
          width: px,
          height: px,
          fill: "#c8ddf7",
        })
      );
    }

    // Subtle pixel snow droplets falling gently off the cap edge
    if (!ctx.reducedMotion && width >= 110) {
      const dropCount = Math.min(2, Math.max(1, Math.floor(width / 220)));
      for (let d = 0; d < dropCount; d++) {
        const pick = cols[Math.floor((0.2 + rng() * 0.6) * cols.length)];
        if (!pick) continue;
        const drop = createSvgEl(ctx.doc, "rect", {
          class: "sns-snow-drop",
          x: pick.x,
          y: pick.bottomY,
          width: 2,
          height: 2,
          fill: "#ffffff",
        });
        drop.style.setProperty("--sns-dur", `${(3.0 + rng() * 2.2).toFixed(2)}s`);
        drop.style.setProperty("--sns-delay", `${(-rng() * 4.0).toFixed(2)}s`);
        shadowLayer.appendChild(drop);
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
