import type { Cleanup, MountContext } from "../../core/types";
import { clamp, createSvgEl, parsePx } from "../../core/utils";

const LEAF_BASE_COLORS = [
  "#b91c1c",
  "#dc2626",
  "#c2410c",
  "#ea580c",
  "#f97316",
  "#d97706",
  "#f59e0b",
];

const LEAF_HIGHLIGHT_COLORS = [
  "#ef4444",
  "#fb923c",
  "#fbbf24",
  "#fde68a",
];

const LEAF_SHADOW_COLORS = [
  "#78350f",
  "#991b1b",
  "#92400e",
  "#451a03",
];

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

export interface LeafColumn {
  x: number;
  topY: number;
  bottomY: number;
  color: string;
  shade: string;
}

/**
 * Generate a layered pixel-art pile of colorful autumn leaves resting flush
 * along the top border and wrapping rounded corners cleanly.
 */
export function buildLeafCapColumns(
  width: number,
  height: number,
  radiusTL: number,
  radiusTR: number,
  rng: () => number
): {
  cols: LeafColumn[];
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
  const waveCycles = isCircleLike ? 0.5 : Math.max(1.5, Math.round(span / 80) + 0.5);
  const phase = isCircleLike ? 0 : rng() * Math.PI * 2;
  const secondaryPhase = rng() * Math.PI * 2;

  const rawHeights: number[] = [];
  for (let i = 0; i < count; i++) {
    const t = (i + 0.5) / count;
    const edgeEnv = Math.pow(Math.sin(t * Math.PI), 0.4);
    if (isCircleLike) {
      rawHeights.push(clamp(Math.round(edgeEnv * maxRows), 1, maxRows));
    } else {
      const primary = 0.5 + 0.5 * Math.sin(t * Math.PI * 2 * waveCycles + phase);
      const secondary =
        0.5 + 0.5 * Math.sin(t * Math.PI * 2 * (waveCycles * 0.65) + secondaryPhase);
      const smooth = 0.32 + 0.46 * primary + 0.22 * secondary;
      rawHeights.push(clamp(Math.round(smooth * maxRows * (0.48 + 0.52 * edgeEnv)), 1, maxRows));
    }
  }

  // Slope-limiter for organic leaf piles without harsh single-pixel needles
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

  // Cluster leaf colors into natural overlapping patches of 2-4 columns
  const cols: LeafColumn[] = [];
  let minY = 0;
  let maxBottomY = px;
  let currentColor = LEAF_BASE_COLORS[Math.floor(rng() * LEAF_BASE_COLORS.length)];
  let currentShade = LEAF_SHADOW_COLORS[Math.floor(rng() * LEAF_SHADOW_COLORS.length)];
  let patchRemaining = 0;

  for (let i = 0; i < count; i++) {
    if (patchRemaining <= 0) {
      currentColor = LEAF_BASE_COLORS[Math.floor(rng() * LEAF_BASE_COLORS.length)];
      currentShade = LEAF_SHADOW_COLORS[Math.floor(rng() * LEAF_SHADOW_COLORS.length)];
      patchRemaining = 2 + Math.floor(rng() * 3);
    }
    patchRemaining--;

    const x = startX + i * px;
    const cx = x + px / 2;
    const curveY = topBorderY(clamp(cx, 0, w), w, radiusTL, radiusTR);
    const seatY = Math.round(Math.min(curveY, maxCurveDrop) / px) * px;
    const topY = seatY - heights[i] * px;
    const bottomY = seatY + px;

    if (topY < minY) minY = topY;
    if (bottomY > maxBottomY) maxBottomY = bottomY;

    cols.push({ x, topY, bottomY, color: currentColor, shade: currentShade });
  }

  const overhangTop = Math.ceil(Math.abs(minY)) + 4;
  const viewHeight = Math.ceil(maxBottomY + overhangTop + 2);

  return { cols, px, overhangTop, viewHeight };
}

/**
 * Mount a layered pixel-art pile of colorful autumn leaves along an element's top border.
 */
