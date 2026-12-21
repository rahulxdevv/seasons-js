import type { Cleanup, MountContext } from "../../core/types";
import { clamp, createSvgEl } from "../../core/utils";

export type ChristmasPropKind =
  | "tree"
  | "gifts"
  | "candy-cane"
  | "snowman"
  | "reindeer";

export interface ChristmasSceneProp {
  kind: ChristmasPropKind;
  x: number;
  scale: number;
  variant: number;
  far: boolean;
}

export interface ChristmasSceneLayout {
  width: number;
  height: number;
  groundY: number;
  groundSteps: Array<{ x: number; w: number; h: number }>;
  props: ChristmasSceneProp[];
}

const GIFT_PALETTES = [
  { box: "#dc2626", ribbon: "#fde047", shade: "#991b1b" },
  { box: "#16a34a", ribbon: "#fef08a", shade: "#14532d" },
  { box: "#facc15", ribbon: "#dc2626", shade: "#ca8a04" },
];

/**
 * Deterministic generator for the full-width pixel-art Christmas footer scene:
 * rolling snowy hills, richly decorated Christmas trees with twinkling gold
 * stars, stacked gift boxes, candy canes, a cozy snowman, and tiny reindeer.
 */
export function buildChristmasSceneLayout(
  width: number,
  rng: () => number
): ChristmasSceneLayout {
  const viewWidth = Math.max(320, Math.round(width));
  const groundH = 22;
  const height = 96;
  const groundY = height - groundH;

  // Rolling pixel-stepped snowy hills
  const stepSize = 8;
  const count = Math.ceil(viewWidth / stepSize) + 1;
  const groundSteps: Array<{ x: number; w: number; h: number }> = [];
  let level = 2;
  for (let i = 0; i < count; i++) {
    const wave = Math.sin((i / count) * Math.PI * 3.5);
    const drift = rng();
    if (drift < 0.25) level = Math.max(0, level - 1);
    else if (drift > 0.72) level = Math.min(6, level + 1);
    const hill = Math.round(Math.max(0, wave) * 2);
    groundSteps.push({
      x: i * stepSize,
      w: stepSize,
      h: Math.min(14, (level + hill) * 2),
    });
  }

  const targetCount = clamp(Math.floor(viewWidth / 80), 5, 20);
  const slotWidth = viewWidth / targetCount;
  const props: ChristmasSceneProp[] = [];
  let snowmanPlaced = false;
  let reindeerPlaced = false;

  for (let i = 0; i < targetCount; i++) {
    const cx = slotWidth * i + slotWidth * (0.24 + rng() * 0.52);
    const norm = Math.abs(cx / viewWidth - 0.5) * 2;
    const far = norm > 0.76;

    let kind: ChristmasPropKind;
    if (!snowmanPlaced && i === Math.floor(targetCount * 0.45)) {
      kind = "snowman";
      snowmanPlaced = true;
    } else if (!reindeerPlaced && i === Math.floor(targetCount * 0.72)) {
      kind = "reindeer";
      reindeerPlaced = true;
    } else {
      const roll = rng();
      if (roll < 0.36) kind = "tree";
      else if (roll < 0.62) kind = "gifts";
      else if (roll < 0.84) kind = "candy-cane";
      else kind = "reindeer";
    }

    const scale =
      kind === "tree"
        ? 0.92 + rng() * 0.26
        : kind === "snowman" || kind === "reindeer"
        ? 0.94 + rng() * 0.14
        : 0.9 + rng() * 0.22;

    props.push({
      kind,
      x: Math.round(cx),
      scale: Number(scale.toFixed(2)),
      variant: Math.floor(rng() * 3),
      far,
    });
  }

  return {
    width: viewWidth,
    height,
    groundY,
    groundSteps,
    props,
  };
}

function drawPixelRects(
  doc: Document,
  parent: SVGGElement,
  rects: Array<[number, number, number, number, string]>
) {
  for (const [x, y, w, h, fill] of rects) {
    parent.appendChild(createSvgEl(doc, "rect", { x, y, width: w, height: h, fill }));
  }
}

