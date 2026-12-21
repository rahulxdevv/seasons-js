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

export interface CandyCapSegment {
  x: number;
  topY: number;
  stripeColor: string;
  snowRows: number;
}

export interface CandyCapLayout {
  segments: CandyCapSegment[];
  px: number;
  overhangTop: number;
  viewHeight: number;
}

/**
 * Build a crisp pixel-art peppermint candy-cane striped trim topped with a
 * soft dusting of white snow, wrapping rounded top corners cleanly.
 */
export function buildCandyCapSegments(
  width: number,
  height: number,
  radiusTL: number,
  radiusTR: number,
  rng: () => number
): CandyCapLayout {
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

  const maxSnow = isCircleLike ? 2 : 3;
  const waveCycles = isCircleLike ? 0.5 : Math.max(1.5, Math.round(span / 92) + 0.5);
  const phase = isCircleLike ? 0 : rng() * Math.PI * 2;

  const snowHeights: number[] = [];
  for (let i = 0; i < count; i++) {
    const t = (i + 0.5) / count;
    const edgeEnv = Math.pow(Math.sin(t * Math.PI), 0.5);
    const wave = 0.5 + 0.5 * Math.sin(t * Math.PI * 2 * waveCycles + phase);
    const rows = Math.round((0.35 + 0.65 * wave) * maxSnow * edgeEnv);
    snowHeights.push(clamp(rows, 0, maxSnow));
  }

  // Slope-limiter for smooth pixel snow dusting
  for (let i = 1; i < count; i++) {
    if (snowHeights[i] > snowHeights[i - 1] + 1) snowHeights[i] = snowHeights[i - 1] + 1;
  }
  for (let i = count - 2; i >= 0; i--) {
    if (snowHeights[i] > snowHeights[i + 1] + 1) snowHeights[i] = snowHeights[i + 1] + 1;
  }

  const stripePalette = ["#dc2626", "#dc2626", "#ef4444", "#ffffff", "#f1f5f9", "#ffffff"];
  const segments: CandyCapSegment[] = [];
  let minY = -4;
  let maxBottomY = 4;

  for (let i = 0; i < count; i++) {
    const x = startX + i * px;
    const cx = x + px / 2;
    const curveY = topBorderY(clamp(cx, 0, w), w, radiusTL, radiusTR);
    const seatY = Math.round(Math.min(curveY, maxCurveDrop) / px) * px;
    const snowRows = snowHeights[i];
    const topY = seatY - 2 - snowRows * px;
    const bottomY = seatY + px;

    if (topY < minY) minY = topY;
    if (bottomY > maxBottomY) maxBottomY = bottomY;

    segments.push({
      x,
      topY: seatY - 2,
      stripeColor: stripePalette[i % stripePalette.length],
      snowRows,
    });
  }

  const overhangTop = Math.ceil(Math.abs(minY)) + 2;
  const viewHeight = Math.ceil(maxBottomY + overhangTop + 2);

  return { segments, px, overhangTop, viewHeight };
}

/**
 * Mount a festive peppermint candy-cane trim dusted with soft white snow
 * across the top edge of a target element.
 */
export function mountCandyCap(
  ctx: MountContext,
  el: Element,
  zIndex: number,
  instanceIndex: number
): Cleanup {
  const restorePos = ctx.ensurePositioned(el);
  const wrapper = ctx.doc.createElement("div");
  wrapper.className = ctx.reducedMotion
    ? "sns-xmas-candy-cap sns-still"
    : "sns-xmas-candy-cap";
  wrapper.setAttribute("aria-hidden", "true");
  wrapper.style.zIndex = String(zIndex);

  const svg = createSvgEl(ctx.doc, "svg", {
    class: "sns-xmas-candy-cap-svg",
    focusable: "false",
    "aria-hidden": "true",
    "shape-rendering": "crispEdges",
  });
  const stripeLayer = createSvgEl(ctx.doc, "g");
  const snowLayer = createSvgEl(ctx.doc, "g");
  svg.appendChild(stripeLayer);
  svg.appendChild(snowLayer);
  wrapper.appendChild(svg);
  el.appendChild(wrapper);

  const render = (rect: DOMRectReadOnly) => {
    const htmlEl = el as HTMLElement;
    const width = rect.width || htmlEl.offsetWidth || 0;
    const height = rect.height || htmlEl.offsetHeight || 0;
    if (width < 20 || height < 14) return;

    const [tl, tr] = getTopRadii(ctx.win, el, width, height);
    const rng = ctx.createRng(`xmas-candy-cap:${instanceIndex}`);
    const { segments, px, overhangTop, viewHeight } = buildCandyCapSegments(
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

    while (stripeLayer.firstChild) stripeLayer.removeChild(stripeLayer.firstChild);
    while (snowLayer.firstChild) snowLayer.removeChild(snowLayer.firstChild);

    for (let i = 0; i < segments.length; i++) {
      const seg = segments[i];
      // Diagonal candy-cane stripes (2 rows offset by 1 column)
      stripeLayer.appendChild(
        createSvgEl(ctx.doc, "rect", {
          x: seg.x,
          y: seg.topY,
          width: px,
          height: px,
          fill: seg.stripeColor,
        })
      );
      const nextColor = segments[(i + 1) % segments.length]?.stripeColor ?? seg.stripeColor;
      stripeLayer.appendChild(
        createSvgEl(ctx.doc, "rect", {
          x: seg.x,
          y: seg.topY + px,
          width: px,
          height: px,
          fill: nextColor,
        })
      );
      // Soft pink/crimson bottom bevel so the trim pops on light & dark UIs
      stripeLayer.appendChild(
        createSvgEl(ctx.doc, "rect", {
          x: seg.x,
          y: seg.topY + px * 2,
          width: px,
          height: 1,
          fill: seg.stripeColor === "#ffffff" || seg.stripeColor === "#f1f5f9" ? "#fca5a5" : "#991b1b",
        })
      );

      // Soft white snow dusting resting on top of the candy cane trim
      if (seg.snowRows > 0) {
        snowLayer.appendChild(
          createSvgEl(ctx.doc, "rect", {
            x: seg.x,
            y: seg.topY - seg.snowRows * px,
            width: px,
            height: seg.snowRows * px,
            fill: "#ffffff",
          })
        );
        snowLayer.appendChild(
          createSvgEl(ctx.doc, "rect", {
            x: seg.x,
            y: seg.topY - px,
            width: px,
            height: px,
            fill: "#f1f5f9",
          })
        );
      }
    }

    // Subtle falling snow pixel droplets off the frosted candy edge
    if (!ctx.reducedMotion && width >= 110) {
      const dropCount = Math.min(2, Math.max(1, Math.floor(width / 220)));
      for (let d = 0; d < dropCount; d++) {
        const pick = segments[Math.floor((0.2 + rng() * 0.6) * segments.length)];
        if (!pick) continue;
        const drop = createSvgEl(ctx.doc, "rect", {
          class: "sns-xmas-snow-drop",
          x: pick.x,
          y: pick.topY + px * 2,
          width: 2,
          height: 2,
          fill: "#ffffff",
        });
        drop.style.setProperty("--sns-xmas-dur", `${(3.0 + rng() * 2.2).toFixed(2)}s`);
        drop.style.setProperty("--sns-xmas-delay", `${(-rng() * 4.0).toFixed(2)}s`);
        snowLayer.appendChild(drop);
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
