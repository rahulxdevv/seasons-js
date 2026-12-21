import type { Cleanup, MountContext } from "../../core/types";

interface Bat {
  x: number;
  y: number;
  vx: number;
  baseY: number;
  amp: number;
  freq: number;
  phase: number;
  flapSpeed: number;
  scale: number;
  alpha: number;
}

interface Ember {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  phase: number;
  alpha: number;
}

const EMBER_COLORS = ["#f97316", "#a855f7", "#fb923c", "#84cc16"];

/**
 * Draw a crisp pixel-art bat silhouette with animated wing flap.
 */
function drawPixelBat(
  g: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale: number,
  flapUp: boolean,
  alpha: number
) {
  const s = Math.max(2, Math.round(scale * 2));
  const ox = Math.round(x);
  const oy = Math.round(y);
  g.fillStyle = `rgba(30, 27, 75, ${alpha.toFixed(2)})`;

  // Body & tiny ears
  g.fillRect(ox - s, oy, s * 2, s * 2);
  g.fillRect(ox - s, oy - s, Math.max(1, s * 0.5), s);
  g.fillRect(ox + s * 0.5, oy - s, Math.max(1, s * 0.5), s);

  if (flapUp) {
    // Wings raised
    g.fillRect(ox - s * 3, oy - s, s * 2, s * 2);
    g.fillRect(ox - s * 4, oy - s * 2, s, s * 2);
    g.fillRect(ox + s, oy - s, s * 2, s * 2);
    g.fillRect(ox + s * 3, oy - s * 2, s, s * 2);
  } else {
    // Wings dipped
    g.fillRect(ox - s * 3, oy + s * 0.5, s * 2, s * 2);
    g.fillRect(ox - s * 4, oy + s * 1.5, s, s * 1.5);
    g.fillRect(ox + s, oy + s * 0.5, s * 2, s * 2);
    g.fillRect(ox + s * 3, oy + s * 1.5, s, s * 1.5);
  }

  // Tiny glowing eyes
  g.fillStyle = `rgba(251, 146, 60, ${Math.min(1, alpha + 0.15).toFixed(2)})`;
  g.fillRect(ox - s * 0.5, oy + s * 0.5, Math.max(1, Math.floor(s * 0.4)), Math.max(1, Math.floor(s * 0.4)));
  g.fillRect(ox + s * 0.2, oy + s * 0.5, Math.max(1, Math.floor(s * 0.4)), Math.max(1, Math.floor(s * 0.4)));
}

/**
 * Mount a lightweight fixed DPR-aware canvas overlay rendering fluttering
 * pixel-art bats and glowing eerie purple/orange embers drifting across the viewport.
 */
export function mountHalloweenBats(ctx: MountContext, zIndex: number): Cleanup {
  if (ctx.reducedMotion) {
    return () => {};
  }

  const container = ctx.doc.createElement("div");
  container.className = "sns-hal-bats";
  container.setAttribute("aria-hidden", "true");
  container.style.zIndex = String(Math.max(50, zIndex + 20));

  const canvas = ctx.doc.createElement("canvas");
  canvas.className = "sns-hal-bats-canvas";
  canvas.setAttribute("aria-hidden", "true");
  container.appendChild(canvas);
  ctx.doc.body.appendChild(container);

  const g = canvas.getContext("2d");
  if (!g) {
    container.remove();
    return () => {};
  }

  const rng = ctx.createRng("hal-bats");
  let width = 0;
  let height = 0;
  let bats: Bat[] = [];
  let embers: Ember[] = [];
  let rafId = 0;
  let lastTime = 0;
  let stopped = false;

  const makeBat = (spawnFromEdge: boolean): Bat => {
    const dir = rng() > 0.5 ? 1 : -1;
    const baseY = 40 + rng() * Math.max(160, height * 0.65);
    const scale = 0.8 + rng() * 0.9;
    return {
      x: spawnFromEdge ? (dir > 0 ? -30 : width + 30) : rng() * width,
      y: baseY,
      vx: dir * (48 + rng() * 54),
      baseY,
      amp: 10 + rng() * 20,
      freq: 1.2 + rng() * 1.4,
      phase: rng() * Math.PI * 2,
      flapSpeed: 6.5 + rng() * 4.5,
      scale,
      alpha: 0.55 + rng() * 0.35,
    };
  };

  const makeEmber = (startAtBottom: boolean): Ember => ({
    x: rng() * width,
    y: startAtBottom ? height + 8 + rng() * 24 : rng() * height,
    vx: (rng() - 0.5) * 18,
    vy: -(16 + rng() * 28),
    size: rng() > 0.45 ? 3 : 2,
    color: EMBER_COLORS[Math.floor(rng() * EMBER_COLORS.length)],
    phase: rng() * Math.PI * 2,
    alpha: 0.35 + rng() * 0.55,
  });

  const resize = () => {
    const dpr = Math.min(ctx.win.devicePixelRatio || 1, 2);
    width = ctx.win.innerWidth || 1024;
    height = ctx.win.innerHeight || 768;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    g.setTransform(dpr, 0, 0, dpr, 0, 0);

    const desiredBats = Math.max(6, Math.min(18, Math.round(width / 120)));
    if (bats.length < desiredBats) {
      while (bats.length < desiredBats) bats.push(makeBat(false));
    } else if (bats.length > desiredBats) {
      bats = bats.slice(0, desiredBats);
    }

    const desiredEmbers = Math.max(24, Math.min(64, Math.round((width * height) / 22000)));
    if (embers.length < desiredEmbers) {
      while (embers.length < desiredEmbers) embers.push(makeEmber(false));
    } else if (embers.length > desiredEmbers) {
      embers = embers.slice(0, desiredEmbers);
    }
  };

  resize();
  ctx.win.addEventListener("resize", resize, { passive: true });

  const tick = (now: number) => {
    if (stopped) return;
    if (lastTime === 0) lastTime = now;
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;

    g.clearRect(0, 0, width, height);

    // Rising eerie purple/orange/slime embers
    for (let i = 0; i < embers.length; i++) {
      const e = embers[i];
      e.phase += dt * 1.8;
      e.x += (e.vx + Math.sin(e.phase) * 10) * dt;
      e.y += e.vy * dt;

      if (e.y < -12) {
        embers[i] = makeEmber(true);
        continue;
      }
      if (e.x < -12) e.x = width + 12;
      else if (e.x > width + 12) e.x = -12;

      const pulse = 0.65 + 0.35 * Math.sin(e.phase * 1.5);
      g.globalAlpha = e.alpha * pulse;
      g.fillStyle = e.color;
      g.fillRect(Math.round(e.x), Math.round(e.y), e.size, e.size);
    }

    g.globalAlpha = 1;

    // Fluttering pixel bats gliding across the night
    for (let i = 0; i < bats.length; i++) {
      const b = bats[i];
      b.x += b.vx * dt;
      b.phase += dt * b.freq;
      b.y = b.baseY + Math.sin(b.phase) * b.amp;

      if ((b.vx > 0 && b.x > width + 40) || (b.vx < 0 && b.x < -40)) {
        bats[i] = makeBat(true);
        continue;
      }

      const flapUp = Math.sin(now * 0.001 * b.flapSpeed + b.phase) > 0;
      drawPixelBat(g, b.x, b.y, b.scale, flapUp, b.alpha);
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