function drawChristmasTree(
  doc: Document,
  x: number,
  groundY: number,
  scale: number,
  variant: number,
  far: boolean
): SVGGElement {
  const g = createSvgEl(doc, "g", {
    class: far ? "sns-xmas-scene-far" : "",
    transform: `translate(${x} ${groundY}) scale(${scale})`,
  });

  drawPixelRects(doc, g, [
    // Soft ground contact shadow
    [-16, -2, 32, 2, "rgba(15, 23, 42, 0.14)"],
    // Bark trunk
    [-4, -10, 8, 10, "#5c3a21"],
    [-2, -10, 2, 10, "#7c4f2c"],
    [2, -8, 2, 8, "#3e2614"],

    // Bottom tier
    [-18, -14, 36, 4, "#14532d"],
    [-16, -18, 32, 4, "#15803d"],
    [-14, -22, 28, 4, "#16a34a"],
    [-12, -22, 6, 2, "#22c55e"],
    // Snow dusting on bottom boughs
    [-16, -18, 8, 2, "#ffffff"],
    [8, -18, 8, 2, "#ffffff"],

    // Second tier
    [-14, -26, 28, 4, "#14532d"],
    [-12, -30, 24, 4, "#15803d"],
    [-10, -34, 20, 4, "#16a34a"],
    [-12, -30, 6, 2, "#ffffff"],
    [6, -30, 6, 2, "#ffffff"],

    // Third tier
    [-10, -38, 20, 4, "#14532d"],
    [-8, -42, 16, 4, "#15803d"],
    [-6, -46, 12, 4, "#16a34a"],
    [-8, -42, 5, 2, "#ffffff"],
    [3, -42, 5, 2, "#ffffff"],

    // Crown spire
    [-6, -50, 12, 4, "#15803d"],
    [-4, -54, 8, 4, "#16a34a"],
    [-2, -58, 4, 4, "#22c55e"],

    // Gold tinsel garlands
    [-10, -16, 6, 1, "#fde047"],
    [-2, -14, 6, 1, "#facc15"],
    [4, -16, 6, 1, "#fde047"],
    [-6, -28, 6, 1, "#fde047"],
    [2, -26, 6, 1, "#facc15"],
    [-4, -40, 8, 1, "#fde047"],

    // Colorful pixel ornaments
    [-10, -19, 3, 3, "#ef4444"],
    [0, -18, 3, 3, "#facc15"],
    [10, -20, 3, 3, "#fca5a5"],
    [-6, -31, 3, 3, "#facc15"],
    [4, -31, 3, 3, "#dc2626"],
    [-2, -43, 3, 3, "#ef4444"],
    [3, -49, 2, 2, "#fef08a"],
  ]);

  // Subtle mini gift nestled beside base on variant 0
  if (variant === 0) {
    drawPixelRects(doc, g, [
      [10, -8, 8, 8, "#dc2626"],
      [13, -8, 2, 8, "#fde047"],
      [10, -5, 8, 2, "#fde047"],
    ]);
  }

  // Twinkling gold star topper
  const star = createSvgEl(doc, "g", { class: "sns-xmas-star-twinkle" });
  drawPixelRects(doc, star, [
    [-2, -64, 4, 4, "#facc15"],
    [-5, -62, 10, 2, "#fde047"],
    [-1, -67, 2, 10, "#fef08a"],
  ]);
  g.appendChild(star);

  return g;
}

function drawGiftStack(
  doc: Document,
  x: number,
  groundY: number,
  scale: number,
  variant: number,
  far: boolean
): SVGGElement {
  const g = createSvgEl(doc, "g", {
    class: far ? "sns-xmas-scene-far" : "",
    transform: `translate(${x} ${groundY}) scale(${scale})`,
  });

  const base = GIFT_PALETTES[variant % GIFT_PALETTES.length];
  const top = GIFT_PALETTES[(variant + 1) % GIFT_PALETTES.length];

  drawPixelRects(doc, g, [
    [-11, -2, 22, 2, "rgba(15, 23, 42, 0.14)"],
    // Bottom large gift box
    [-9, -12, 18, 12, base.box],
    [-10, -14, 20, 4, base.box],
    [6, -10, 3, 10, base.shade],
    [-1.5, -14, 3, 14, base.ribbon],
    [-9, -7, 18, 2.5, base.ribbon],
    // Top stacked smaller gift box
    [-6, -22, 12, 8, top.box],
    [-7, -24, 14, 3, top.box],
    [4, -21, 2, 7, top.shade],
    [-1, -24, 2, 10, top.ribbon],
    [-6, -19, 12, 2, top.ribbon],
    // Bow on top
    [-4, -27, 3, 3, top.ribbon],
    [1, -27, 3, 3, top.ribbon],
    [-1, -26, 2, 2, "#ffffff"],
  ]);

  return g;
}

