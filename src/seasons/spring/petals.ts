import type { Cleanup, MountContext } from "../../core/types";

interface Petal {
  x: number;
  y: number;
  depth: 0 | 1 | 2;
  size: number;
  speedY: number;
  drift: number;
  phase: number;
  rot: number;
  rotSpeed: number;
  flipSpeed: number;
  alpha: number;
  color: string;
}

const PETAL_COLORS = ["#fce7f3", "#fbcfe8", "#f9a8d4", "#f472b6", "#ffffff"];

/**
 * Mount a lightweight DPR-aware `<canvas>` overlay rendering gently drifting,
 * fluttering pink and white cherry blossom petals across the viewport.
 * Respects `ctx.reducedMotion`.
 */
export function mountFallingPetals(ctx: MountContext, zIndex: number): Cleanup {
  if (ctx.reducedMotion) {
    return () => {};
  }

  const container = ctx.doc.createElement("div");
  container.className = "sns-spr-petals";
  container.setAttribute("aria-hidden", "true");
  container.style.zIndex = String(Math.max(50, zIndex + 20));

  const canvas = ctx.doc.createElement("canvas");
  canvas.className = "sns-spr-petals-canvas";
  canvas.setAttribute("aria-hidden", "true");
  container.appendChild(canvas);
  ctx.doc.body.appendChild(container);

  const g = canvas.getContext("2d");
  if (!g) {
    container.remove();
    return () => {};
  }

  const rng = ctx.createRng("spring-petals");
  let width = 0;
  let height = 0;
  let petals: Petal[] = [];
  let rafId = 0;
  let lastTime = 0;
  let stopped = false;

  const makePetal = (startAtTop: boolean): Petal => {
    const roll = rng();
    const depth: 0 | 1 | 2 = roll < 0.4 ? 0 : roll < 0.78 ? 1 : 2;
    const size = depth === 0 ? 3.2 : depth === 1 ? 4.4 : 5.6;
    const speedY =
      depth === 0 ? 22 + rng() * 16 : depth === 1 ? 34 + rng() * 22 : 48 + rng() * 26;
    const alpha =
      depth === 0 ? 0.56 + rng() * 0.22 : depth === 1 ? 0.74 + rng() * 0.18 : 0.86 + rng() * 0.12;

    return {
      x: rng() * width,
      y: startAtTop ? -12 - rng() * 28 : rng() * height,
      depth,
      size,
      speedY,
      drift: 16 + depth * 7 + rng() * 14,
      phase: rng() * Math.PI * 2,
      rot: rng() * Math.PI * 2,
      rotSpeed: (rng() - 0.5) * 1.9,
      flipSpeed: 1.4 + rng() * 1.6,
      alpha,
      color: PETAL_COLORS[Math.floor(rng() * PETAL_COLORS.length)],
    };
  };

  const resize = () => {
    const dpr = Math.min(ctx.win.devicePixelRatio || 1, 2);
    width = ctx.win.innerWidth || 1024;
    height = ctx.win.innerHeight || 768;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    g.setTransform(dpr, 0, 0, dpr, 0, 0);

    const desired = Math.max(40, Math.min(110, Math.round((width * height) / 13500)));
    if (petals.length < desired) {
      while (petals.length < desired) petals.push(makePetal(false));
    } else if (petals.length > desired) {
      petals = petals.slice(0, desired);
    }
  };

  resize();
  ctx.win.addEventListener("resize", resize, { passive: true });

  const tick = (now: number) => {
    if (stopped) return;
    if (lastTime === 0) lastTime = now;
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;

    const wind = Math.sin(now * 0.00038) * 18 + Math.sin(now * 0.00085) * 7;

    g.clearRect(0, 0, width, height);
    for (let i = 0; i < petals.length; i++) {
      const p = petals[i];
      p.y += p.speedY * dt;
      p.phase += dt * (1.1 + p.depth * 0.28);
      p.rot += p.rotSpeed * dt;
      p.x += (Math.sin(p.phase) * p.drift + wind * (0.35 + p.depth * 0.35)) * dt;

      if (p.y > height + 16) {
        petals[i] = makePetal(true);
        continue;
      }
      if (p.x < -16) p.x = width + 16;
      else if (p.x > width + 16) p.x = -16;

      const flutter = 0.48 + 0.52 * Math.abs(Math.sin(p.phase * p.flipSpeed));

      g.save();
      g.globalAlpha = p.alpha;
      g.translate(p.x, p.y);
      g.rotate(p.rot);
      g.scale(1, flutter);

      // Soft notched sakura petal silhouette
      g.fillStyle = p.color;
      g.beginPath();
      g.ellipse(0, 0, p.size, p.size * 0.62, 0, 0, Math.PI * 2);
      g.fill();

      // Delicate bright center tip highlight
      g.fillStyle = "rgba(255, 255, 255, 0.55)";
      g.beginPath();
      g.arc(p.size * 0.25, -p.size * 0.1, p.size * 0.24, 0, Math.PI * 2);
      g.fill();

      g.restore();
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
