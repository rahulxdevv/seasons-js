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

export interface WaveColumn {
  x: number;
  topY: number;
  bottomY: number;
  foam: boolean;
}

/**
 * Generate a crisp pixel-art turquoise ocean wave & white seafoam crest
 * hugging the top border and wrapping rounded corners.
 */
export function buildWaveCapColumns(
  width: number,
  height: number,
  radiusTL: number,
  radiusTR: number,
  rng: () => number
): {
  cols: WaveColumn[];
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

  const maxRows = isCircleLike ? 4 : h <= 48 ? 4 : 5;
  const waveCycles = isCircleLike ? 0.5 : Math.max(1.5, Math.round(span / 72) + 0.5);
  const phase = isCircleLike ? 0 : rng() * Math.PI * 2;
  const secondaryPhase = rng() * Math.PI * 2;

  const rawHeights: number[] = [];
  for (let i = 0; i < count; i++) {
    const t = (i + 0.5) / count;
    const edgeEnv = Math.pow(Math.sin(t * Math.PI), 0.4);
    if (isCircleLike) {
      rawHeights.push(clamp(Math.round(edgeEnv * maxRows), 1, maxRows));
    } else {
      // Slightly sharper cresting ocean wave shape
      const primary = 0.5 + 0.5 * Math.sin(t * Math.PI * 2 * waveCycles + phase);
      const secondary = 0.5 + 0.5 * Math.sin(t * Math.PI * 2 * (waveCycles * 1.5) + secondaryPhase);
      const crest = Math.pow(primary, 0.85) * 0.65 + secondary * 0.35;
      const rows = Math.round((0.28 + crest * 0.72) * maxRows * (0.45 + 0.55 * edgeEnv));
      rawHeights.push(clamp(rows, 1, maxRows));
    }
  }

  // Slope-limiter pass for crisp pixel stair-steps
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

  const cols: WaveColumn[] = [];
  let minY = 0;
  let maxBottomY = px;

  for (let i = 0; i < count; i++) {
    const x = startX + i * px;
    const cx = x + px / 2;
    const curveY = topBorderY(clamp(cx, 0, w), w, radiusTL, radiusTR);
    const clampedCurve = Math.min(curveY, maxCurveDrop);
    const seatY = Math.round(clampedCurve / px) * px;
    const heightPx = heights[i] * px;
    const topY = seatY - heightPx;
    const bottomY = seatY + px;

    if (topY < minY) minY = topY;
    if (bottomY > maxBottomY) maxBottomY = bottomY;

    // Cresting peaks get bright seafoam
    const foam = heights[i] >= Math.max(2, maxRows - 1) || (i > 0 && heights[i] > heights[i - 1]);
    cols.push({ x, topY, bottomY, foam });
  }

  const overhangTop = Math.ceil(Math.abs(minY)) + 2;
  const viewHeight = Math.ceil(maxBottomY + overhangTop + 2);

  return { cols, px, overhangTop, viewHeight };
}

/**
 * Mount a crisp pixel-art turquoise ocean wave & white seafoam cap on a target element.
 */
export function mountWaveCap(
  ctx: MountContext,
  el: Element,
  zIndex: number,
  instanceIndex: number
): Cleanup {
  const restorePos = ctx.ensurePositioned(el);
  const wrapper = ctx.doc.createElement("div");
  wrapper.className = ctx.reducedMotion ? "sns-sum-wave-cap sns-still" : "sns-sum-wave-cap";
  wrapper.setAttribute("aria-hidden", "true");
  wrapper.style.zIndex = String(zIndex);

  const svg = createSvgEl(ctx.doc, "svg", {
    class: "sns-sum-wave-cap-svg",
    focusable: "false",
    "aria-hidden": "true",
    "shape-rendering": "crispEdges",
  });
  const bodyLayer = createSvgEl(ctx.doc, "g");
  const foamLayer = createSvgEl(ctx.doc, "g");
  svg.appendChild(bodyLayer);
  svg.appendChild(foamLayer);
  wrapper.appendChild(svg);
  el.appendChild(wrapper);

  const render = (rect: DOMRectReadOnly) => {
    const htmlEl = el as HTMLElement;
    const width = rect.width || htmlEl.offsetWidth || 0;
    const height = rect.height || htmlEl.offsetHeight || 0;
    if (width < 20 || height < 14) return;

    const [tl, tr] = getTopRadii(ctx.win, el, width, height);
    const rng = ctx.createRng(`wave-cap:${instanceIndex}`);
    const { cols, px, overhangTop, viewHeight } = buildWaveCapColumns(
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

    while (bodyLayer.firstChild) bodyLayer.removeChild(bodyLayer.firstChild);
    while (foamLayer.firstChild) foamLayer.removeChild(foamLayer.firstChild);

    for (const c of cols) {
      const colH = c.bottomY - c.topY;
      // Deep ocean turquoise base overlapping border cleanly
      bodyLayer.appendChild(
        createSvgEl(ctx.doc, "rect", {
          x: c.x,
          y: c.topY,
          width: px,
          height: colH,
          fill: "#0ea5e9",
        })
      );
      // Darker ocean bottom edge for crisp depth
      bodyLayer.appendChild(
        createSvgEl(ctx.doc, "rect", {
          x: c.x,
          y: c.bottomY - px,
          width: px,
          height: px,
          fill: "#0284c7",
        })
      );
      // Mid turquoise band
      if (colH >= px * 3) {
        bodyLayer.appendChild(
          createSvgEl(ctx.doc, "rect", {
            x: c.x,
            y: c.topY + px,
            width: px,
            height: px,
            fill: c.foam ? "#2dd4bf" : "#38bdf8",
          })
        );
      }
      // Crisp white seafoam crest
      foamLayer.appendChild(
        createSvgEl(ctx.doc, "rect", {
          x: c.x,
          y: c.topY,
          width: px,
          height: px,
          fill: c.foam ? "#ffffff" : "#7dd3fc",
        })
      );
    }

    // Tiny sparkling water droplet drips falling softly off the wave edge
    if (!ctx.reducedMotion && width >= 110) {
      const dropCount = Math.min(3, Math.max(1, Math.floor(width / 200)));
      for (let d = 0; d < dropCount; d++) {
        const pick = cols[Math.floor((0.18 + rng() * 0.64) * cols.length)];
        if (!pick) continue;
        const drop = createSvgEl(ctx.doc, "rect", {
          class: "sns-sum-drop",
          x: pick.x,
          y: pick.bottomY,
          width: 2,
          height: 2,
          fill: d % 2 === 0 ? "#7dd3fc" : "#e0f2fe",
        });
        drop.style.setProperty("--sns-dur", `${(2.8 + rng() * 2.0).toFixed(2)}s`);
        drop.style.setProperty("--sns-delay", `${(-rng() * 3.8).toFixed(2)}s`);
        foamLayer.appendChild(drop);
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