function drawCandyCane(
  doc: Document,
  x: number,
  groundY: number,
  scale: number,
  far: boolean
): SVGGElement {
  const g = createSvgEl(doc, "g", {
    class: far ? "sns-xmas-scene-far" : "",
    transform: `translate(${x} ${groundY}) scale(${scale})`,
  });

  drawPixelRects(doc, g, [
    [-6, -2, 12, 2, "rgba(15, 23, 42, 0.12)"],
    // Vertical striped cane pole
    [-2, -22, 4, 4, "#dc2626"],
    [-2, -18, 4, 4, "#ffffff"],
    [-2, -14, 4, 4, "#ef4444"],
    [-2, -10, 4, 4, "#f1f5f9"],
    [-2, -6, 4, 4, "#dc2626"],
    [-2, -2, 4, 2, "#ffffff"],
    // Curved hook at top
    [0, -26, 8, 4, "#ef4444"],
    [2, -26, 4, 4, "#ffffff"],
    [6, -22, 4, 4, "#dc2626"],
    [6, -18, 4, 2, "#ffffff"],
    // Cute tiny red bow tied on the cane
    [-5, -15, 3, 3, "#dc2626"],
    [2, -15, 3, 3, "#dc2626"],
    [-1, -14, 2, 2, "#fde047"],
  ]);

  return g;
}

function drawSnowman(
  doc: Document,
  x: number,
  groundY: number,
  scale: number,
  far: boolean
): SVGGElement {
  const g = createSvgEl(doc, "g", {
    class: far ? "sns-xmas-scene-far" : "",
    transform: `translate(${x} ${groundY}) scale(${scale})`,
  });

  drawPixelRects(doc, g, [
    [-10, -2, 20, 2, "rgba(15, 23, 42, 0.14)"],
    // Bottom snowball
    [-9, -12, 18, 10, "#f1f5f9"],
    [-7, -14, 14, 2, "#ffffff"],
    [-7, -2, 14, 2, "#cbd5e1"],
    // Buttons
    [-1, -10, 2, 2, "#0f172a"],
    [-1, -6, 2, 2, "#0f172a"],
    // Stick arms
    [-15, -20, 7, 2, "#78350f"],
    [-17, -22, 2, 2, "#78350f"],
    [8, -20, 7, 2, "#78350f"],
    [15, -22, 2, 2, "#78350f"],
    // Middle snowball
    [-7, -24, 14, 10, "#ffffff"],
    [-5, -26, 10, 2, "#f1f5f9"],
    // Cozy red scarf
    [-6, -26, 12, 3, "#dc2626"],
    [2, -23, 3, 7, "#991b1b"],
    [2, -17, 3, 1, "#fde047"],
    // Head
    [-5, -36, 10, 10, "#ffffff"],
    [-3, -32, 2, 2, "#0f172a"],
    [2, -32, 2, 2, "#0f172a"],
    // Carrot nose
    [0, -29, 5, 2, "#f97316"],
    // Festive top hat with red & gold band
    [-7, -38, 14, 2, "#1e293b"],
    [-5, -46, 10, 8, "#0f172a"],
    [-5, -40, 10, 2, "#dc2626"],
    [-1, -40, 2, 2, "#facc15"],
  ]);

  return g;
}

function drawReindeer(
  doc: Document,
  x: number,
  groundY: number,
  scale: number,
  far: boolean
): SVGGElement {
  const g = createSvgEl(doc, "g", {
    class: far ? "sns-xmas-scene-far" : "",
    transform: `translate(${x} ${groundY}) scale(${scale})`,
  });

  drawPixelRects(doc, g, [
    [-10, -2, 22, 2, "rgba(15, 23, 42, 0.14)"],
    // Legs
    [-7, -10, 3, 10, "#78350f"],
    [-2, -9, 3, 9, "#92400e"],
    [4, -10, 3, 10, "#78350f"],
    [8, -9, 3, 9, "#92400e"],
    // Hooves
    [-7, -2, 3, 2, "#3e2614"],
    [-2, -2, 3, 2, "#3e2614"],
    [4, -2, 3, 2, "#3e2614"],
    [8, -2, 3, 2, "#3e2614"],
    // Warm brown body
    [-9, -18, 20, 9, "#92400e"],
    [-7, -20, 16, 2, "#b45309"],
    // Fluffy white tail
    [-12, -18, 3, 3, "#ffffff"],
    // Neck & head
    [6, -26, 6, 9, "#92400e"],
    [5, -31, 10, 7, "#b45309"],
    // Eye
    [9, -29, 2, 2, "#0f172a"],
    // Glowing Rudolph red nose!
    [14, -28, 3, 3, "#ef4444"],
    [14, -28, 1, 1, "#fca5a5"],
    // Festive red collar with tiny gold bell
    [6, -20, 7, 2, "#dc2626"],
    [11, -18, 2, 2, "#facc15"],
    // Pixel antlers
    [6, -35, 2, 4, "#5c3a21"],
    [4, -37, 2, 2, "#5c3a21"],
    [8, -37, 2, 2, "#5c3a21"],
    [10, -35, 2, 4, "#5c3a21"],
    [12, -37, 2, 2, "#5c3a21"],
  ]);

  return g;
}

