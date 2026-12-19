import type { Cleanup, MountContext } from "../../core/types";
import { clamp, createSvgEl } from "../../core/utils";

export type PropKind = "tree" | "sapling" | "snowman" | "gift" | "bush" | "rock";

export interface SceneProp {
  kind: PropKind;
  x: number;
  scale: number;
  variant: number;
  far: boolean;
}

export interface SceneLayout {
  width: number;
  height: number;
  groundY: number;
  groundSteps: Array<{ x: number; w: number; h: number }>;
  props: SceneProp[];
}

const GIFT_PALETTES = [
  { box: "#dc2626", ribbon: "#fde047", shade: "#991b1b" },
  { box: "#2563eb", ribbon: "#f8fafc", shade: "#1e40af" },
  { box: "#16a34a", ribbon: "#fef08a", shade: "#166534" },
  { box: "#9333ea", ribbon: "#fde68a", shade: "#6b21a8" },
];

/**
 * Deterministic generator for the footer snow strip and richer pixel-art
 * winter nature props (layered pine trees, saplings, rocks, bushes, snowman, gifts).
 */
export function buildSceneLayout(width: number, rng: () => number): SceneLayout {
  const viewWidth = Math.max(320, Math.round(width));
  const groundH = 20;
  const height = 88;
  const groundY = height - groundH;

  // Gentle rolling uneven pixel-stepped snow drifts
  const stepSize = 8;
  const count = Math.ceil(viewWidth / stepSize) + 1;
  const groundSteps: Array<{ x: number; w: number; h: number }> = [];
  let level = 2;
  for (let i = 0; i < count; i++) {
    const drift = rng();
    if (drift < 0.25) level = Math.max(0, level - 1);
    else if (drift > 0.72) level = Math.min(5, level + 1);
    groundSteps.push({
      x: i * stepSize,
      w: stepSize,
      h: level * 2,
    });
  }

  // Natural rhythmic placement across the full width
  const targetCount = clamp(Math.floor(viewWidth / 76), 5, 22);
  const slotWidth = viewWidth / targetCount;
  const props: SceneProp[] = [];
  let snowmanPlaced = false;

  for (let i = 0; i < targetCount; i++) {
    const cx = slotWidth * i + slotWidth * (0.24 + rng() * 0.52);
    const norm = Math.abs(cx / viewWidth - 0.5) * 2;
    const far = norm > 0.76;

    let kind: PropKind;
    if (!snowmanPlaced && i === Math.floor(targetCount * 0.5)) {
      kind = "snowman";
      snowmanPlaced = true;
    } else {
      const roll = rng();
      if (roll < 0.30) kind = "tree";
      else if (roll < 0.46) kind = "sapling";
      else if (roll < 0.64) kind = "gift";
      else if (roll < 0.84) kind = "bush";
      else kind = "rock";
    }

    const scale =
      kind === "tree"
        ? 0.92 + rng() * 0.28
        : kind === "sapling"
        ? 0.88 + rng() * 0.22
        : kind === "snowman"
        ? 0.95 + rng() * 0.12
        : 0.9 + rng() * 0.24;

    props.push({
      kind,
      x: Math.round(cx),
      scale: Number(scale.toFixed(2)),
      variant: Math.floor(rng() * 4),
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

/**
 * Natural layered evergreen spruce/pine tree with bark detail, multi-shade
 * boughs, snow pillows, subtle baubles, and a twinkling star topper.
 */
function drawTree(
  doc: Document,
  x: number,
  groundY: number,
  scale: number,
  variant: number,
  far: boolean
): SVGGElement {
  const g = createSvgEl(doc, "g", {
    class: far ? "sns-scene-far" : "",
    transform: `translate(${x} ${groundY}) scale(${scale})`,
  });

  const deep = variant % 2 === 0 ? "#0f3d22" : "#0e4a28";
  const dark = variant % 2 === 0 ? "#14532d" : "#155e33";
  const mid = variant % 2 === 0 ? "#166534" : "#15803d";
  const light = variant % 2 === 0 ? "#22c55e" : "#34d399";
  const snow = "#ffffff";
  const snowShade = "#bfdbfe";

  drawPixelRects(doc, g, [
    // Soft ground contact shadow
    [-14, -2, 28, 2, "rgba(15, 23, 42, 0.14)"],
    // Textured bark trunk
    [-4, -10, 8, 10, "#5c3a21"],
    [-2, -10, 2, 10, "#7c4f2c"],
    [2, -8, 2, 8, "#3e2614"],

    // Bottom wide bough layer (natural stepped jagged tips)
    [-18, -14, 36, 4, deep],
    [-16, -18, 32, 4, dark],
    [-14, -22, 28, 4, mid],
    [-18, -16, 4, 2, dark],
    [14, -16, 4, 2, dark],
    [-12, -22, 6, 2, light],
    [8, -20, 6, 2, light],
    // Snow clinging unevenly to bottom boughs
    [-16, -18, 10, 2, snow],
    [6, -18, 10, 2, snow],
    [-14, -16, 6, 2, snowShade],
    [8, -16, 6, 2, snowShade],
    [-4, -22, 8, 2, snow],

    // Second bough tier
    [-14, -26, 28, 4, deep],
    [-12, -30, 24, 4, dark],
    [-10, -34, 20, 4, mid],
    [-14, -28, 4, 2, mid],
    [10, -28, 4, 2, mid],
    [-8, -32, 4, 2, light],
    [6, -32, 4, 2, light],
    // Snow pockets
    [-12, -30, 8, 2, snow],
    [4, -30, 8, 2, snow],
    [-10, -28, 6, 2, snowShade],
    [4, -28, 6, 2, snowShade],

    // Third bough tier
    [-10, -38, 20, 4, deep],
    [-8, -42, 16, 4, dark],
    [-6, -46, 12, 4, mid],
    [-4, -44, 4, 2, light],
    [-8, -42, 6, 2, snow],
    [2, -42, 6, 2, snow],
    [-6, -40, 4, 2, snowShade],
    [2, -40, 4, 2, snowShade],

    // Crown spire
    [-6, -50, 12, 4, dark],
    [-4, -54, 8, 4, mid],
    [-2, -56, 4, 2, snow],
    [-1, -58, 2, 2, mid],

    // Subtle festive baubles (only on alternate variants for natural forest balance)
    ...(variant !== 2
      ? ([
          [-8, -15, 2, 2, "#ef4444"],
          [6, -15, 2, 2, "#fde047"],
          [-4, -27, 2, 2, "#38bdf8"],
          [4, -27, 2, 2, "#ef4444"],
          [-2, -39, 2, 2, "#fde047"],
          [2, -47, 2, 2, "#fb7185"],
        ] as Array<[number, number, number, number, string]>)
      : []),
  ]);

  // Twinkling pixel star topper
  if (variant !== 2) {
    const star = createSvgEl(doc, "g", { class: "sns-star-twinkle" });
    drawPixelRects(doc, star, [
      [-2, -62, 4, 4, "#facc15"],
      [-4, -60, 8, 2, "#fde047"],
      [-1, -64, 2, 8, "#fef08a"],
    ]);
    g.appendChild(star);
  } else {
    // Pure snowy forest pine crown
    drawPixelRects(doc, g, [
      [-2, -58, 4, 2, snow],
      [-4, -54, 4, 2, snow],
    ]);
  }

  return g;
}

/**
 * Smaller snowy evergreen sapling for natural forest depth variation.
 */
function drawSapling(doc: Document, x: number, groundY: number, scale: number, far: boolean): SVGGElement {
  const g = createSvgEl(doc, "g", {
    class: far ? "sns-scene-far" : "",
    transform: `translate(${x} ${groundY}) scale(${scale})`,
  });
  drawPixelRects(doc, g, [
    [-8, -2, 16, 2, "rgba(15, 23, 42, 0.12)"],
    [-2, -6, 4, 6, "#5c3a21"],
    [-10, -10, 20, 4, "#0f3d22"],
    [-8, -14, 16, 4, "#14532d"],
    [-6, -18, 12, 4, "#166534"],
    [-4, -22, 8, 4, "#15803d"],
    [-2, -26, 4, 4, "#22c55e"],
    // Snow caps on sapling
    [-8, -14, 6, 2, "#ffffff"],
    [2, -14, 6, 2, "#ffffff"],
    [-6, -18, 5, 2, "#dbeafe"],
    [-2, -26, 4, 2, "#ffffff"],
  ]);
  return g;
}

function drawSnowman(doc: Document, x: number, groundY: number, scale: number, far: boolean): SVGGElement {
  const g = createSvgEl(doc, "g", {
    class: far ? "sns-scene-far" : "",
    transform: `translate(${x} ${groundY}) scale(${scale})`,
  });
  drawPixelRects(doc, g, [
    [-10, -2, 20, 2, "rgba(15, 23, 42, 0.14)"],
    // Bottom snowball
    [-9, -12, 18, 10, "#f1f5f9"],
    [-7, -14, 14, 2, "#e2e8f0"],
    [-7, -2, 14, 2, "#cbd5e1"],
    // Coal buttons
    [-1, -10, 2, 2, "#0f172a"],
    [-1, -6, 2, 2, "#0f172a"],
    // Stick arms
    [-14, -20, 6, 2, "#78350f"],
    [-16, -22, 2, 2, "#78350f"],
    [8, -20, 6, 2, "#78350f"],
    [14, -22, 2, 2, "#78350f"],
    // Middle snowball
    [-7, -24, 14, 10, "#f8fafc"],
    [-5, -26, 10, 2, "#e2e8f0"],
    // Red winter scarf
    [-6, -26, 12, 3, "#dc2626"],
    [2, -23, 3, 6, "#b91c1c"],
    // Head
    [-5, -36, 10, 10, "#ffffff"],
    [-3, -32, 2, 2, "#0f172a"],
    [2, -32, 2, 2, "#0f172a"],
    [0, -29, 5, 2, "#f97316"],
    // Top hat
    [-7, -38, 14, 2, "#1e293b"],
    [-5, -45, 10, 7, "#0f172a"],
    [-5, -40, 10, 2, "#dc2626"],
  ]);
  return g;
}

function drawGift(doc: Document, x: number, groundY: number, scale: number, variant: number, far: boolean): SVGGElement {
  const g = createSvgEl(doc, "g", {
    class: far ? "sns-scene-far" : "",
    transform: `translate(${x} ${groundY}) scale(${scale})`,
  });
  const palette = GIFT_PALETTES[variant % GIFT_PALETTES.length];
  drawPixelRects(doc, g, [
    [-8, -2, 16, 2, "rgba(15, 23, 42, 0.14)"],
    [-7, -12, 14, 12, palette.box],
    [-8, -14, 16, 4, palette.box],
    [4, -10, 3, 10, palette.shade],
    [-1.5, -14, 3, 14, palette.ribbon],
    [-7, -7, 14, 2.5, palette.ribbon],
    [-5, -17, 4, 3, palette.ribbon],
    [1, -17, 4, 3, palette.ribbon],
    [-1.5, -16, 3, 2, palette.ribbon],
  ]);
  return g;
}

function drawBush(doc: Document, x: number, groundY: number, scale: number, far: boolean): SVGGElement {
  const g = createSvgEl(doc, "g", {
    class: far ? "sns-scene-far" : "",
    transform: `translate(${x} ${groundY}) scale(${scale})`,
  });
  drawPixelRects(doc, g, [
    [-10, -2, 20, 2, "rgba(15, 23, 42, 0.12)"],
    [-11, -6, 22, 6, "#14532d"],
    [-9, -10, 18, 4, "#166534"],
    [-6, -12, 12, 2, "#15803d"],
    // Snow dusting
    [-9, -10, 8, 2, "#ffffff"],
    [0, -12, 6, 2, "#ffffff"],
    [-4, -8, 6, 2, "#dbeafe"],
    // Winter holly berries
    [-4, -4, 2, 2, "#ef4444"],
    [4, -5, 2, 2, "#ef4444"],
    [6, -3, 2, 2, "#dc2626"],
  ]);
  return g;
}

function drawRock(doc: Document, x: number, groundY: number, scale: number, far: boolean): SVGGElement {
  const g = createSvgEl(doc, "g", {
    class: far ? "sns-scene-far" : "",
    transform: `translate(${x} ${groundY}) scale(${scale})`,
  });
  drawPixelRects(doc, g, [
    [-8, -6, 16, 6, "#475569"],
    [-6, -8, 12, 2, "#64748b"],
    [-4, -10, 8, 2, "#94a3b8"],
    // Snow cap on rock
    [-6, -8, 8, 2, "#ffffff"],
    [-4, -10, 6, 2, "#ffffff"],
    [2, -6, 4, 2, "#cbd5e1"],
  ]);
  return g;
}

/**
 * Mount the winter pixel-art footer scene across the full width of a container.
 */
export function mountScene(
  ctx: MountContext,
  el: Element,
  zIndex: number,
  instanceIndex: number
): Cleanup {
  const restorePos = ctx.ensurePositioned(el);
  const wrapper = ctx.doc.createElement("div");
  wrapper.className = "sns-scene sns-scene-overlay";
  wrapper.setAttribute("aria-hidden", "true");
  wrapper.style.zIndex = String(zIndex);

  const svg = createSvgEl(ctx.doc, "svg", {
    class: "sns-scene-svg",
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

    const rng = ctx.createRng(`scene:${instanceIndex}`);
    const layout = buildSceneLayout(width, rng);

    svg.setAttribute("viewBox", `0 0 ${layout.width} ${layout.height}`);
    svg.style.height = `${layout.height}px`;

    while (svg.firstChild) svg.removeChild(svg.firstChild);

    // Draw natural props slightly behind the front snow lip
    const propsLayer = createSvgEl(ctx.doc, "g");
    for (const prop of layout.props) {
      if (prop.kind === "tree") {
        propsLayer.appendChild(drawTree(ctx.doc, prop.x, layout.groundY + 2, prop.scale, prop.variant, prop.far));
      } else if (prop.kind === "sapling") {
        propsLayer.appendChild(drawSapling(ctx.doc, prop.x, layout.groundY + 2, prop.scale, prop.far));
      } else if (prop.kind === "snowman") {
        propsLayer.appendChild(drawSnowman(ctx.doc, prop.x, layout.groundY + 2, prop.scale, prop.far));
      } else if (prop.kind === "gift") {
        propsLayer.appendChild(drawGift(ctx.doc, prop.x, layout.groundY + 2, prop.scale, prop.variant, prop.far));
      } else if (prop.kind === "rock") {
        propsLayer.appendChild(drawRock(ctx.doc, prop.x, layout.groundY + 2, prop.scale, prop.far));
      } else {
        propsLayer.appendChild(drawBush(ctx.doc, prop.x, layout.groundY + 2, prop.scale, prop.far));
      }
    }
    svg.appendChild(propsLayer);

    // Layered pixel-stepped snow ground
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
    groundLayer.appendChild(
      createSvgEl(ctx.doc, "rect", {
        x: 0,
        y: layout.height - 4,
        width: layout.width,
        height: 4,
        fill: "#bfdbfe",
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
