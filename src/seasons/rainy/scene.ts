import type { Cleanup, MountContext } from "../../core/types";
import { clamp, createSvgEl } from "../../core/utils";

export type RainyPropKind = "lamp" | "umbrella" | "bush" | "fern" | "frog" | "puddle";

export interface RainySceneProp {
  kind: RainyPropKind;
  x: number;
  scale: number;
  variant: number;
  far: boolean;
}

export interface RainySceneLayout {
  width: number;
  height: number;
  groundY: number;
  groundSteps: Array<{ x: number; w: number; h: number }>;
  puddles: Array<{ x: number; w: number; duration: number; delay: number }>;
  props: RainySceneProp[];
}

/**
 * Deterministic generator for the full-width pixel-art rainy garden footer
 * scene: wet stone ground, shimmering puddles with concentric ripples, lush
 * wet bushes & ferns, yellow/red umbrellas, glowing café streetlamp, and tiny
 * green frogs on lily pads.
 */
export function buildRainySceneLayout(
  width: number,
  rng: () => number
): RainySceneLayout {
  const viewWidth = Math.max(320, Math.round(width));
  const groundH = 22;
  const height = 92;
  const groundY = height - groundH;

  // Uneven wet cobblestone ground blocks
  const stepSize = 10;
  const count = Math.ceil(viewWidth / stepSize) + 1;
  const groundSteps: Array<{ x: number; w: number; h: number }> = [];
  let level = 1;
  for (let i = 0; i < count; i++) {
    const roll = rng();
    if (roll < 0.25) level = Math.max(0, level - 1);
    else if (roll > 0.72) level = Math.min(2, level + 1);
    groundSteps.push({
      x: i * stepSize,
      w: stepSize,
      h: level * 2,
    });
  }

  // Shimmering puddles scattered across the stone strip
  const puddleCount = clamp(Math.floor(viewWidth / 150), 2, 9);
  const puddleSlot = viewWidth / puddleCount;
  const puddles: RainySceneLayout["puddles"] = [];
  for (let i = 0; i < puddleCount; i++) {
    puddles.push({
      x: Math.round(puddleSlot * i + puddleSlot * (0.2 + rng() * 0.5)),
      w: Math.round(28 + rng() * 24),
      duration: 2.2 + rng() * 1.8,
      delay: -(rng() * 3.5),
    });
  }

  // Props distributed rhythmically across the garden
  const targetCount = clamp(Math.floor(viewWidth / 82), 5, 20);
  const slotWidth = viewWidth / targetCount;
  const props: RainySceneProp[] = [];
  let lampPlaced = false;
  let frogPlaced = false;

  for (let i = 0; i < targetCount; i++) {
    const cx = slotWidth * i + slotWidth * (0.22 + rng() * 0.56);
    const norm = Math.abs(cx / viewWidth - 0.5) * 2;
    const far = norm > 0.78;

    let kind: RainyPropKind;
    if (!lampPlaced && i === Math.floor(targetCount * 0.32)) {
      kind = "lamp";
      lampPlaced = true;
    } else if (!frogPlaced && i === Math.floor(targetCount * 0.66)) {
      kind = "frog";
      frogPlaced = true;
    } else {
      const roll = rng();
      if (roll < 0.24) kind = "bush";
      else if (roll < 0.46) kind = "fern";
      else if (roll < 0.68) kind = "umbrella";
      else if (roll < 0.84) kind = "frog";
      else kind = "lamp";
    }

    const scale =
      kind === "lamp"
        ? 0.95 + rng() * 0.14
        : kind === "umbrella"
        ? 0.92 + rng() * 0.18
        : 0.9 + rng() * 0.22;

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
    puddles,
    props,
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

function drawStreetlamp(
  doc: Document,
  x: number,
  groundY: number,
  scale: number,
  far: boolean
): SVGGElement {
  const g = createSvgEl(doc, "g", {
    class: far ? "sns-rain-scene-far" : "",
    transform: `translate(${x} ${groundY}) scale(${scale})`,
  });

  // Soft warm amber halo
  g.appendChild(
    createSvgEl(doc, "circle", {
      class: "sns-rain-lamp-glow",
      cx: 0,
      cy: -48,
      r: 22,
      fill: "#fbbf24",
      opacity: "0.28",
    })
  );

  drawRects(doc, g, [
    // Shadow
    [-8, -2, 16, 2, "rgba(15, 23, 42, 0.26)"],
    // Cast-iron base & pole
    [-6, -6, 12, 6, "#1e293b"],
    [-4, -10, 8, 4, "#334155"],
    [-2, -42, 4, 32, "#1e293b"],
    [0, -40, 2, 28, "#475569"],
    // Lantern housing
    [-8, -42, 16, 2, "#1e293b"],
    [-6, -54, 12, 12, "#1e293b"],
    [-4, -52, 8, 8, "#fbbf24"],
    [-2, -50, 4, 4, "#fde68a"],
    // Lantern roof cap
    [-8, -56, 16, 2, "#334155"],
    [-6, -58, 12, 2, "#1e293b"],
    [-2, -60, 4, 2, "#475569"],
  ]);

  return g;
}

function drawUmbrella(
  doc: Document,
  x: number,
  groundY: number,
  scale: number,
  variant: number,
  far: boolean
): SVGGElement {
  const g = createSvgEl(doc, "g", {
    class: far ? "sns-rain-scene-far" : "",
    transform: `translate(${x} ${groundY}) scale(${scale})`,
  });

  const isYellow = variant % 2 === 0;
  const main = isYellow ? "#fbbf24" : "#ef4444";
  const shade = isYellow ? "#f59e0b" : "#dc2626";
  const glint = isYellow ? "#fde68a" : "#fca5a5";

  drawRects(doc, g, [
    // Wet ground reflection shadow
    [-12, -2, 24, 2, "rgba(15, 23, 42, 0.22)"],
    // Handle & ferrule
    [-1, -24, 2, 22, "#475569"],
    [-5, -4, 4, 2, "#f59e0b"],
    [-1, -28, 2, 4, "#334155"],
    // Umbrella canopy
    [-14, -18, 28, 4, shade],
    [-12, -22, 24, 4, main],
    [-8, -26, 16, 4, main],
    [-4, -28, 8, 2, shade],
    // Specular rain sheen on canopy
    [-8, -24, 6, 2, glint],
    [2, -20, 4, 2, glint],
    // Raindrops dripping off edges
    [-14, -12, 2, 4, "#7dd3fc"],
    [12, -10, 2, 4, "#38bdf8"],
  ]);

  return g;
}

function drawWetBush(
  doc: Document,
  x: number,
  groundY: number,
  scale: number,
  far: boolean
): SVGGElement {
  const g = createSvgEl(doc, "g", {
    class: far ? "sns-rain-scene-far" : "",
    transform: `translate(${x} ${groundY}) scale(${scale})`,
  });

  drawRects(doc, g, [
    [-12, -2, 24, 2, "rgba(15, 23, 42, 0.2)"],
    [-12, -8, 24, 8, "#15803d"],
    [-10, -14, 20, 6, "#16a34a"],
    [-6, -18, 12, 4, "#16a34a"],
    // Bright wet leaf highlights
    [-8, -14, 6, 2, "#4ade80"],
    [0, -16, 4, 2, "#4ade80"],
    // Dewdrops on leaves
    [-6, -8, 2, 2, "#7dd3fc"],
    [4, -10, 2, 2, "#5eead4"],
    [8, -6, 2, 2, "#e2e8f0"],
  ]);

  return g;
}

function drawWetFern(
  doc: Document,
  x: number,
  groundY: number,
  scale: number,
  far: boolean
): SVGGElement {
  const g = createSvgEl(doc, "g", {
    class: far ? "sns-rain-scene-far" : "",
    transform: `translate(${x} ${groundY}) scale(${scale})`,
  });

  drawRects(doc, g, [
    [-10, -2, 20, 2, "rgba(15, 23, 42, 0.18)"],
    // Center stem
    [-1, -18, 2, 18, "#15803d"],
    // Left fronds
    [-10, -6, 8, 2, "#15803d"],
    [-12, -12, 10, 2, "#16a34a"],
    [-10, -18, 8, 2, "#4ade80"],
    // Right fronds
    [2, -8, 8, 2, "#15803d"],
    [2, -14, 10, 2, "#16a34a"],
    [2, -20, 8, 2, "#4ade80"],
    // Tiny tip dewdrop
    [10, -18, 2, 2, "#7dd3fc"],
    [-12, -10, 2, 2, "#5eead4"],
  ]);

  return g;
}

function drawFrogOnLilyPad(
  doc: Document,
  x: number,
  groundY: number,
  scale: number,
  far: boolean
): SVGGElement {
  const g = createSvgEl(doc, "g", {
    class: far ? "sns-rain-scene-far" : "",
    transform: `translate(${x} ${groundY}) scale(${scale})`,
  });

  drawRects(doc, g, [
    // Small puddle beneath lily pad
    [-14, -2, 28, 4, "#0ea5e9"],
    [-10, 0, 20, 2, "#38bdf8"],
    // Lily pad
    [-10, -4, 20, 4, "#15803d"],
    [-8, -4, 14, 2, "#16a34a"],
    [4, -4, 2, 2, "#0ea5e9"], // notch
    // Cute tiny green pixel frog
    [-4, -10, 8, 6, "#4ade80"],
    [-6, -6, 12, 2, "#16a34a"],
    [-4, -12, 2, 2, "#4ade80"],
    [2, -12, 2, 2, "#4ade80"],
    [-4, -12, 2, 2, "#f8fafc"],
    [2, -12, 2, 2, "#f8fafc"],
    [-3, -11, 1, 1, "#1e293b"],
    [3, -11, 1, 1, "#1e293b"],
  ]);

  return g;
}

/**
 * Mount the pixel-art rainy garden footer scene across the full width of `el`.
 */
export function mountRainyScene(
  ctx: MountContext,
  el: Element,
  zIndex: number,
  instanceIndex: number
): Cleanup {
  const restorePos = ctx.ensurePositioned(el);
  const wrapper = ctx.doc.createElement("div");
  wrapper.className = ctx.reducedMotion
    ? "sns-rain-scene sns-rain-scene-overlay sns-still"
    : "sns-rain-scene sns-rain-scene-overlay";
  wrapper.setAttribute("aria-hidden", "true");
  wrapper.style.zIndex = String(zIndex);

  const svg = createSvgEl(ctx.doc, "svg", {
    class: "sns-rain-scene-svg",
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

    const rng = ctx.createRng(`rain-scene:${instanceIndex}`);
    const layout = buildRainySceneLayout(width, rng);

    svg.setAttribute("viewBox", `0 0 ${layout.width} ${layout.height}`);
    svg.style.height = `${layout.height}px`;

    while (svg.firstChild) svg.removeChild(svg.firstChild);

    // Draw props behind the front cobblestone lip
    const propsLayer = createSvgEl(ctx.doc, "g");
    for (const prop of layout.props) {
      if (prop.kind === "lamp") {
        propsLayer.appendChild(drawStreetlamp(ctx.doc, prop.x, layout.groundY + 2, prop.scale, prop.far));
      } else if (prop.kind === "umbrella") {
        propsLayer.appendChild(
          drawUmbrella(ctx.doc, prop.x, layout.groundY + 2, prop.scale, prop.variant, prop.far)
        );
      } else if (prop.kind === "fern") {
        propsLayer.appendChild(drawWetFern(ctx.doc, prop.x, layout.groundY + 2, prop.scale, prop.far));
      } else if (prop.kind === "frog") {
        propsLayer.appendChild(
          drawFrogOnLilyPad(ctx.doc, prop.x, layout.groundY + 2, prop.scale, prop.far)
        );
      } else {
        propsLayer.appendChild(drawWetBush(ctx.doc, prop.x, layout.groundY + 2, prop.scale, prop.far));
      }
    }
    svg.appendChild(propsLayer);

    // Wet slate cobblestone ground strip
    const groundLayer = createSvgEl(ctx.doc, "g");
    groundLayer.appendChild(
      createSvgEl(ctx.doc, "rect", {
        x: 0,
        y: layout.groundY,
        width: layout.width,
        height: layout.height - layout.groundY,
        fill: "#334155",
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
            fill: "#475569",
          })
        );
        groundLayer.appendChild(
          createSvgEl(ctx.doc, "rect", {
            x: step.x,
            y: layout.groundY - step.h,
            width: step.w,
            height: 2,
            fill: "#64748b",
          })
        );
      }
    }

    // Dark base edge
    groundLayer.appendChild(
      createSvgEl(ctx.doc, "rect", {
        x: 0,
        y: layout.height - 6,
        width: layout.width,
        height: 6,
        fill: "#1e293b",
      })
    );

    // Shimmering puddles with animated concentric ripple rings
    for (const puddle of layout.puddles) {
      const py = layout.groundY + 6;
      groundLayer.appendChild(
        createSvgEl(ctx.doc, "rect", {
          x: puddle.x,
          y: py,
          width: puddle.w,
          height: 6,
          fill: "#0ea5e9",
          opacity: "0.72",
        })
      );
      groundLayer.appendChild(
        createSvgEl(ctx.doc, "rect", {
          x: puddle.x + 4,
          y: py + 2,
          width: Math.max(8, puddle.w - 8),
          height: 2,
          fill: "#7dd3fc",
          opacity: "0.8",
        })
      );

      const ripple = createSvgEl(ctx.doc, "ellipse", {
        class: "sns-rain-puddle-ripple",
        cx: puddle.x + puddle.w / 2,
        cy: py + 3,
        rx: 7,
        ry: 2,
        fill: "none",
        stroke: "#e2e8f0",
        "stroke-width": "1",
      });
      ripple.style.setProperty("--sns-rain-dur", `${puddle.duration.toFixed(2)}s`);
      ripple.style.setProperty("--sns-rain-delay", `${puddle.delay.toFixed(2)}s`);
      groundLayer.appendChild(ripple);
    }

    svg.appendChild(groundLayer);
  };

  const stopResize = ctx.observeResize(el, render);

  return () => {
    stopResize();
    wrapper.remove();
    restorePos();
  };
}
