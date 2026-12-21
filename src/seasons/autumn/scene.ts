import type { Cleanup, MountContext } from "../../core/types";
import { clamp, createSvgEl } from "../../core/utils";

export type AutumnPropKind =
  | "mapleTree"
  | "oakTree"
  | "fence"
  | "pumpkin"
  | "hayBale"
  | "lantern"
  | "mushroom";

export interface AutumnSceneProp {
  kind: AutumnPropKind;
  x: number;
  scale: number;
  variant: number;
  far: boolean;
}

export interface AutumnSceneLayout {
  width: number;
  height: number;
  groundY: number;
  groundSteps: Array<{ x: number; w: number; h: number }>;
  scatteredLeaves: Array<{ x: number; y: number; color: string }>;
  props: AutumnSceneProp[];
}

const LEAF_GROUND_COLORS = [
  "#b91c1c",
  "#dc2626",
  "#ea580c",
  "#f97316",
  "#d97706",
  "#f59e0b",
  "#fbbf24",
];

const TREE_PALETTES = [
  { deep: "#7f1d1d", dark: "#991b1b", mid: "#dc2626", light: "#ef4444" }, // crimson maple
  { deep: "#7c2d12", dark: "#c2410c", mid: "#ea580c", light: "#fb923c" }, // burnt orange
  { deep: "#78350f", dark: "#b45309", mid: "#f59e0b", light: "#fbbf24" }, // golden amber
  { deep: "#7c2d12", dark: "#b91c1c", mid: "#f97316", light: "#fde68a" }, // fiery harvest mix
];

/**
 * Deterministic layout generator for the full-width pixel-art autumn forest scene.
 */
