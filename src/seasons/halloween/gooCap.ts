import type { Cleanup, MountContext } from "../../core/types";
import { clamp, createSvgEl, parsePx } from "../../core/utils";

/**
 * Compute effective top corner radii clamped to the element's half-dimensions
 * so pill-shaped elements and circles resolve accurately.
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

export interface GooColumn {
  x: number;
  topY: number;
  bottomY: number;
  dripRows: number;
}

/**
 * Generate a spooky pixel-art dripping slime/purple goo cap resting flush along
 * the full top border and wrapping rounded corners.
 */
export function buildGooCapColumns(
  width: number,
  height: number,
  radiusTL: number,
  radiusTR: number,
  rng: () => number
): {
  cols: GooColumn[];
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

  // Smooth upper crest hugging the top edge
  const maxTopRows = isCircleLike ? 3 : 3;
  const phase = rng() * Math.PI * 2;
  const topHeights: number[] = [];
  for (let i = 0; i < count; i++) {
    const t = (i + 0.5) / count;
    const edgeEnv = Math.pow(Math.sin(t * Math.PI), 0.45);
    const wave = 0.45 + 0.55 * Math.sin(t * Math.PI * 2 * 1.8 + phase);
    const rows = Math.round((0.4 + 0.6 * wave) * maxTopRows * (0.45 + 0.55 * edgeEnv));
    topHeights.push(clamp(rows, 1, maxTopRows));
  }
  for (let i = 1; i < count; i++) {
    if (topHeights[i] > topHeights[i - 1] + 1) topHeights[i] = topHeights[i - 1] + 1;
  }
  for (let i = count - 2; i >= 0; i--) {
    if (topHeights[i] > topHeights[i + 1] + 1) topHeights[i] = topHeights[i + 1] + 1;
  }

  // Deterministic oozing drip lobes extending down over the top border
  const dripRows: number[] = new Array(count).fill(1);
  const dripCount = isCircleLike ? 1 : clamp(Math.floor(count / 12), 2, 14);
  for (let d = 0; d < dripCount; d++) {
    const center = Math.floor(((d + 0.25 + rng() * 0.5) / dripCount) * count);
    const len = 3 + Math.floor(rng() * (isCircleLike ? 3 : 5));
    if (center >= 1 && center < count - 1) {
      dripRows[center] = Math.max(dripRows[center], len);
      if (center - 1 >= 0) dripRows[center - 1] = Math.max(dripRows[center - 1], Math.max(2, len - 2));
      if (center + 1 < count) dripRows[center + 1] = Math.max(dripRows[center + 1], Math.max(2, len - 2));
    }
  }

  if (count >= 4) {
    topHeights[0] = Math.min(topHeights[0], 1);
    topHeights[count - 1] = Math.min(topHeights[count - 1], 1);
    dripRows[0] = 1;
    dripRows[count - 1] = 1;
  }

  const cols: GooColumn[] = [];
  let minY = 0;
  let maxBottomY = px;

  for (let i = 0; i < count; i++) {
    const x = startX + i * px;
    const cx = x + px / 2;
    const curveY = topBorderY(clamp(cx, 0, w), w, radiusTL, radiusTR);
    const seatY = Math.round(Math.min(curveY, maxCurveDrop) / px) * px;
    const topY = seatY - topHeights[i] * px;
    const bottomY = seatY + dripRows[i] * px;

    if (topY < minY) minY = topY;
    if (bottomY > maxBottomY) maxBottomY = bottomY;

    cols.push({ x, topY, bottomY, dripRows: dripRows[i] });
  }

  const overhangTop = Math.ceil(Math.abs(minY)) + 2;
  const viewHeight = Math.ceil(maxBottomY + overhangTop + 2);

  return { cols, px, overhangTop, viewHeight };
}

/**
 * Mount a spooky dripping purple/slime-green goo cap along the top edge of an element.
 */
