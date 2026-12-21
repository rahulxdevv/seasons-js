import type { Cleanup, MountContext } from "../../core/types";
import { clamp, createSvgEl } from "../../core/utils";

export type SummerPropKind = "palm" | "umbrella" | "surfboard" | "starfish" | "shell" | "duneGrass";

export interface SummerSceneProp {
  kind: SummerPropKind;
  x: number;
  scale: number;
  variant: number;
  far: boolean;
}

export interface SummerSceneLayout {
  width: number;
  height: number;
  groundY: number;
  sunX: number;
  duneSteps: Array<{ x: number; w: number; h: number }>;
  props: SummerSceneProp[];
}

const SURFBOARD_PALETTES = [
  { body: "#2dd4bf", stripe: "#fef08a", fin: "#0f766e" },
  { body: "#fb7185", stripe: "#ffffff", fin: "#be123c" },
  { body: "#facc15", stripe: "#0ea5e9", fin: "#a16207" },
];

/**
 * Deterministic generator for the pixel-art summer beach footer scene:
 * golden sand dunes, turquoise ocean surf stripe, peeking pixel sun,
 * swaying palm trees with coconuts, striped beach umbrella, surfboard,
 * starfish, seashells, and dune grass.
 */
export function buildSummerSceneLayout(width: number, rng: () => number): SummerSceneLayout {
  const viewWidth = Math.max(320, Math.round(width));
  const groundH = 22;
  const height = 96;
  const groundY = height - groundH;

  // Gentle rolling golden sand dunes
  const stepSize = 8;
  const count = Math.ceil(viewWidth / stepSize) + 1;
  const duneSteps: Array<{ x: number; w: number; h: number }> = [];
  let level = 2;
  for (let i = 0; i < count; i++) {
    const drift = rng();
    if (drift < 0.24) level = Math.max(0, level - 1);
    else if (drift > 0.72) level = Math.min(5, level + 1);
    duneSteps.push({
      x: i * stepSize,
      w: stepSize,
      h: level * 2,
    });
  }

  const sunX = Math.round(viewWidth * (0.28 + rng() * 0.44));

  // Rhythmic beach prop placement across the full width
  const targetCount = clamp(Math.floor(viewWidth / 82), 5, 20);
  const slotWidth = viewWidth / targetCount;
  const props: SummerSceneProp[] = [];
  let umbrellaPlaced = false;
  let surfboardPlaced = false;

  for (let i = 0; i < targetCount; i++) {
    const cx = slotWidth * i + slotWidth * (0.22 + rng() * 0.56);
    const norm = Math.abs(cx / viewWidth - 0.5) * 2;
    const far = norm > 0.78;

    let kind: SummerPropKind;
    if (!umbrellaPlaced && i === Math.floor(targetCount * 0.5)) {
      kind = "umbrella";
      umbrellaPlaced = true;
    } else if (!surfboardPlaced && i === Math.max(1, Math.floor(targetCount * 0.3))) {
      kind = "surfboard";
      surfboardPlaced = true;
    } else {
      const roll = rng();
      if (roll < 0.32) kind = "palm";
      else if (roll < 0.44) kind = "surfboard";
      else if (roll < 0.62) kind = "starfish";
      else if (roll < 0.80) kind = "shell";
      else kind = "duneGrass";
    }

    const scale =
      kind === "palm"
        ? 0.92 + rng() * 0.24
        : kind === "umbrella"
        ? 0.96 + rng() * 0.1
        : 0.88 + rng() * 0.22;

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
    sunX,
    duneSteps,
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
 * Peeking pixel sun glowing gently behind the turquoise ocean horizon.
 */
function drawHorizonSun(doc: Document, x: number, horizonY: number): SVGGElement {
  const g = createSvgEl(doc, "g", {
    class: "sns-sum-sun-pulse",
    transform: `translate(${x} ${horizonY})`,
  });
  drawPixelRects(doc, g, [
    // Soft outer warm halo
    [-26, -12, 52, 12, "rgba(254, 240, 138, 0.22)"],
    [-22, -20, 44, 20, "rgba(254, 240, 138, 0.28)"],
    [-16, -24, 32, 4, "rgba(253, 224, 71, 0.26)"],
    // Golden pixel sun dome
    [-18, -10, 36, 10, "#f59e0b"],
    [-16, -16, 32, 8, "#facc15"],
    [-12, -20, 24, 6, "#fde047"],
    [-8, -22, 16, 4, "#fef08a"],
    // Subtle sunbeam pixels
    [-24, -18, 4, 2, "#fef08a"],
    [20, -18, 4, 2, "#fef08a"],
    [-2, -28, 4, 4, "#fef08a"],
    [-16, -26, 2, 2, "#fde047"],
    [14, -26, 2, 2, "#fde047"],
  ]);
  return g;
}

/**
 * Swaying pixel-art tropical palm tree with curved trunk, coconuts, and lush fronds.
 */
function drawPalmTree(
  doc: Document,
  x: number,
  groundY: number,
  scale: number,
  variant: number,
  far: boolean,
  reducedMotion: boolean
): SVGGElement {
  const flip = variant % 2 === 0 ? 1 : -1;
  const g = createSvgEl(doc, "g", {
    class: far ? "sns-sum-scene-far" : "",
    transform: `translate(${x} ${groundY}) scale(${scale * flip} ${scale})`,
  });

  // Ground contact shadow
  g.appendChild(
    createSvgEl(doc, "rect", {
      x: -10,
      y: -2,
      width: 22,
      height: 2,
      fill: "rgba(180, 83, 9, 0.24)",
    })
  );

  const sway = createSvgEl(doc, "g", {
    class: reducedMotion ? "" : "sns-sum-palm-sway",
  });
  sway.style.setProperty("--sns-dur", `${(4.6 + variant * 0.6).toFixed(2)}s`);
  sway.style.setProperty("--sns-delay", `${(-variant * 1.1).toFixed(2)}s`);

  drawPixelRects(doc, sway, [
    // Gently curving segmented trunk
    [-4, -8, 8, 8, "#78350f"],
    [-2, -8, 4, 8, "#92400e"],
    [-2, -16, 6, 8, "#78350f"],
    [0, -16, 4, 8, "#b45309"],
    [0, -24, 6, 8, "#78350f"],
    [2, -24, 4, 8, "#92400e"],
    [2, -32, 6, 8, "#78350f"],
    [4, -32, 4, 8, "#b45309"],
    [4, -40, 6, 8, "#78350f"],
    [6, -40, 2, 8, "#92400e"],
    [6, -46, 4, 6, "#92400e"],

    // Trunk bark rings
    [-4, -6, 8, 2, "#451a03"],
    [-2, -14, 6, 2, "#451a03"],
    [0, -22, 6, 2, "#451a03"],
    [2, -30, 6, 2, "#451a03"],
    [4, -38, 6, 2, "#451a03"],

    // Coconuts nestled under fronds
    [4, -46, 4, 4, "#451a03"],
    [6, -46, 2, 2, "#78350f"],
    [10, -44, 4, 4, "#5c2d12"],
    [10, -44, 2, 2, "#92400e"],

    // Top center fronds
    [4, -52, 8, 6, "#14532d"],
    [2, -54, 12, 4, "#15803d"],
    [4, -56, 8, 2, "#22c55e"],

    // Left arching frond
    [-6, -52, 10, 4, "#15803d"],
    [-12, -50, 10, 4, "#16a34a"],
    [-18, -46, 10, 4, "#15803d"],
    [-22, -42, 6, 4, "#14532d"],
    [-16, -48, 8, 2, "#4ade80"],
    [-10, -52, 6, 2, "#4ade80"],

    // Lower-left drooping frond
    [-4, -46, 8, 4, "#14532d"],
    [-10, -42, 8, 4, "#15803d"],
    [-14, -38, 6, 4, "#16a34a"],
    [-16, -34, 4, 4, "#14532d"],

    // Right arching frond
    [10, -52, 10, 4, "#15803d"],
    [18, -50, 10, 4, "#16a34a"],
    [24, -46, 8, 4, "#15803d"],
    [28, -42, 6, 4, "#14532d"],
    [14, -52, 10, 2, "#4ade80"],
    [22, -48, 6, 2, "#22c55e"],

    // Lower-right drooping frond
    [12, -46, 8, 4, "#14532d"],
    [18, -42, 8, 4, "#15803d"],
    [22, -38, 6, 4, "#16a34a"],
    [24, -34, 4, 4, "#14532d"],
  ]);

  g.appendChild(sway);
  return g;
}

/**
 * Classic striped coral-red & white beach umbrella planted in the sand.
 */
function drawUmbrella(doc: Document, x: number, groundY: number, scale: number, far: boolean): SVGGElement {
  const g = createSvgEl(doc, "g", {
    class: far ? "sns-sum-scene-far" : "",
    transform: `translate(${x} ${groundY}) scale(${scale})`,
  });
  drawPixelRects(doc, g, [
    // Ground shadow
    [-16, -2, 32, 2, "rgba(180, 83, 9, 0.24)"],
    // Wooden pole
    [-1, -30, 2, 30, "#92400e"],
    [0, -30, 1, 30, "#b45309"],
    // Canopy shadow underside
    [-20, -28, 40, 2, "#9f1239"],
    // Striped dome (bottom to top)
    [-22, -30, 44, 4, "#f43f5e"],
    [-18, -34, 36, 4, "#fb7185"],
    [-14, -38, 28, 4, "#f43f5e"],
    [-8, -42, 16, 4, "#fb7185"],
    [-2, -44, 4, 2, "#facc15"],
    // Crisp white stripes
    [-12, -34, 8, 6, "#ffffff"],
    [-10, -38, 6, 4, "#f8fafc"],
    [4, -34, 8, 6, "#ffffff"],
    [4, -38, 6, 4, "#f8fafc"],
    [-4, -42, 4, 4, "#ffffff"],
    // Scalloped fringe tips
    [-22, -26, 4, 2, "#fb7185"],
    [-14, -26, 4, 2, "#ffffff"],
    [-6, -26, 4, 2, "#fb7185"],
    [2, -26, 4, 2, "#ffffff"],
    [10, -26, 4, 2, "#fb7185"],
    [18, -26, 4, 2, "#ffffff"],
  ]);
  return g;
}

/**
 * Colorful pixel-art surfboard standing upright in the warm sand.
 */
function drawSurfboard(
  doc: Document,
  x: number,
  groundY: number,
  scale: number,
  variant: number,
  far: boolean
): SVGGElement {
  const palette = SURFBOARD_PALETTES[variant % SURFBOARD_PALETTES.length];
  const g = createSvgEl(doc, "g", {
    class: far ? "sns-sum-scene-far" : "",
    transform: `translate(${x} ${groundY}) scale(${scale}) rotate(-10)`,
  });
  drawPixelRects(doc, g, [
    [-6, -2, 12, 2, "rgba(180, 83, 9, 0.22)"],
    // Side fin
    [4, -10, 4, 4, palette.fin],
    // Surfboard silhouette
    [-4, -14, 8, 14, palette.body],
    [-6, -26, 12, 14, palette.body],
    [-4, -34, 8, 8, palette.body],
    [-2, -38, 4, 4, palette.body],
    // Racing stripe
    [-1, -36, 2, 34, palette.stripe],
    // Gloss pixel highlight
    [-4, -28, 2, 8, "rgba(255,255,255,0.45)"],
  ]);
  return g;
}

/**
 * Cute pixel-art coral starfish resting on the sand.
 */
function drawStarfish(doc: Document, x: number, groundY: number, scale: number, far: boolean): SVGGElement {
  const g = createSvgEl(doc, "g", {
    class: far ? "sns-sum-scene-far" : "",
    transform: `translate(${x} ${groundY}) scale(${scale})`,
  });
  drawPixelRects(doc, g, [
    [-1, -10, 2, 4, "#fb7185"],
    [-3, -6, 6, 4, "#fb7185"],
    [-7, -6, 4, 2, "#fb7185"],
    [3, -6, 4, 2, "#fb7185"],
    [-5, -2, 3, 2, "#f97316"],
    [2, -2, 3, 2, "#f97316"],
    [-1, -5, 2, 2, "#fef08a"],
  ]);
  return g;
}

/**
 * Little scalloped cream seashell resting on the beach.
 */
function drawShell(doc: Document, x: number, groundY: number, scale: number, far: boolean): SVGGElement {
  const g = createSvgEl(doc, "g", {
    class: far ? "sns-sum-scene-far" : "",
    transform: `translate(${x} ${groundY}) scale(${scale})`,
  });
  drawPixelRects(doc, g, [
    [-5, -2, 10, 2, "#fed7aa"],
    [-6, -6, 12, 4, "#ffedd5"],
    [-4, -8, 8, 2, "#ffffff"],
    [-2, -6, 1, 4, "#fdba74"],
    [1, -6, 1, 4, "#fdba74"],
  ]);
  return g;
}

/**
 * Small tuft of coastal dune grass.
 */
function drawDuneGrass(doc: Document, x: number, groundY: number, scale: number, far: boolean): SVGGElement {
  const g = createSvgEl(doc, "g", {
    class: far ? "sns-sum-scene-far" : "",
    transform: `translate(${x} ${groundY}) scale(${scale})`,
  });
  drawPixelRects(doc, g, [
    [-6, -4, 2, 4, "#16a34a"],
    [-8, -8, 2, 4, "#22c55e"],
    [-2, -10, 2, 10, "#15803d"],
    [2, -8, 2, 8, "#22c55e"],
    [4, -12, 2, 4, "#4ade80"],
    [6, -6, 2, 6, "#16a34a"],
  ]);
  return g;
}

/**
 * Mount the full-width pixel-art summer beach scene anchored to a footer/container bottom.
 */
export function mountSummerScene(
  ctx: MountContext,
  el: Element,
  zIndex: number,
  instanceIndex: number
): Cleanup {
  const restorePos = ctx.ensurePositioned(el);
  const wrapper = ctx.doc.createElement("div");
  wrapper.className = ctx.reducedMotion
    ? "sns-sum-scene sns-sum-scene-overlay sns-still"
    : "sns-sum-scene sns-sum-scene-overlay";
  wrapper.setAttribute("aria-hidden", "true");
  wrapper.style.zIndex = String(zIndex);

  const svg = createSvgEl(ctx.doc, "svg", {
    class: "sns-sum-scene-svg",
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

    const rng = ctx.createRng(`summer-scene:${instanceIndex}`);
    const layout = buildSummerSceneLayout(width, rng);

    svg.setAttribute("viewBox", `0 0 ${layout.width} ${layout.height}`);
    svg.style.height = `${layout.height}px`;

    while (svg.firstChild) svg.removeChild(svg.firstChild);

    const horizonY = layout.groundY - 12;

    // Horizon sun softly peeking behind the ocean band
    svg.appendChild(drawHorizonSun(ctx.doc, layout.sunX, horizonY));

    // Turquoise ocean surf stripe behind the golden beach
    const oceanLayer = createSvgEl(ctx.doc, "g");
    oceanLayer.appendChild(
      createSvgEl(ctx.doc, "rect", {
        x: 0,
        y: horizonY,
        width: layout.width,
        height: 14,
        fill: "#0284c7",
      })
    );
    oceanLayer.appendChild(
      createSvgEl(ctx.doc, "rect", {
        x: 0,
        y: horizonY + 4,
        width: layout.width,
        height: 10,
        fill: "#0ea5e9",
      })
    );
    oceanLayer.appendChild(
      createSvgEl(ctx.doc, "rect", {
        x: 0,
        y: horizonY + 8,
        width: layout.width,
        height: 6,
        fill: "#2dd4bf",
      })
    );

    // Subtle shimmering white seafoam wave highlights
    const foamLayer = createSvgEl(ctx.doc, "g", {
      class: ctx.reducedMotion ? "" : "sns-sum-wave-shimmer",
    });
    for (let x = 8; x < layout.width - 16; x += 48) {
      foamLayer.appendChild(
        createSvgEl(ctx.doc, "rect", {
          x,
          y: horizonY + 10,
          width: 24,
          height: 2,
          fill: "rgba(255, 255, 255, 0.85)",
        })
      );
      foamLayer.appendChild(
        createSvgEl(ctx.doc, "rect", {
          x: x + 18,
          y: horizonY + 3,
          width: 14,
          height: 2,
          fill: "rgba(186, 230, 253, 0.7)",
        })
      );
    }
    oceanLayer.appendChild(foamLayer);
    svg.appendChild(oceanLayer);

    // Beach props anchored cleanly on the sand
    const propsLayer = createSvgEl(ctx.doc, "g");
    for (const prop of layout.props) {
      if (prop.kind === "palm") {
        propsLayer.appendChild(
          drawPalmTree(ctx.doc, prop.x, layout.groundY + 2, prop.scale, prop.variant, prop.far, ctx.reducedMotion)
        );
      } else if (prop.kind === "umbrella") {
        propsLayer.appendChild(
          drawUmbrella(ctx.doc, prop.x, layout.groundY + 2, prop.scale, prop.far)
        );
      } else if (prop.kind === "surfboard") {
        propsLayer.appendChild(
          drawSurfboard(ctx.doc, prop.x, layout.groundY + 2, prop.scale, prop.variant, prop.far)
        );
      } else if (prop.kind === "starfish") {
        propsLayer.appendChild(
          drawStarfish(ctx.doc, prop.x, layout.groundY + 6, prop.scale, prop.far)
        );
      } else if (prop.kind === "shell") {
        propsLayer.appendChild(
          drawShell(ctx.doc, prop.x, layout.groundY + 6, prop.scale, prop.far)
        );
      } else {
        propsLayer.appendChild(
          drawDuneGrass(ctx.doc, prop.x, layout.groundY + 2, prop.scale, prop.far)
        );
      }
    }
    svg.appendChild(propsLayer);

    // Layered golden pixel-stepped sand dunes
    const sandLayer = createSvgEl(ctx.doc, "g");
    sandLayer.appendChild(
      createSvgEl(ctx.doc, "rect", {
        x: 0,
        y: layout.groundY,
        width: layout.width,
        height: layout.height - layout.groundY,
        fill: "#fcd34d",
      })
    );
    for (const step of layout.duneSteps) {
      if (step.h > 0) {
        sandLayer.appendChild(
          createSvgEl(ctx.doc, "rect", {
            x: step.x,
            y: layout.groundY - step.h,
            width: step.w,
            height: step.h + 2,
            fill: "#fde68a",
          })
        );
        sandLayer.appendChild(
          createSvgEl(ctx.doc, "rect", {
            x: step.x,
            y: layout.groundY - step.h + 2,
            width: step.w,
            height: 2,
            fill: "#fcd34d",
          })
        );
      }
    }
    // Bottom warm amber edge band
    sandLayer.appendChild(
      createSvgEl(ctx.doc, "rect", {
        x: 0,
        y: layout.height - 6,
        width: layout.width,
        height: 6,
        fill: "#f59e0b",
      })
    );
    // Subtle sunlit sand sparkle specks
    for (let x = 14; x < layout.width - 14; x += 36) {
      sandLayer.appendChild(
        createSvgEl(ctx.doc, "rect", {
          x,
          y: layout.groundY + 4 + ((x * 7) % 8),
          width: 2,
          height: 2,
          fill: "#fef9c3",
          opacity: "0.85",
        })
      );
    }
    svg.appendChild(sandLayer);
  };

  const stopResize = ctx.observeResize(el, render);

  return () => {
    stopResize();
    wrapper.remove();
    restorePos();
  };
}