export function buildAutumnSceneLayout(width: number, rng: () => number): AutumnSceneLayout {
  const viewWidth = Math.max(320, Math.round(width));
  const groundH = 20;
  const height = 92;
  const groundY = height - groundH;

  // Rolling leaf-strewn earth contour
  const stepSize = 8;
  const count = Math.ceil(viewWidth / stepSize) + 1;
  const groundSteps: Array<{ x: number; w: number; h: number }> = [];
  let level = 2;
  for (let i = 0; i < count; i++) {
    const drift = rng();
    if (drift < 0.25) level = Math.max(0, level - 1);
    else if (drift > 0.72) level = Math.min(4, level + 1);
    groundSteps.push({ x: i * stepSize, w: stepSize, h: level * 2 });
  }

  // Scattered fallen pixel leaves on the ground
  const leafCount = clamp(Math.floor(viewWidth / 22), 14, 72);
  const scatteredLeaves: Array<{ x: number; y: number; color: string }> = [];
  for (let i = 0; i < leafCount; i++) {
    scatteredLeaves.push({
      x: Math.round(rng() * viewWidth),
      y: groundY + 2 + Math.floor(rng() * 6) * 2,
      color: LEAF_GROUND_COLORS[Math.floor(rng() * LEAF_GROUND_COLORS.length)],
    });
  }

  // Balanced scenic prop placement
  const targetCount = clamp(Math.floor(viewWidth / 74), 5, 22);
  const slotWidth = viewWidth / targetCount;
  const props: AutumnSceneProp[] = [];
  let lanternPlaced = false;
  let hayPlaced = false;

  for (let i = 0; i < targetCount; i++) {
    const cx = slotWidth * i + slotWidth * (0.24 + rng() * 0.52);
    const norm = Math.abs(cx / viewWidth - 0.5) * 2;
    const far = norm > 0.76;

    let kind: AutumnPropKind;
    if (!lanternPlaced && i === Math.floor(targetCount * 0.5)) {
      kind = "lantern";
      lanternPlaced = true;
    } else if (!hayPlaced && i === Math.floor(targetCount * 0.35)) {
      kind = "hayBale";
      hayPlaced = true;
    } else {
      const roll = rng();
      if (roll < 0.26) kind = "mapleTree";
      else if (roll < 0.42) kind = "oakTree";
      else if (roll < 0.56) kind = "fence";
      else if (roll < 0.74) kind = "pumpkin";
      else if (roll < 0.86) kind = "mushroom";
      else kind = "hayBale";
    }

    const scale =
      kind === "mapleTree" || kind === "oakTree"
        ? 0.92 + rng() * 0.24
        : kind === "lantern"
        ? 1.0
        : 0.9 + rng() * 0.2;

    props.push({
      kind,
      x: Math.round(cx),
      scale: Number(scale.toFixed(2)),
      variant: Math.floor(rng() * 4),
      far,
    });
  }

  return { width: viewWidth, height, groundY, groundSteps, scatteredLeaves, props };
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

function drawMapleTree(
  doc: Document,
  x: number,
  groundY: number,
  scale: number,
  variant: number,
  far: boolean
): SVGGElement {
  const g = createSvgEl(doc, "g", {
    class: far ? "sns-aut-scene-far" : "",
    transform: `translate(${x} ${groundY}) scale(${scale})`,
  });
  const p = TREE_PALETTES[variant % TREE_PALETTES.length];
  drawRects(doc, g, [
    [-14, -2, 28, 2, "rgba(69, 26, 3, 0.22)"],
    // Textured bark trunk with roots
    [-6, -4, 12, 4, "#451a03"],
    [-4, -18, 8, 16, "#78350f"],
    [-2, -18, 2, 14, "#92400e"],
    [2, -14, 2, 12, "#451a03"],
    // Full layered autumn canopy
    [-18, -28, 36, 10, p.deep],
    [-22, -36, 44, 10, p.dark],
    [-18, -44, 36, 10, p.mid],
    [-12, -52, 24, 8, p.mid],
    [-6, -56, 12, 4, p.light],
    // Sunlit highlights & dappled foliage
    [-18, -38, 8, 4, p.light],
    [8, -40, 8, 4, p.light],
    [-10, -48, 8, 4, p.light],
    [-14, -28, 6, 4, p.mid],
    [10, -30, 8, 4, p.mid],
    [0, -36, 6, 4, p.light],
  ]);
  return g;
}

function drawOakTree(
  doc: Document,
  x: number,
  groundY: number,
  scale: number,
  variant: number,
  far: boolean
): SVGGElement {
  const g = createSvgEl(doc, "g", {
    class: far ? "sns-aut-scene-far" : "",
    transform: `translate(${x} ${groundY}) scale(${scale})`,
  });
  const p = TREE_PALETTES[(variant + 2) % TREE_PALETTES.length];
  drawRects(doc, g, [
    [-12, -2, 24, 2, "rgba(69, 26, 3, 0.2)"],
    // Sturdy oak trunk
    [-5, -14, 10, 14, "#451a03"],
    [-3, -14, 4, 12, "#78350f"],
    // Wide rounded canopy
    [-20, -24, 40, 10, p.deep],
    [-22, -32, 44, 8, p.dark],
    [-18, -40, 36, 8, p.mid],
    [-10, -44, 20, 4, p.light],
    [-16, -32, 6, 4, p.light],
    [6, -34, 8, 4, p.light],
    [-4, -26, 6, 4, p.mid],
  ]);
  return g;
}

function drawFence(
  doc: Document,
  x: number,
  groundY: number,
  scale: number,
  far: boolean
): SVGGElement {
  const g = createSvgEl(doc, "g", {
    class: far ? "sns-aut-scene-far" : "",
    transform: `translate(${x} ${groundY}) scale(${scale})`,
  });
  drawRects(doc, g, [
    [-18, -2, 36, 2, "rgba(69, 26, 3, 0.16)"],
    // Posts
    [-16, -18, 4, 18, "#78350f"],
    [-16, -18, 2, 16, "#92400e"],
    [0, -18, 4, 18, "#78350f"],
    [0, -18, 2, 16, "#92400e"],
    [14, -18, 4, 18, "#78350f"],
    [14, -18, 2, 16, "#92400e"],
    // Rails
    [-18, -14, 38, 3, "#92400e"],
    [-18, -14, 38, 1, "#b45309"],
    [-18, -8, 38, 3, "#78350f"],
    // Tiny fallen leaf perched on fence rail
    [-10, -16, 4, 2, "#ea580c"],
    [8, -16, 4, 2, "#f59e0b"],
  ]);
  return g;
}

function drawPumpkin(
  doc: Document,
  x: number,
  groundY: number,
  scale: number,
  variant: number,
  far: boolean
): SVGGElement {
  const g = createSvgEl(doc, "g", {
    class: far ? "sns-aut-scene-far" : "",
    transform: `translate(${x} ${groundY}) scale(${scale})`,
  });
  const body = variant % 2 === 0 ? "#ea580c" : "#f97316";
  const rib = variant % 2 === 0 ? "#c2410c" : "#ea580c";
  drawRects(doc, g, [
    [-10, -2, 20, 2, "rgba(69, 26, 3, 0.2)"],
    // Plump segmented body
    [-8, -12, 16, 10, body],
    [-10, -10, 20, 6, body],
    [-4, -12, 2, 10, rib],
    [2, -12, 2, 10, rib],
    [-6, -10, 2, 4, "#fb923c"],
    [-2, -10, 2, 4, "#fbbf24"],
    // Vine stem
    [-2, -16, 4, 4, "#65a30d"],
    [2, -16, 2, 2, "#451a03"],
  ]);
  if (variant === 1) {
    // Companion mini gourd
    drawRects(doc, g, [
      [8, -6, 8, 6, "#f59e0b"],
      [10, -8, 2, 2, "#65a30d"],
      [12, -5, 2, 2, "#fde68a"],
    ]);
  }
  return g;
}

function drawHayBale(
  doc: Document,
  x: number,
  groundY: number,
  scale: number,
  far: boolean
): SVGGElement {
  const g = createSvgEl(doc, "g", {
    class: far ? "sns-aut-scene-far" : "",
    transform: `translate(${x} ${groundY}) scale(${scale})`,
  });
  drawRects(doc, g, [
    [-14, -2, 28, 2, "rgba(69, 26, 3, 0.2)"],
    [-12, -14, 24, 14, "#d97706"],
    [-12, -14, 24, 4, "#f59e0b"],
    [-10, -12, 8, 2, "#fde68a"],
    [2, -8, 8, 2, "#fbbf24"],
    [-8, -6, 6, 2, "#fbbf24"],
    // Twine bindings
    [-6, -14, 2, 14, "#78350f"],
    [4, -14, 2, 14, "#78350f"],
  ]);
  return g;
}

function drawLantern(
  doc: Document,
  x: number,
  groundY: number,
  scale: number,
  far: boolean
): SVGGElement {
  const g = createSvgEl(doc, "g", {
    class: far ? "sns-aut-scene-far" : "",
    transform: `translate(${x} ${groundY}) scale(${scale})`,
  });
  drawRects(doc, g, [
    [-6, -2, 12, 2, "rgba(69, 26, 3, 0.22)"],
    // Wooden post & hanging arm
    [-2, -38, 4, 38, "#451a03"],
    [0, -38, 2, 36, "#78350f"],
    [-2, -38, 14, 4, "#451a03"],
    [10, -34, 2, 4, "#78350f"],
  ]);
  // Soft warm glow halo
  const halo = createSvgEl(doc, "circle", {
    class: "sns-aut-lantern-glow",
    cx: "11",
    cy: "-25",
    r: "12",
    fill: "#f59e0b",
    opacity: "0.24",
  });
  g.appendChild(halo);
  // Lantern cage & glowing core
  drawRects(doc, g, [
    [7, -30, 8, 2, "#451a03"],
    [7, -28, 8, 8, "#f59e0b"],
    [9, -26, 4, 4, "#fde68a"],
    [7, -20, 8, 2, "#451a03"],
    [7, -28, 1, 8, "#451a03"],
    [14, -28, 1, 8, "#451a03"],
  ]);
  return g;
}

function drawMushroom(
  doc: Document,
  x: number,
  groundY: number,
  scale: number,
  far: boolean
): SVGGElement {
  const g = createSvgEl(doc, "g", {
    class: far ? "sns-aut-scene-far" : "",
    transform: `translate(${x} ${groundY}) scale(${scale})`,
  });
  drawRects(doc, g, [
    // Taller red-capped toadstool
    [-2, -6, 4, 6, "#fde68a"],
    [-6, -10, 12, 4, "#dc2626"],
    [-4, -12, 8, 2, "#b91c1c"],
    [-4, -10, 2, 2, "#fef3c7"],
    [2, -9, 2, 2, "#fef3c7"],
    // Smaller companion mushroom
    [7, -4, 2, 4, "#fde68a"],
    [5, -7, 6, 3, "#ea580c"],
    [7, -6, 1, 1, "#fef3c7"],
  ]);
  return g;
}

/**
 * Mount the full-width pixel-art autumn forest scene anchored to the bottom of a container.
 */
export function mountAutumnScene(
  ctx: MountContext,
  el: Element,
  zIndex: number,
  instanceIndex: number
): Cleanup {
  const restorePos = ctx.ensurePositioned(el);
  const wrapper = ctx.doc.createElement("div");
  wrapper.className = ctx.reducedMotion
    ? "sns-aut-scene sns-aut-scene-overlay sns-still"
    : "sns-aut-scene sns-aut-scene-overlay";
  wrapper.setAttribute("aria-hidden", "true");
  wrapper.style.zIndex = String(zIndex);

  const svg = createSvgEl(ctx.doc, "svg", {
    class: "sns-aut-scene-svg",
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

    const rng = ctx.createRng(`aut-scene:${instanceIndex}`);
    const layout = buildAutumnSceneLayout(width, rng);

    svg.setAttribute("viewBox", `0 0 ${layout.width} ${layout.height}`);
    svg.style.height = `${layout.height}px`;

    while (svg.firstChild) svg.removeChild(svg.firstChild);

    const propsLayer = createSvgEl(ctx.doc, "g");
    for (const prop of layout.props) {
      if (prop.kind === "mapleTree") {
        propsLayer.appendChild(
          drawMapleTree(ctx.doc, prop.x, layout.groundY + 2, prop.scale, prop.variant, prop.far)
        );
      } else if (prop.kind === "oakTree") {
        propsLayer.appendChild(
          drawOakTree(ctx.doc, prop.x, layout.groundY + 2, prop.scale, prop.variant, prop.far)
        );
      } else if (prop.kind === "fence") {
        propsLayer.appendChild(
          drawFence(ctx.doc, prop.x, layout.groundY + 2, prop.scale, prop.far)
        );
      } else if (prop.kind === "pumpkin") {
        propsLayer.appendChild(
          drawPumpkin(ctx.doc, prop.x, layout.groundY + 2, prop.scale, prop.variant, prop.far)
        );
      } else if (prop.kind === "hayBale") {
        propsLayer.appendChild(
          drawHayBale(ctx.doc, prop.x, layout.groundY + 2, prop.scale, prop.far)
        );
      } else if (prop.kind === "lantern") {
        propsLayer.appendChild(
          drawLantern(ctx.doc, prop.x, layout.groundY + 2, prop.scale, prop.far)
        );
      } else {
        propsLayer.appendChild(
          drawMushroom(ctx.doc, prop.x, layout.groundY + 2, prop.scale, prop.far)
        );
      }
    }
    svg.appendChild(propsLayer);

    // Rich earth & leaf-strewn ground
    const groundLayer = createSvgEl(ctx.doc, "g");
    groundLayer.appendChild(
      createSvgEl(ctx.doc, "rect", {
        x: 0,
        y: layout.groundY,
        width: layout.width,
        height: layout.height - layout.groundY,
        fill: "#78350f",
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
            fill: "#92400e",
          })
        );
        groundLayer.appendChild(
          createSvgEl(ctx.doc, "rect", {
            x: step.x,
            y: layout.groundY - step.h,
            width: step.w,
            height: 2,
            fill: "#b45309",
          })
        );
      }
    }
    // Fallen autumn leaves carpeting the earth
    for (const leaf of layout.scatteredLeaves) {
      groundLayer.appendChild(
        createSvgEl(ctx.doc, "rect", {
          x: leaf.x,
          y: leaf.y,
          width: 4,
          height: 2,
          fill: leaf.color,
        })
      );
    }
    // Deep rich soil base lip
    groundLayer.appendChild(
      createSvgEl(ctx.doc, "rect", {
        x: 0,
        y: layout.height - 4,
        width: layout.width,
        height: 4,
        fill: "#451a03",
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
