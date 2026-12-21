import type { Cleanup, MountContext } from "../../core/types";
import { clamp, createSvgEl } from "../../core/utils";

export type OrnamentKind = "bauble-red" | "bauble-gold" | "bauble-green" | "stocking";

export interface OrnamentItem {
  x: number;
  stringLen: number;
  kind: OrnamentKind;
  duration: number;
  delay: number;
}

export interface OrnamentsLayout {
  width: number;
  height: number;
  items: OrnamentItem[];
}

const ORNAMENT_CYCLE: OrnamentKind[] = [
  "bauble-red",
  "bauble-gold",
  "stocking",
  "bauble-green",
  "bauble-red",
  "bauble-gold",
];

/**
 * Generate a deterministic row of swaying pixel-art Christmas baubles and
 * tiny red stockings hanging beneath a target element.
 */
export function buildOrnamentsLayout(width: number, rng: () => number): OrnamentsLayout {
  const w = Math.max(48, Math.round(width));
  const padX = Math.min(18, Math.round(w * 0.06));
  const span = Math.max(24, w - padX * 2);
  const count = clamp(Math.round(span / 46), 3, 18);
  const step = span / count;

  const items: OrnamentItem[] = [];
  let maxH = 28;

  for (let i = 0; i < count; i++) {
    if (rng() < 0.12 && count > 4) continue;
    const x = Math.round(padX + step * (i + 0.5) + (rng() - 0.5) * step * 0.25);
    const stringLen = Math.round(6 + rng() * 14);
    const kind = ORNAMENT_CYCLE[(i + Math.floor(rng() * 2)) % ORNAMENT_CYCLE.length];
    const totalH = stringLen + (kind === "stocking" ? 18 : 16);
    if (totalH > maxH) maxH = totalH;

    items.push({
      x,
      stringLen,
      kind,
      duration: 3.0 + rng() * 1.8,
      delay: -(rng() * 4.0),
    });
  }

  return {
    width: w,
    height: maxH + 4,
    items,
  };
}

function drawRects(
  doc: Document,
  parent: SVGGElement,
  rects: Array<[number, number, number, number, string]>
) {
  for (const [x, y, w, h, fill] of rects) {
    parent.appendChild(createSvgEl(doc, "rect", { x, y, width: w, height: h, fill }));
  }
}

function drawBauble(
  doc: Document,
  parent: SVGGElement,
  y: number,
  body: string,
  shade: string,
  stripe: string
) {
  drawRects(doc, parent, [
    // Gold cap & ring
    [-2, y, 4, 2, "#facc15"],
    [-1, y - 1, 2, 1, "#ca8a04"],
    // Glossy pixel bauble sphere
    [-4, y + 2, 8, 8, shade],
    [-6, y + 4, 12, 4, shade],
    [-2, y + 2, 4, 8, body],
    [-4, y + 4, 8, 4, body],
    // Festive middle band
    [-6, y + 5, 12, 2, stripe],
    // Specular shine pixel
    [-4, y + 3, 2, 2, "#ffffff"],
  ]);
}

function drawStocking(doc: Document, parent: SVGGElement, y: number) {
  drawRects(doc, parent, [
    // Fluffy white cuff
    [-4, y, 8, 4, "#ffffff"],
    [-4, y + 3, 8, 1, "#f1f5f9"],
    // Red sock leg
    [-3, y + 4, 6, 8, "#dc2626"],
    [-1, y + 4, 2, 8, "#ef4444"],
    [2, y + 4, 1, 8, "#991b1b"],
    // Foot extending right
    [-3, y + 10, 10, 4, "#dc2626"],
    [5, y + 10, 2, 4, "#991b1b"],
    // White heel & toe accent
    [-3, y + 10, 2, 4, "#f1f5f9"],
    [4, y + 11, 2, 2, "#ffffff"],
    // Tiny gold stitch dot
    [-1, y + 6, 2, 2, "#fde047"],
  ]);
}

/**
 * Mount dangling glossy pixel-art Christmas baubles and tiny red stockings
 * swaying gently beneath a target element.
 */
export function mountChristmasOrnaments(
  ctx: MountContext,
  el: Element,
  zIndex: number,
  instanceIndex: number
): Cleanup {
  const restorePos = ctx.ensurePositioned(el);
  const wrapper = ctx.doc.createElement("div");
  wrapper.className = ctx.reducedMotion
    ? "sns-xmas-ornaments sns-still"
    : "sns-xmas-ornaments";
  wrapper.setAttribute("aria-hidden", "true");
  wrapper.style.zIndex = String(zIndex);

  const svg = createSvgEl(ctx.doc, "svg", {
    class: "sns-xmas-ornaments-svg",
    focusable: "false",
    "aria-hidden": "true",
    "shape-rendering": "crispEdges",
  });
  wrapper.appendChild(svg);
  el.appendChild(wrapper);

  const render = (rect: DOMRectReadOnly) => {
    const width = rect.width || (el as HTMLElement).offsetWidth || 0;
    if (width < 40) return;

    const rng = ctx.createRng(`xmas-ornaments:${instanceIndex}`);
    const layout = buildOrnamentsLayout(width, rng);

    svg.setAttribute("viewBox", `0 0 ${layout.width} ${layout.height}`);
    svg.style.height = `${layout.height}px`;

    while (svg.firstChild) svg.removeChild(svg.firstChild);

    for (const item of layout.items) {
      const g = createSvgEl(ctx.doc, "g", {
        class: "sns-xmas-ornament-sway",
        transform: `translate(${item.x} 0)`,
      });
      g.style.setProperty("--sns-xmas-dur", `${item.duration.toFixed(2)}s`);
      g.style.setProperty("--sns-xmas-delay", `${item.delay.toFixed(2)}s`);

      // Gold hanging thread
      g.appendChild(
        createSvgEl(ctx.doc, "rect", {
          x: -0.5,
          y: 0,
          width: 1,
          height: item.stringLen,
          fill: "#ca8a04",
        })
      );

      if (item.kind === "bauble-red") {
        drawBauble(ctx.doc, g, item.stringLen, "#ef4444", "#991b1b", "#fde047");
      } else if (item.kind === "bauble-gold") {
        drawBauble(ctx.doc, g, item.stringLen, "#facc15", "#ca8a04", "#ffffff");
      } else if (item.kind === "bauble-green") {
        drawBauble(ctx.doc, g, item.stringLen, "#22c55e", "#14532d", "#fca5a5");
      } else {
        drawStocking(ctx.doc, g, item.stringLen);
      }

      svg.appendChild(g);
    }
  };

  const stopResize = ctx.observeResize(el, render);

  return () => {
    stopResize();
    wrapper.remove();
    restorePos();
  };
}
