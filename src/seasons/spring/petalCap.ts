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

export interface PetalColumn {
  x: number;
  topY: number;
  bottomY: number;
}

const PETAL_SHADES = ["#fce7f3", "#fbcfe8", "#f9a8d4", "#f472b6"];

/**
 * Generate a soft layered pixel-art cherry blossom petal garland contour that
 * hugs the full top border and wraps cleanly around rounded corners.
 */
export function buildPetalCapColumns(
  width: number,
  height: number,
  radiusTL: number,
  radiusTR: number,
  rng: () => number
): {
  cols: PetalColumn[];
  px: number;
  overhangTop: number;
  viewHeight: number;
} {
  const px = 2;
  const w = Math.max(20, Math.round(width));
  const h = Math.max(16, Math.round(height));
  const isCircleLike = w <= h + 16;

  const maxCurveDrop = isCircleLike ? Math.min(h * 0.28, 10) : Math.min(Math.max(radiusTL, radiusTR) * 0.72, 10);
  const insetL = isCircleLike ? w * 0.12 : radiusTL > 2 ? Math.max(0, radiusTL * 0.16) : 0;
  const insetR = isCircleLike ? w * 0.12 : radiusTR > 2 ? Math.max(0, radiusTR * 0.16) : 0;
  const startX = Math.floor(insetL / px) * px;
  const endX = Math.ceil((w - insetR) / px) * px;
  const span = Math.max(px * 4, endX - startX);
  const count = Math.max(4, Math.floor(span / px));

  const maxRows = isCircleLike ? 4 : h <= 48 ? 4 : 5;
  const waveCycles = isCircleLike ? 0.5 : Math.max(1.5, Math.round(span / 80) + 0.5);
  const phase = isCircleLike ? 0 : rng() * Math.PI * 2;
  const secondaryPhase = rng() * Math.PI * 2;

  const rawHeights: number[] = [];
  for (let i = 0; i < count; i++) {
    const t = (i + 0.5) / count;
    const edgeEnv = Math.pow(Math.sin(t * Math.PI), 0.42);
    if (isCircleLike) {
      rawHeights.push(clamp(Math.round(edgeEnv * maxRows), 1, maxRows));
    } else {
      const primary = 0.5 + 0.5 * Math.sin(t * Math.PI * 2 * waveCycles + phase);
      const secondary = 0.5 + 0.5 * Math.sin(t * Math.PI * 2 * (waveCycles * 0.5) + secondaryPhase);
      const smooth = 0.34 + 0.46 * primary + 0.2 * secondary;
      const rows = Math.round(smooth * maxRows * (0.45 + 0.55 * edgeEnv));
      rawHeights.push(clamp(rows, 1, maxRows));
    }
  }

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

  const cols: PetalColumn[] = [];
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

    cols.push({ x, topY, bottomY });
  }

  const overhangTop = Math.ceil(Math.abs(minY)) + 4;
  const viewHeight = Math.ceil(maxBottomY + overhangTop + 4);

  return { cols, px, overhangTop, viewHeight };
}

/**
 * Mount a soft layered cherry blossom petal garland resting flush along the
 * top border of a target element, wrapping rounded corners with delicate
 * falling petal drips.
 */