export function mountGooCap(
  ctx: MountContext,
  el: Element,
  zIndex: number,
  instanceIndex: number
): Cleanup {
  const restorePos = ctx.ensurePositioned(el);
  const wrapper = ctx.doc.createElement("div");
  wrapper.className = ctx.reducedMotion ? "sns-hal-goo-cap sns-still" : "sns-hal-goo-cap";
  wrapper.setAttribute("aria-hidden", "true");
  wrapper.style.zIndex = String(zIndex);

  const svg = createSvgEl(ctx.doc, "svg", {
    class: "sns-hal-goo-cap-svg",
    focusable: "false",
    "aria-hidden": "true",
    "shape-rendering": "crispEdges",
  });
  const baseLayer = createSvgEl(ctx.doc, "g");
  const shadeLayer = createSvgEl(ctx.doc, "g");
  const highlightLayer = createSvgEl(ctx.doc, "g");
  svg.appendChild(baseLayer);
  svg.appendChild(shadeLayer);
  svg.appendChild(highlightLayer);
  wrapper.appendChild(svg);
  el.appendChild(wrapper);

  const render = (rect: DOMRectReadOnly) => {
    const htmlEl = el as HTMLElement;
    const width = rect.width || htmlEl.offsetWidth || 0;
    const height = rect.height || htmlEl.offsetHeight || 0;
    if (width < 20 || height < 14) return;

    const [tl, tr] = getTopRadii(ctx.win, el, width, height);
    const rng = ctx.createRng(`hal-goo-cap:${instanceIndex}`);
    const useSlime = instanceIndex % 2 === 1;
    const { cols, px, overhangTop, viewHeight } = buildGooCapColumns(
      width,
      height,
      tl,
      tr,
      rng
    );

    const baseFill = useSlime ? "#84cc16" : "#7e22ce";
    const shadeFill = useSlime ? "#4d7c0f" : "#3b0764";
    const rimFill = useSlime ? "#a3e635" : "#a855f7";
    const dropFill = useSlime ? "#a3e635" : "#c084fc";

    svg.setAttribute("viewBox", `0 ${-overhangTop} ${width} ${viewHeight}`);
    svg.style.left = "0px";
    svg.style.top = `${-overhangTop}px`;
    svg.style.width = `${width}px`;
    svg.style.height = `${viewHeight}px`;

    while (baseLayer.firstChild) baseLayer.removeChild(baseLayer.firstChild);
    while (shadeLayer.firstChild) shadeLayer.removeChild(shadeLayer.firstChild);
    while (highlightLayer.firstChild) highlightLayer.removeChild(highlightLayer.firstChild);

    for (const c of cols) {
      baseLayer.appendChild(
        createSvgEl(ctx.doc, "rect", {
          x: c.x,
          y: c.topY,
          width: px,
          height: c.bottomY - c.topY,
          fill: baseFill,
        })
      );
      shadeLayer.appendChild(
        createSvgEl(ctx.doc, "rect", {
          x: c.x,
          y: c.bottomY - px,
          width: px,
          height: px,
          fill: shadeFill,
        })
      );
      highlightLayer.appendChild(
        createSvgEl(ctx.doc, "rect", {
          x: c.x,
          y: c.topY,
          width: px,
          height: px,
          fill: rimFill,
        })
      );
    }

    // Animated slow goo droplets detaching from the longest drips
    if (!ctx.reducedMotion && width >= 90) {
      const longCols = cols.filter((c) => c.dripRows >= 4);
      const dropCount = Math.min(3, Math.max(1, longCols.length > 0 ? Math.floor(width / 180) : 0));
      for (let d = 0; d < dropCount; d++) {
        const pick = longCols[Math.floor(rng() * longCols.length)];
        if (!pick) continue;
        const drop = createSvgEl(ctx.doc, "rect", {
          class: "sns-hal-goo-drip",
          x: pick.x,
          y: pick.bottomY,
          width: px,
          height: 3,
          fill: dropFill,
        });
        drop.style.setProperty("--sns-dur", `${(3.6 + rng() * 2.4).toFixed(2)}s`);
        drop.style.setProperty("--sns-delay", `${(-rng() * 4.5).toFixed(2)}s`);
        highlightLayer.appendChild(drop);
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
