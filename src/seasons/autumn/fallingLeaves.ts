import type { Cleanup, MountContext } from "../../core/types";

const LEAF_PALETTES = [
  { main: "#dc2626", shade: "#991b1b", hi: "#ef4444" },
  { main: "#ea580c", shade: "#c2410c", hi: "#fb923c" },
  { main: "#f97316", shade: "#ea580c", hi: "#fbbf24" },
  { main: "#f59e0b", shade: "#d97706", hi: "#fde68a" },
  { main: "#b91c1c", shade: "#7f1d1d", hi: "#f97316" },
];

interface FallingLeaf {
  x: number;
  y: number;
  size: number;
  speedY: number;
  drift: number;
  phase: number;
  rotation: number;
  rotSpeed: number;
  alpha: number;
  palette: (typeof LEAF_PALETTES)[number];
  shape: "maple" | "oval";
}

/**
 * Mount a lightweight DPR-aware `<canvas>` overlay rendering tumbling, rotating
 * pixel-art autumn leaves drifting gently across the viewport.
 * Respects `ctx.reducedMotion`.
 */
export function mountFallingLeaves(ctx: MountContext, zIndex: number): Cleanup {
  if (ctx.reducedMotion) {
    return () => {};
  }

  const container = ctx.doc.createElement("div");
  container.className = "sns-aut-falling-leaves";
  container.setAttribute("aria-hidden", "true");
  container.style.zIndex = String(Math.max(50, zIndex + 20));

  const canvas = ctx.doc.createElement("canvas");
  canvas.className = "sns-aut-falling-leaves-canvas";
  canvas.setAttribute("aria-hidden", "true");
  container.appendChild(canvas);
  ctx.doc.body.appendChild(container);

  const g = canvas.getContext("2d");
  if (!g) {
    container.remove();
    return () => {};
  }

  const rng = ctx.createRng("aut-falling-leaves");
  let width = 0;
  let height = 0;
  let leaves: FallingLeaf[] = [];
  let rafId = 0;
  let lastTime = 0;
  let stopped = false;

  const makeLeaf = (startAtTop: boolean): FallingLeaf => {
    const size = 2 + Math.floor(rng() * 3); // pixel scale unit (2, 3, or 4)
    const palette = LEAF_PALETTES[Math.floor(rng() * LEAF_PALETTES.length)];
    return {
      x: rng() * width,
      y: startAtTop ? -16 - rng() * 32 : rng() * height,
      size,
      speedY: 28 + rng() * 34 + (size - 2) * 8,
      drift: 18 + rng() * 24,
      phase: rng() * Math.PI * 2,
      rotation: rng() * Math.PI * 2,
      rotSpeed: (rng() < 0.5 ? -1 : 1) * (0.6 + rng() * 1.1),
      alpha: 0.72 + rng() * 0.25,
      palette,
      shape: rng() < 0.55 ? "maple" : "oval",
    };
  };

  const resize = () => {
    const dpr = Math.min(ctx.win.devicePixelRatio || 1, 2);
    width = ctx.win.innerWidth || 1024;
    height = ctx.win.innerHeight || 768;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    g.setTransform(dpr, 0, 0, dpr, 0, 0);

    const desired = Math.max(24, Math.min(70, Math.round((width * height) / 22000)));
    if (leaves.length < desired) {
      while (leaves.length < desired) leaves.push(makeLeaf(false));
    } else if (leaves.length > desired) {
      leaves = leaves.slice(0, desired);
    }
  };

  resize();
  ctx.win.addEventListener("resize", resize, { passive: true });

  const drawLeaf = (leaf: FallingLeaf) => {
    const s = leaf.size;
    g.save();
    g.translate(leaf.x, leaf.y);
    g.rotate(leaf.rotation);
    g.globalAlpha = leaf.alpha;
    // Slight horizontal tumble squeeze for organic 3D flutter feel
    const wobble = 0.55 + 0.45 * Math.abs(Math.cos(leaf.phase * 1.3));
    g.scale(wobble, 1);

    if (leaf.shape === "maple") {
      g.fillStyle = leaf.palette.main;
      g.fillRect(-s * 1.5, -s * 0.5, s * 3, s);
      g.fillRect(-s * 0.5, -s * 1.5, s, s * 3);
      g.fillStyle = leaf.palette.hi;
      g.fillRect(-s * 0.5, -s * 1.5, s, s * 0.7);
      g.fillStyle = leaf.palette.shade;
      g.fillRect(-s * 0.5, s * 0.8, s * 0.6, s * 0.8);
    } else {
      g.fillStyle = leaf.palette.main;
      g.fillRect(-s, -s, s * 2, s * 2);
      g.fillStyle = leaf.palette.hi;
      g.fillRect(-s, -s, s, s);
      g.fillStyle = leaf.palette.shade;
      g.fillRect(0, s, s * 0.6, s * 0.8);
    }

    g.restore();
  };

  const tick = (now: number) => {
    if (stopped) return;
    if (lastTime === 0) lastTime = now;
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;

    const wind = Math.sin(now * 0.00038) * 22 + Math.sin(now * 0.0009) * 8;

    g.clearRect(0, 0, width, height);
    for (let i = 0; i < leaves.length; i++) {
      const leaf = leaves[i];
      leaf.y += leaf.speedY * dt;
      leaf.phase += dt * 1.3;
      leaf.rotation += leaf.rotSpeed * dt;
      leaf.x += (Math.sin(leaf.phase) * leaf.drift + wind * 0.55) * dt;

      if (leaf.y > height + 20) {
        leaves[i] = makeLeaf(true);
        continue;
      }
      if (leaf.x < -20) leaf.x = width + 20;
      else if (leaf.x > width + 20) leaf.x = -20;

      drawLeaf(leaf);
    }

    rafId = ctx.win.requestAnimationFrame(tick);
  };

  rafId = ctx.win.requestAnimationFrame(tick);

  return () => {
    stopped = true;
    ctx.win.cancelAnimationFrame(rafId);
    ctx.win.removeEventListener("resize", resize);
    container.remove();
  };
}
