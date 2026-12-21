import type { Cleanup, MountContext } from "../../core/types";
import { clamp, createSvgEl } from "../../core/utils";

export type SpringPropKind = "sakura" | "tulip" | "daisy" | "fence" | "butterfly" | "bush";

export interface SpringSceneProp {
  kind: SpringPropKind;
  x: number;
  scale: number;
  variant: number;
  far: boolean;
}

export interface SpringSceneLayout {
  width: number;
  height: number;
  groundY: number;
  hillSteps: Array<{ x: number; w: number; h: number }>;
  backHillSteps: Array<{ x: number; w: number; h: number }>;
  props: SpringSceneProp[];
}

const TULIP_COLORS = [
  { main: "#f472b6", light: "#fbcfe8", shade: "#ec4899" },
  { main: "#fde047", light: "#fef08a", shade: "#eab308" },
  { main: "#c4b5fd", light: "#ddd6fe", shade: "#8b5cf6" },
  { main: "#fb7185", light: "#fecdd3", shade: "#e11d48" },
];

/**
 * Deterministic generator for the full-width pixel-art spring meadow scene:
 * layered grassy hills, blooming cherry blossom trees, tulips, daisies,
 * white picket fence accents, bushes, and fluttering butterflies.
 */
export function buildSpringSceneLayout(
  width: number,
  rng: () => number
): SpringSceneLayout {
  const viewWidth = Math.max(320, Math.round(width));
  const groundH = 20;
  const height = 92;
  const groundY = height - groundH;

  const stepSize = 8;
  const count = Math.ceil(viewWidth / stepSize) + 1;

  // Front rolling grassy meadow lip
  const hillSteps: Array<{ x: number; w: number; h: number }> = [];
  let level = 2;
  for (let i = 0; i < count; i++) {
    const drift = rng();
    if (drift < 0.25) level = Math.max(1, level - 1);
    else if (drift > 0.72) level = Math.min(5, level + 1);
    hillSteps.push({ x: i * stepSize, w: stepSize, h: level * 2 });
  }

  // Softer distant rolling hill silhouette
  const backHillSteps: Array<{ x: number; w: number; h: number }> = [];
  let backLevel = 6;
  for (let i = 0; i < count; i++) {
    const wave = Math.sin((i / count) * Math.PI * 3.5) * 3;
    const target = clamp(Math.round(6 + wave + (rng() - 0.5)), 4, 11);
    backLevel = target;
    backHillSteps.push({ x: i * stepSize, w: stepSize, h: backLevel * 2 });
  }

  const targetCount = clamp(Math.floor(viewWidth / 72), 6, 24);
  const slotWidth = viewWidth / targetCount;
  const props: SpringSceneProp[] = [];
  let fencePlaced = false;

  for (let i = 0; i < targetCount; i++) {
    const cx = slotWidth * i + slotWidth * (0.22 + rng() * 0.56);
    const norm = Math.abs(cx / viewWidth - 0.5) * 2;
    const far = norm > 0.76;

    let kind: SpringPropKind;
    if (!fencePlaced && i === Math.floor(targetCount * 0.48)) {
      kind = "fence";
      fencePlaced = true;
    } else {
      const roll = rng();
      if (roll < 0.26) kind = "sakura";
      else if (roll < 0.48) kind = "tulip";
      else if (roll < 0.66) kind = "daisy";
      else if (roll < 0.78) kind = "bush";
      else if (roll < 0.89) kind = "fence";
      else kind = "butterfly";
    }

    const scale =
      kind === "sakura"
        ? 0.92 + rng() * 0.26
        : kind === "fence"
        ? 0.95 + rng() * 0.1
        : 0.9 + rng() * 0.25;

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
    hillSteps,
    backHillSteps,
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
 * Blooming pixel-art cherry blossom tree with textured brown trunk and
 * layered pastel sakura canopy.
 */
function drawSakuraTree(
  doc: Document,
  x: number,
  groundY: number,
  scale: number,
  variant: number,
  far: boolean
): SVGGElement {
  const g = createSvgEl(doc, "g", {
    class: far ? "sns-spr-scene-far" : "",
    transform: `translate(${x} ${groundY}) scale(${scale})`,
  });

  const deep = variant % 2 === 0 ? "#ec4899" : "#f472b6";
  const mid = variant % 2 === 0 ? "#f472b6" : "#f9a8d4";
  const light = "#fbcfe8";
  const highlight = "#fce7f3";

  drawPixelRects(doc, g, [
    // Soft contact shadow
    [-14, -2, 28, 2, "rgba(22, 101, 52, 0.22)"],
    // Rooted wooden trunk
    [-6, -4, 12, 4, "#78350f"],
    [-4, -24, 8, 22, "#78350f"],
    [-2, -24, 2, 22, "#92400e"],
    [2, -20, 2, 18, "#451a03"],
    // Angled side branches
    [-10, -24, 6, 4, "#78350f"],
    [6, -22, 6, 4, "#78350f"],

    // Layered sakura blossom canopy
    [-18, -32, 36, 10, deep],
    [-22, -38, 44, 10, mid],
    [-20, -44, 40, 8, mid],
    [-16, -50, 32, 8, light],
    [-10, -54, 20, 4, highlight],
    // Organic cluster bumps
    [-24, -36, 4, 6, deep],
    [20, -36, 4, 6, deep],
    [-14, -52, 8, 4, highlight],
    [6, -48, 8, 4, highlight],
    [-2, -40, 6, 4, light],
    [-14, -38, 6, 4, light],
    [10, -36, 6, 4, light],
    // Fallen pink petals around trunk base
    [-12, -2, 2, 2, "#fbcfe8"],
    [-6, 0, 2, 2, "#f9a8d4"],
    [6, -2, 2, 2, "#fce7f3"],
    [10, 0, 2, 2, "#f472b6"],
  ]);

  return g;
}

/**
 * Pixel-art spring tulip pair with fresh green stems and leaves.
 */
function drawTulips(
  doc: Document,
  x: number,
  groundY: number,
  scale: number,
  variant: number,
  far: boolean
): SVGGElement {
  const g = createSvgEl(doc, "g", {
    class: far ? "sns-spr-scene-far" : "",
    transform: `translate(${x} ${groundY}) scale(${scale})`,
  });
  const p1 = TULIP_COLORS[variant % TULIP_COLORS.length];
  const p2 = TULIP_COLORS[(variant + 2) % TULIP_COLORS.length];

  drawPixelRects(doc, g, [
    // Left tulip
    [-7, -14, 2, 14, "#15803d"],
    [-11, -10, 4, 2, "#22c55e"],
    [-9, -8, 2, 2, "#4ade80"],
    [-10, -20, 8, 6, p1.main],
    [-10, -22, 2, 2, p1.light],
    [-7, -22, 2, 2, p1.light],
    [-4, -22, 2, 2, p1.shade],
    [-8, -14, 4, 2, p1.shade],

    // Right slightly taller tulip
    [4, -18, 2, 18, "#15803d"],
    [6, -12, 4, 2, "#22c55e"],
    [6, -10, 2, 2, "#4ade80"],
    [1, -24, 8, 6, p2.main],
    [1, -26, 2, 2, p2.light],
    [4, -26, 2, 2, p2.light],
    [7, -26, 2, 2, p2.shade],
    [3, -18, 4, 2, p2.shade],
  ]);

  return g;
}

/**
 * Cheerful pixel-art meadow daisy clump.
 */
function drawDaisies(
  doc: Document,
  x: number,
  groundY: number,
  scale: number,
  far: boolean
): SVGGElement {
  const g = createSvgEl(doc, "g", {
    class: far ? "sns-spr-scene-far" : "",
    transform: `translate(${x} ${groundY}) scale(${scale})`,
  });

  drawPixelRects(doc, g, [
    // Tall center daisy
    [-1, -16, 2, 16, "#16a34a"],
    [-5, -10, 4, 2, "#4ade80"],
    [-3, -20, 6, 6, "#ffffff"],
    [-1, -22, 2, 10, "#ffffff"],
    [-5, -18, 10, 2, "#ffffff"],
    [-1, -18, 2, 2, "#fde047"],
    // Shorter companion daisy
    [7, -10, 2, 10, "#15803d"],
    [5, -14, 6, 4, "#fefce8"],
    [7, -12, 2, 2, "#facc15"],
  ]);

  return g;
}

/**
 * Crisp white pixel-art picket fence accent.
 */
function drawFence(
  doc: Document,
  x: number,
  groundY: number,
  scale: number,
  far: boolean
): SVGGElement {
  const g = createSvgEl(doc, "g", {
    class: far ? "sns-spr-scene-far" : "",
    transform: `translate(${x} ${groundY}) scale(${scale})`,
  });

  drawPixelRects(doc, g, [
    // Horizontal rails
    [-20, -14, 40, 3, "#e2e8f0"],
    [-20, -7, 40, 3, "#cbd5e1"],
    // 4 pointed pickets
    [-18, -20, 5, 20, "#ffffff"],
    [-17, -22, 3, 2, "#ffffff"],
    [-7, -20, 5, 20, "#ffffff"],
    [-6, -22, 3, 2, "#ffffff"],
    [4, -20, 5, 20, "#ffffff"],
    [5, -22, 3, 2, "#ffffff"],
    [15, -20, 5, 20, "#ffffff"],
    [16, -22, 3, 2, "#ffffff"],
    // Soft right shadow strips on pickets
    [-14, -20, 1, 20, "#e2e8f0"],
    [-3, -20, 1, 20, "#e2e8f0"],
    [8, -20, 1, 20, "#e2e8f0"],
    [19, -20, 1, 20, "#e2e8f0"],
    // Tiny pink blossom peeking beside fence
    [-12, -4, 4, 4, "#f9a8d4"],
    [-11, -3, 2, 2, "#fde047"],
  ]);

  return g;
}

/**
 * Lush flowering meadow bush.
 */
function drawBush(
  doc: Document,
  x: number,
  groundY: number,
  scale: number,
  far: boolean
): SVGGElement {
  const g = createSvgEl(doc, "g", {
    class: far ? "sns-spr-scene-far" : "",
    transform: `translate(${x} ${groundY}) scale(${scale})`,
  });

  drawPixelRects(doc, g, [
    [-12, -2, 24, 2, "rgba(22, 101, 52, 0.2)"],
    [-12, -8, 24, 8, "#166534"],
    [-10, -12, 20, 6, "#15803d"],
    [-6, -14, 12, 4, "#22c55e"],
    [-4, -12, 6, 2, "#4ade80"],
    // Tiny blossoms dotted across bush
    [-7, -9, 3, 3, "#fbcfe8"],
    [-6, -8, 1, 1, "#fde047"],
    [3, -10, 3, 3, "#fef08a"],
    [6, -6, 3, 3, "#ddd6fe"],
  ]);

  return g;
}

/**
 * Fluttering pixel-art spring butterfly hovering above the meadow.
 */
function drawButterfly(
  doc: Document,
  x: number,
  groundY: number,
  scale: number,
  variant: number,
  far: boolean,
  rng: () => number
): SVGGElement {
  const wingColors = ["#f9a8d4", "#fde047", "#ddd6fe", "#86efac"];
  const wing = wingColors[variant % wingColors.length];
  const hoverY = groundY - (34 + Math.round(rng() * 14));

  const g = createSvgEl(doc, "g", {
    class: far ? "sns-spr-scene-far sns-spr-butterfly" : "sns-spr-butterfly",
    transform: `translate(${x} ${hoverY}) scale(${scale})`,
  });
  g.style.setProperty("--sns-dur", `${(2.8 + rng() * 1.6).toFixed(2)}s`);
  g.style.setProperty("--sns-delay", `${(-rng() * 3.5).toFixed(2)}s`);

  drawPixelRects(doc, g, [
    // Left wing
    [-6, -4, 4, 4, wing],
    [-4, 0, 2, 2, wing],
    [-5, -3, 2, 2, "#ffffff"],
    // Right wing
    [2, -4, 4, 4, wing],
    [2, 0, 2, 2, wing],
    [3, -3, 2, 2, "#ffffff"],
    // Body
    [0, -2, 2, 4, "#78350f"],
  ]);

  return g;
}

/**
 * Mount the full-width pixel-art spring meadow scene anchored to the bottom
 * of a container (e.g., site footer).
 */
export function mountSpringScene(
  ctx: MountContext,
  el: Element,
  zIndex: number,
  idx: number
): Cleanup {
  const restorePos = ctx.ensurePositioned(el);
  const wrapper = ctx.doc.createElement("div");
  wrapper.className = ctx.reducedMotion
    ? "sns-spr-scene sns-spr-scene-overlay sns-still"
    : "sns-spr-scene sns-spr-scene-overlay";
  wrapper.setAttribute("aria-hidden", "true");
  wrapper.style.zIndex = String(zIndex);

  const svg = createSvgEl(ctx.doc, "svg", {
    class: "sns-spr-scene-svg",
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

    const rng = ctx.createRng(`spring-scene:${idx}`);
    const layout = buildSpringSceneLayout(width, rng);

    svg.setAttribute("viewBox", `0 0 ${layout.width} ${layout.height}`);
    svg.style.height = `${layout.height}px`;

    while (svg.firstChild) svg.removeChild(svg.firstChild);

    // Distant soft meadow hill layer
    const backHillLayer = createSvgEl(ctx.doc, "g", { class: "sns-spr-scene-far" });
    for (const step of layout.backHillSteps) {
      backHillLayer.appendChild(
        createSvgEl(ctx.doc, "rect", {
          x: step.x,
          y: layout.groundY - step.h,
          width: step.w,
          height: step.h + 8,
          fill: "#86efac",
          opacity: "0.45",
        })
      );
    }
    svg.appendChild(backHillLayer);

    // Meadow props anchored slightly behind the front grassy lip
    const propsLayer = createSvgEl(ctx.doc, "g");
    for (const prop of layout.props) {
      if (prop.kind === "sakura") {
        propsLayer.appendChild(
          drawSakuraTree(ctx.doc, prop.x, layout.groundY + 2, prop.scale, prop.variant, prop.far)
        );
      } else if (prop.kind === "tulip") {
        propsLayer.appendChild(
          drawTulips(ctx.doc, prop.x, layout.groundY + 2, prop.scale, prop.variant, prop.far)
        );
      } else if (prop.kind === "daisy") {
        propsLayer.appendChild(
          drawDaisies(ctx.doc, prop.x, layout.groundY + 2, prop.scale, prop.far)
        );
      } else if (prop.kind === "fence") {
        propsLayer.appendChild(
          drawFence(ctx.doc, prop.x, layout.groundY + 2, prop.scale, prop.far)
        );
      } else if (prop.kind === "butterfly") {
        propsLayer.appendChild(
          drawButterfly(ctx.doc, prop.x, layout.groundY + 2, prop.scale, prop.variant, prop.far, rng)
        );
      } else {
        propsLayer.appendChild(
          drawBush(ctx.doc, prop.x, layout.groundY + 2, prop.scale, prop.far)
        );
      }
    }
    svg.appendChild(propsLayer);

    // Layered pixel-stepped fresh green grassy ground
    const groundLayer = createSvgEl(ctx.doc, "g");
    groundLayer.appendChild(
      createSvgEl(ctx.doc, "rect", {
        x: 0,
        y: layout.groundY,
        width: layout.width,
        height: layout.height - layout.groundY,
        fill: "#22c55e",
      })
    );
    for (const step of layout.hillSteps) {
      if (step.h > 0) {
        groundLayer.appendChild(
          createSvgEl(ctx.doc, "rect", {
            x: step.x,
            y: layout.groundY - step.h,
            width: step.w,
            height: step.h + 2,
            fill: "#4ade80",
          })
        );
        groundLayer.appendChild(
          createSvgEl(ctx.doc, "rect", {
            x: step.x,
            y: layout.groundY - step.h,
            width: step.w,
            height: 2,
            fill: "#86efac",
          })
        );
      }
    }
    groundLayer.appendChild(
      createSvgEl(ctx.doc, "rect", {
        x: 0,
        y: layout.height - 6,
        width: layout.width,
        height: 6,
        fill: "#15803d",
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