export function mountLeafCap(
  ctx: MountContext,
  el: Element,
  zIndex: number,
  instanceIndex: number
): Cleanup {
  const restorePos = ctx.ensurePositioned(el);
  const wrapper = ctx.doc.createElement("div");
  wrapper.className = ctx.reducedMotion ? "sns-aut-leaf-cap sns-still" : "sns-aut-leaf-cap";
  wrapper.setAttribute("aria-hidden", "true");
  wrapper.style.zIndex = String(zIndex);

  const svg = createSvgEl(ctx.doc, "svg", {
    class: "sns-aut-leaf-cap-svg",
    focusable: "false",
    "aria-hidden": "true",
    "shape-rendering": "crispEdges",
  });
  const baseLayer = createSvgEl(ctx.doc, "g");
  const detailLayer = createSvgEl(ctx.doc, "g");
  svg.appendChild(baseLayer);
  svg.appendChild(detailLayer);
  wrapper.appendChild(svg);
  el.appendChild(wrapper);

  const render = (rect: DOMRectReadOnly) => {
    const htmlEl = el as HTMLElement;
    const width = rect.width || htmlEl.offsetWidth || 0;
    const height = rect.height || htmlEl.offsetHeight || 0;
    if (width < 20 || height < 14) return;

    const [tl, tr] = getTopRadii(ctx.win, el, width, height);
    const rng = ctx.createRng(`aut-leaf-cap:${instanceIndex}`);
    const { cols, px, overhangTop, viewHeight } = buildLeafCapColumns(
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
    while (detailLayer.firstChild) detailLayer.removeChild(detailLayer.firstChild);

    for (let i = 0; i < cols.length; i++) {
      const c = cols[i];
      baseLayer.appendChild(
        createSvgEl(ctx.doc, "rect", {
          x: c.x,
          y: c.topY,
          width: px,
          height: c.bottomY - c.topY,
          fill: c.color,
        })
      );

      // Rich brown under-shadow kissing the element top edge
      detailLayer.appendChild(
        createSvgEl(ctx.doc, "rect", {
          x: c.x,
          y: c.bottomY - px,
          width: px,
          height: px,
          fill: c.shade,
        })
      );

      // Sunlit golden/amber leaf tips along the ridge
      if (i % 3 === 0 || rng() < 0.28) {
        const hi = LEAF_HIGHLIGHT_COLORS[Math.floor(rng() * LEAF_HIGHLIGHT_COLORS.length)];
        detailLayer.appendChild(
          createSvgEl(ctx.doc, "rect", {
            x: c.x,
            y: c.topY,
            width: px,
            height: px,
            fill: hi,
          })
        );
      }
    }

    // Small crisp maple/oak leaf silhouettes poking out of the pile
    const tuftCount = clamp(Math.floor(width / 68), 1, 6);
    for (let t = 0; t < tuftCount; t++) {
      const pickIdx = Math.floor(((t + 0.5) / tuftCount) * cols.length);
      const pick = cols[clamp(pickIdx, 1, cols.length - 2)];
      if (!pick) continue;
      const tuftColor = LEAF_HIGHLIGHT_COLORS[t % LEAF_HIGHLIGHT_COLORS.length];
      detailLayer.appendChild(
        createSvgEl(ctx.doc, "rect", {
          x: pick.x - px,
          y: pick.topY - px,
          width: px,
          height: px,
          fill: tuftColor,
        })
      );
      detailLayer.appendChild(
        createSvgEl(ctx.doc, "rect", {
          x: pick.x + px,
          y: pick.topY - px,
          width: px,
          height: px,
          fill: pick.color,
        })
      );
      if (t % 2 === 0) {
        // Tiny dark stem
        detailLayer.appendChild(
          createSvgEl(ctx.doc, "rect", {
            x: pick.x,
            y: pick.topY - px * 2,
            width: px,
            height: px,
            fill: "#78350f",
          })
        );
      }
    }

    // Occasional gently drifting leaf drips off the cap edge
    if (!ctx.reducedMotion && width >= 110) {
      const dropCount = Math.min(2, Math.max(1, Math.floor(width / 220)));
      for (let d = 0; d < dropCount; d++) {
        const pick = cols[Math.floor((0.2 + rng() * 0.6) * cols.length)];
        if (!pick) continue;
        const drip = createSvgEl(ctx.doc, "g", {
          class: "sns-aut-leaf-drip",
        });
        drip.style.setProperty("--sns-dur", `${(3.4 + rng() * 2.2).toFixed(2)}s`);
        drip.style.setProperty("--sns-delay", `${(-rng() * 4.5).toFixed(2)}s`);
        const dripColor = d % 2 === 0 ? "#f97316" : "#fbbf24";
        drip.appendChild(
          createSvgEl(ctx.doc, "rect", {
            x: pick.x,
            y: pick.bottomY,
            width: 4,
            height: 2,
            fill: dripColor,
          })
        );
        drip.appendChild(
          createSvgEl(ctx.doc, "rect", {
            x: pick.x + 2,
            y: pick.bottomY + 2,
            width: 2,
            height: 2,
            fill: "#c2410c",
          })
        );
        detailLayer.appendChild(drip);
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