/**
 * Mount the full-width pixel-art Christmas footer scene across a container.
 */
export function mountChristmasScene(
  ctx: MountContext,
  el: Element,
  zIndex: number,
  instanceIndex: number
): Cleanup {
  const restorePos = ctx.ensurePositioned(el);
  const wrapper = ctx.doc.createElement("div");
  wrapper.className = ctx.reducedMotion
    ? "sns-xmas-scene sns-xmas-scene-overlay sns-still"
    : "sns-xmas-scene sns-xmas-scene-overlay";
  wrapper.setAttribute("aria-hidden", "true");
  wrapper.style.zIndex = String(zIndex);

  const svg = createSvgEl(ctx.doc, "svg", {
    class: "sns-xmas-scene-svg",
    focusable: "false",
    "aria-hidden": "true",
    preserveAspectRatio: "xMidYMax slice",
  });
  wrapper.appendChild(svg);
  el.appendChild(wrapper);

  const render = (rect: DOMRectReadOnly) => {
    const htmlEl = el as HTMLElement;
    const width = rect.width || htmlEl.offsetWidth || 800;
    if (width < 80) return;

    const rng = ctx.createRng(`xmas-scene:${instanceIndex}`);
    const layout = buildChristmasSceneLayout(width, rng);

    svg.setAttribute("viewBox", `0 0 ${layout.width} ${layout.height}`);
    svg.style.height = `${layout.height}px`;

    while (svg.firstChild) svg.removeChild(svg.firstChild);

    const propsLayer = createSvgEl(ctx.doc, "g");
    for (const prop of layout.props) {
      if (prop.kind === "tree") {
        propsLayer.appendChild(
          drawChristmasTree(ctx.doc, prop.x, layout.groundY + 2, prop.scale, prop.variant, prop.far)
        );
      } else if (prop.kind === "gifts") {
        propsLayer.appendChild(
          drawGiftStack(ctx.doc, prop.x, layout.groundY + 2, prop.scale, prop.variant, prop.far)
        );
      } else if (prop.kind === "candy-cane") {
        propsLayer.appendChild(
          drawCandyCane(ctx.doc, prop.x, layout.groundY + 2, prop.scale, prop.far)
        );
      } else if (prop.kind === "snowman") {
        propsLayer.appendChild(
          drawSnowman(ctx.doc, prop.x, layout.groundY + 2, prop.scale, prop.far)
        );
      } else {
        propsLayer.appendChild(
          drawReindeer(ctx.doc, prop.x, layout.groundY + 2, prop.scale, prop.far)
        );
      }
    }
    svg.appendChild(propsLayer);

    // Layered pixel-stepped snowy hills
    const groundLayer = createSvgEl(ctx.doc, "g");
    groundLayer.appendChild(
      createSvgEl(ctx.doc, "rect", {
        x: 0,
        y: layout.groundY,
        width: layout.width,
        height: layout.height - layout.groundY,
        fill: "#f1f5f9",
      })
    );
    for (const step of layout.groundSteps) {
      if (step.h > 0) {
        groundLayer.appendChild(
          createSvgEl(ctx.doc, "rect", {
            x: step.x,
            y: layout.groundY - step.h,
            width: step.w,
            height: step.h + 2,
            fill: "#ffffff",
          })
        );
        groundLayer.appendChild(
          createSvgEl(ctx.doc, "rect", {
            x: step.x,
            y: layout.groundY - step.h + 2,
            width: step.w,
            height: 2,
            fill: "#e2e8f0",
          })
        );
      }
    }
    // Subtle warm festive gold shimmer along bottom snow lip
    groundLayer.appendChild(
      createSvgEl(ctx.doc, "rect", {
        x: 0,
        y: layout.height - 4,
        width: layout.width,
        height: 4,
        fill: "#cbd5e1",
      })
    );
    svg.appendChild(groundLayer);
  };

  const stopResize = ctx.observeResize(el, render);

  return () => {
    stopResize();
    wrapper.remove();
    restorePos();
  };
}
