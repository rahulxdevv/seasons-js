import type { Cleanup, MountContext } from "../../core/types";
import { clamp, createSvgEl } from "../../core/utils";

export type HalloweenPropKind =
  | "deadTree"
  | "fence"
  | "pumpkin"
  | "gravestone"
  | "ghost"
  | "cat";

export interface HalloweenSceneProp {
  kind: HalloweenPropKind;
  x: number;
  scale: number;
  variant: number;
  far: boolean;
}

export interface HalloweenSceneLayout {
  width: number;
  height: number;
  groundY: number;
  groundSteps: Array<{ x: number; w: number; h: number }>;
  props: HalloweenSceneProp[];
}

/**
 * Deterministic generator for the pixel-art haunted Halloween footer scene.
 */
export function buildHalloweenSceneLayout(
  width: number,
  rng: () => number
): HalloweenSceneLayout {
  const viewWidth = Math.max(320, Math.round(width));
  const groundH = 20;
  const height = 92;
  const groundY = height - groundH;

  // Rolling dark misty hill ground
  const stepSize = 8;
  const count = Math.ceil(viewWidth / stepSize) + 1;
  const groundSteps: Array<{ x: number; w: number; h: number }> = [];
  let level = 2;
  for (let i = 0; i < count; i++) {
    const roll = rng();
    if (roll < 0.28) level = Math.max(0, level - 1);
    else if (roll > 0.72) level = Math.min(5, level + 1);
    groundSteps.push({
      x: i * stepSize,
      w: stepSize,
      h: level * 2,
    });
  }

  const targetCount = clamp(Math.floor(viewWidth / 74), 5, 24);
  const slotWidth = viewWidth / targetCount;
  const props: HalloweenSceneProp[] = [];
  let catPlaced = false;
  let ghostPlaced = false;

  for (let i = 0; i < targetCount; i++) {
    const cx = slotWidth * i + slotWidth * (0.2 + rng() * 0.6);
    const norm = Math.abs(cx / viewWidth - 0.5) * 2;
    const far = norm > 0.78;

    let kind: HalloweenPropKind;
    if (!catPlaced && i === Math.floor(targetCount * 0.52)) {
      kind = "cat";
      catPlaced = true;
    } else if (!ghostPlaced && i === Math.floor(targetCount * 0.28)) {
      kind = "ghost";
      ghostPlaced = true;
    } else {
      const roll = rng();
      if (roll < 0.22) kind = "deadTree";
      else if (roll < 0.42) kind = "pumpkin";
      else if (roll < 0.62) kind = "gravestone";
      else if (roll < 0.80) kind = "fence";
      else kind = "ghost";
    }

    const scale =
      kind === "deadTree"
        ? 0.92 + rng() * 0.25
        : kind === "pumpkin"
        ? 0.9 + rng() * 0.25
        : 0.9 + rng() * 0.18;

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

function drawDeadTree(
  doc: Document,
  x: number,
  groundY: number,
  scale: number,
  variant: number,
  far: boolean
): SVGGElement {
  const g = createSvgEl(doc, "g", {
    class: far ? "sns-hal-scene-far" : "",
    transform: `translate(${x} ${groundY}) scale(${scale * (variant % 2 === 0 ? 1 : -1)} ${scale})`,
  });

  drawPixelRects(doc, g, [
    [-12, -2, 24, 2, "rgba(15, 23, 42, 0.35)"],
    // Crooked trunk
    [-5, -10, 10, 10, "#1f2937"],
    [-3, -10, 2, 10, "#3b0764"],
    [-4, -22, 8, 12, "#0f172a"],
    [-2, -22, 2, 12, "#1f2937"],
    [-2, -36, 6, 14, "#0f172a"],
    [0, -44, 4, 8, "#1f2937"],
    // Gnarled reaching branches
    [-12, -26, 8, 3, "#0f172a"],
    [-16, -32, 6, 3, "#1f2937"],
    [-18, -38, 3, 6, "#0f172a"],
    [-10, -34, 3, 6, "#0f172a"],
    [4, -30, 10, 3, "#0f172a"],
    [12, -36, 6, 3, "#1f2937"],
    [16, -42, 3, 6, "#0f172a"],
    [-8, -44, 8, 3, "#1f2937"],
    [-10, -50, 3, 6, "#0f172a"],
    [4, -46, 6, 3, "#0f172a"],
    [8, -52, 3, 6, "#1f2937"],
    // Eerie glowing owl eyes peeking from trunk hollow
    ...(variant === 0
      ? ([
          [-1, -18, 2, 2, "#fde047"],
          [2, -18, 2, 2, "#fde047"],
        ] as Array<[number, number, number, number, string]>)
      : []),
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
    class: far ? "sns-hal-scene-far" : "",
    transform: `translate(${x} ${groundY}) scale(${scale})`,
  });

  drawPixelRects(doc, g, [
    // Horizontal wrought-iron rails
    [-16, -16, 32, 2, "#1f2937"],
    [-16, -8, 32, 2, "#1f2937"],
    // Vertical spikes
    [-14, -22, 2, 22, "#0f172a"],
    [-15, -24, 4, 2, "#334155"],
    [-7, -20, 2, 20, "#0f172a"],
    [-8, -22, 4, 2, "#334155"],
    [0, -22, 2, 22, "#0f172a"],
    [-1, -24, 4, 2, "#334155"],
    [7, -20, 2, 20, "#0f172a"],
    [6, -22, 4, 2, "#334155"],
    [14, -22, 2, 22, "#0f172a"],
    [13, -24, 4, 2, "#334155"],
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
    class: far ? "sns-hal-scene-far" : "",
    transform: `translate(${x} ${groundY}) scale(${scale})`,
  });

  drawPixelRects(doc, g, [
    [-10, -2, 20, 2, "rgba(15, 23, 42, 0.32)"],
    // Stem
    [-1, -18, 3, 4, "#4ade80"],
    [1, -20, 2, 2, "#166534"],
    // Ridged jack-o'-lantern body
    [-9, -12, 18, 10, "#ea580c"],
    [-7, -14, 14, 12, "#f97316"],
    [-3, -14, 6, 12, "#fb923c"],
    [-9, -10, 2, 6, "#c2410c"],
    [7, -10, 2, 6, "#c2410c"],
  ]);

  // Glowing carved eyes & toothy grin
  const face = createSvgEl(doc, "g", { class: "sns-hal-pumpkin-glow" });
  drawPixelRects(doc, face, [
    [-5, -10, 3, 2, "#fde047"],
    [2, -10, 3, 2, "#fde047"],
    ...(variant % 2 === 0
      ? ([
          [-5, -5, 10, 2, "#fde047"],
          [-3, -3, 2, 1, "#ea580c"],
          [1, -3, 2, 1, "#ea580c"],
        ] as Array<[number, number, number, number, string]>)
      : ([
          [-4, -6, 8, 2, "#fef08a"],
          [-2, -4, 4, 2, "#fde047"],
        ] as Array<[number, number, number, number, string]>)),
  ]);
  g.appendChild(face);

  return g;
}

function drawGravestone(
  doc: Document,
  x: number,
  groundY: number,
  scale: number,
  variant: number,
  far: boolean
): SVGGElement {
  const g = createSvgEl(doc, "g", {
    class: far ? "sns-hal-scene-far" : "",
    transform: `translate(${x} ${groundY}) scale(${scale})`,
  });

  drawPixelRects(doc, g, [
    [-10, -2, 20, 2, "rgba(15, 23, 42, 0.32)"],
    // Stone slab
    [-8, -18, 16, 18, "#475569"],
    [-6, -22, 12, 4, "#64748b"],
    [-4, -24, 8, 2, "#94a3b8"],
    // Engraved cross or RIP marks
    [-1, -18, 2, 8, "#1e293b"],
    [-4, -15, 8, 2, "#1e293b"],
    // Moss accents
    [-8, -18, 4, 2, "#84cc16"],
    [4, -8, 4, 2, "#4ade80"],
    [-6, -4, 6, 2, "#84cc16"],
    ...(variant === 1
      ? ([[-10, -4, 4, 4, "#334155"]] as Array<[number, number, number, number, string]>)
      : []),
  ]);

  return g;
}

function drawGhost(
  doc: Document,
  x: number,
  groundY: number,
  scale: number,
  variant: number,
  far: boolean
): SVGGElement {
  const g = createSvgEl(doc, "g", {
    class: far ? "sns-hal-scene-far" : "",
    transform: `translate(${x} ${groundY - 18 - (variant % 2) * 8}) scale(${scale})`,
  });

  const body = createSvgEl(doc, "g", { class: "sns-hal-ghost-float" });
  body.style.setProperty("--sns-dur", `${(3.2 + (variant % 3) * 0.6).toFixed(2)}s`);
  body.style.setProperty("--sns-delay", `${(-variant * 0.9).toFixed(2)}s`);

  drawPixelRects(doc, body, [
    // Cute pixel ghost body
    [-4, -14, 8, 2, "#f8fafc"],
    [-6, -12, 12, 10, "#f8fafc"],
    [-6, -2, 3, 3, "#e2e8f0"],
    [-1, -2, 3, 2, "#e2e8f0"],
    [3, -2, 3, 3, "#e2e8f0"],
    // Little arms
    [-8, -8, 2, 4, "#f8fafc"],
    [6, -8, 2, 4, "#f8fafc"],
    // Eerie eyes & mouth
    [-3, -9, 2, 2, "#1e1b4b"],
    [1, -9, 2, 2, "#1e1b4b"],
    [-1, -6, 2, 2, "#3b0764"],
  ]);

  g.appendChild(body);
  return g;
}

function drawBlackCat(
  doc: Document,
  x: number,
  groundY: number,
  scale: number,
  far: boolean
): SVGGElement {
  const g = createSvgEl(doc, "g", {
    class: far ? "sns-hal-scene-far" : "",
    transform: `translate(${x} ${groundY}) scale(${scale})`,
  });

  drawPixelRects(doc, g, [
    [-8, -2, 16, 2, "rgba(15, 23, 42, 0.36)"],
    // Curled silhouette tail
    [6, -6, 4, 2, "#0f172a"],
    [8, -12, 2, 6, "#0f172a"],
    [6, -14, 2, 2, "#0f172a"],
    // Seated body
    [-4, -12, 10, 12, "#0f172a"],
    [-2, -14, 8, 2, "#1f2937"],
    // Head + pointed ears
    [-6, -20, 8, 8, "#0f172a"],
    [-6, -23, 2, 3, "#0f172a"],
    [0, -23, 2, 3, "#0f172a"],
    // Glowing slime-green eyes
    [-4, -17, 2, 2, "#a3e635"],
    [-1, -17, 2, 2, "#a3e635"],
    // Tiny purple collar
    [-4, -12, 8, 2, "#7e22ce"],
  ]);

  return g;
}

/**
 * Mount the full-width pixel-art haunted Halloween footer scene.
 */
export function mountHalloweenScene(
  ctx: MountContext,
  el: Element,
  zIndex: number,
  instanceIndex: number
): Cleanup {
  const restorePos = ctx.ensurePositioned(el);
  const wrapper = ctx.doc.createElement("div");
  wrapper.className = ctx.reducedMotion
    ? "sns-hal-scene sns-hal-scene-overlay sns-still"
    : "sns-hal-scene sns-hal-scene-overlay";
  wrapper.setAttribute("aria-hidden", "true");
  wrapper.style.zIndex = String(zIndex);

  const svg = createSvgEl(ctx.doc, "svg", {
    class: "sns-hal-scene-svg",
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

    const rng = ctx.createRng(`hal-scene:${instanceIndex}`);
    const layout = buildHalloweenSceneLayout(width, rng);

    svg.setAttribute("viewBox", `0 0 ${layout.width} ${layout.height}`);
    svg.style.height = `${layout.height}px`;

    while (svg.firstChild) svg.removeChild(svg.firstChild);

    // Subtle misty purple horizon haze
    const hazeLayer = createSvgEl(ctx.doc, "g", { opacity: "0.24" });
    hazeLayer.appendChild(
      createSvgEl(ctx.doc, "rect", {
        x: 0,
        y: layout.groundY - 12,
        width: layout.width,
        height: 16,
        fill: "#581c87",
      })
    );
    svg.appendChild(hazeLayer);

    // Haunted props
    const propsLayer = createSvgEl(ctx.doc, "g");
    for (const prop of layout.props) {
      if (prop.kind === "deadTree") {
        propsLayer.appendChild(
          drawDeadTree(ctx.doc, prop.x, layout.groundY + 2, prop.scale, prop.variant, prop.far)
        );
      } else if (prop.kind === "fence") {
        propsLayer.appendChild(
          drawFence(ctx.doc, prop.x, layout.groundY + 2, prop.scale, prop.far)
        );
      } else if (prop.kind === "pumpkin") {
        propsLayer.appendChild(
          drawPumpkin(ctx.doc, prop.x, layout.groundY + 2, prop.scale, prop.variant, prop.far)
        );
      } else if (prop.kind === "gravestone") {
        propsLayer.appendChild(
          drawGravestone(ctx.doc, prop.x, layout.groundY + 2, prop.scale, prop.variant, prop.far)
        );
      } else if (prop.kind === "ghost") {
        propsLayer.appendChild(
          drawGhost(ctx.doc, prop.x, layout.groundY + 2, prop.scale, prop.variant, prop.far)
        );
      } else {
        propsLayer.appendChild(
          drawBlackCat(ctx.doc, prop.x, layout.groundY + 2, prop.scale, prop.far)
        );
      }
    }
    svg.appendChild(propsLayer);

    // Dark misty pixel-stepped hill ground
    const groundLayer = createSvgEl(ctx.doc, "g");
    groundLayer.appendChild(
      createSvgEl(ctx.doc, "rect", {
        x: 0,
        y: layout.groundY,
        width: layout.width,
        height: layout.height - layout.groundY,
        fill: "#1e1b4b",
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
            fill: "#3b0764",
          })
        );
        groundLayer.appendChild(
          createSvgEl(ctx.doc, "rect", {
            x: step.x,
            y: layout.groundY - step.h,
            width: step.w,
            height: 2,
            fill: "#581c87",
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
        fill: "#0f172a",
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