export function mountPetalCap(
  ctx: MountContext,
  el: Element,
  zIndex: number,
  idx: number
): Cleanup {
  const restorePos = ctx.ensurePositioned(el);
  const wrapper = ctx.doc.createElement("div");
  wrapper.className = ctx.reducedMotion ? "sns-spr-petal-cap sns-still" : "sns-spr-petal-cap";
  wrapper.setAttribute("aria-hidden", "true");
  wrapper.style.zIndex = String(zIndex);

  const svg = createSvgEl(ctx.doc, "svg", {
    class: "sns-spr-petal-cap-svg",
    focusable: "false",
    "aria-hidden": "true",
    "shape-rendering": "crispEdges",
  });
  const baseLayer = createSvgEl(ctx.doc, "g");
  const accentLayer = createSvgEl(ctx.doc, "g");
  svg.appendChild(baseLayer);
  svg.appendChild(accentLayer);
  wrapper.appendChild(svg);
  el.appendChild(wrapper);

  const render = (rect: DOMRectReadOnly) => {
    const htmlEl = el as HTMLElement;
    const width = rect.width || htmlEl.offsetWidth || 0;
    const height = rect.height || htmlEl.offsetHeight || 0;
    if (width < 20 || height < 14) return;

    const [tl, tr] = getTopRadii(ctx.win, el, width, height);
    const rng = ctx.createRng(`spring-petal-cap:${idx}`);
    const { cols, px, overhangTop, viewHeight } = buildPetalCapColumns(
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
    while (accentLayer.firstChild) accentLayer.removeChild(accentLayer.firstChild);

    for (let i = 0; i < cols.length; i++) {
      const c = cols[i];
      const topColor = i % 3 === 0 ? "#ffffff" : "#fce7f3";
      const midColor = rng() > 0.35 ? "#fbcfe8" : "#f9a8d4";

      // Soft pink/white layered garland body
      baseLayer.appendChild(
        createSvgEl(ctx.doc, "rect", {
          x: c.x,
          y: c.topY,
          width: px,
          height: c.bottomY - c.topY,
          fill: midColor,
        })
      );
      // Bright blossom highlight row along top edge
      baseLayer.appendChild(
        createSvgEl(ctx.doc, "rect", {
          x: c.x,
          y: c.topY,
          width: px,
          height: px,
          fill: topColor,
        })
      );
      // Deeper sakura shade + leafy base lip along border
      accentLayer.appendChild(
        createSvgEl(ctx.doc, "rect", {
          x: c.x,
          y: c.bottomY - px,
          width: px,
          height: px,
          fill: i % 5 === 0 ? "#86efac" : "#f472b6",
        })
      );
    }

    // Small pixel sakura florets perched gently on top of the garland
    if (cols.length >= 12) {
      const floretCount = clamp(Math.floor(width / 110), 1, 5);
      for (let f = 0; f < floretCount; f++) {
        const pickIdx = clamp(
          Math.floor(((f + 0.5) / floretCount) * cols.length + (rng() - 0.5) * 4),
          2,
          cols.length - 3
        );
        const col = cols[pickIdx];
        if (!col) continue;
        const fx = col.x;
        const fy = col.topY - px;
        const pColor = PETAL_SHADES[Math.floor(rng() * PETAL_SHADES.length)];
        // tiny leaves flanking floret
        accentLayer.appendChild(
          createSvgEl(ctx.doc, "rect", { x: fx - 4, y: fy + 2, width: 2, height: 2, fill: "#22c55e" })
        );
        accentLayer.appendChild(
          createSvgEl(ctx.doc, "rect", { x: fx + 4, y: fy + 2, width: 2, height: 2, fill: "#4ade80" })
        );
        // 4 pixel petals + yellow center
        accentLayer.appendChild(
          createSvgEl(ctx.doc, "rect", { x: fx, y: fy - 2, width: 2, height: 2, fill: pColor })
        );
        accentLayer.appendChild(
          createSvgEl(ctx.doc, "rect", { x: fx - 2, y: fy, width: 2, height: 2, fill: pColor })
        );
        accentLayer.appendChild(
          createSvgEl(ctx.doc, "rect", { x: fx + 2, y: fy, width: 2, height: 2, fill: pColor })
        );
        accentLayer.appendChild(
          createSvgEl(ctx.doc, "rect", { x: fx, y: fy + 2, width: 2, height: 2, fill: "#f472b6" })
        );
        accentLayer.appendChild(
          createSvgEl(ctx.doc, "rect", { x: fx, y: fy, width: 2, height: 2, fill: "#fde047" })
        );
      }
    }

    // Delicate falling petal drips
    if (!ctx.reducedMotion && width >= 110) {
      const dropCount = Math.min(3, Math.max(1, Math.floor(width / 190)));
      for (let d = 0; d < dropCount; d++) {
        const pick = cols[Math.floor((0.18 + rng() * 0.64) * cols.length)];
        if (!pick) continue;
        const dropColor = rng() > 0.4 ? "#f9a8d4" : "#fce7f3";
        const drop = createSvgEl(ctx.doc, "rect", {
          class: "sns-spr-petal-drop",
          x: pick.x,
          y: pick.bottomY,
          width: 3,
          height: 2,
          fill: dropColor,
        });
        drop.style.setProperty("--sns-dur", `${(3.2 + rng() * 2.2).toFixed(2)}s`);
        drop.style.setProperty("--sns-delay", `${(-rng() * 4.2).toFixed(2)}s`);
        accentLayer.appendChild(drop);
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
