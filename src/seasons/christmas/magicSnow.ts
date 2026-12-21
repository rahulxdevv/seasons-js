import type { Cleanup, MountContext } from "../../core/types";

interface MagicParticle {
  x: number;
  y: number;
  depth: 0 | 1 | 2;
  radius: number;
  speedY: number;
  drift: number;
  phase: number;
  twinklePhase: number;
  twinkleSpeed: number;
  alpha: number;
  kind: "snow" | "stardust";
  shape: "round" | "pixel";
}

function isLightBackground(win: Window, doc: Document): boolean {
  const theme = doc.documentElement.getAttribute("data-theme");
  if (theme === "light") return true;
  if (theme === "dark") return false;
  try {
    const bg = win.getComputedStyle(doc.body).backgroundColor;
    const m = /rgba?\((\d+),\s*(\d+),\s*(\d+)/.exec(bg);
    if (!m) return false;
    const luma = 0.299 * Number(m[1]) + 0.587 * Number(m[2]) + 0.114 * Number(m[3]);
    return luma > 180;
  } catch {
    return false;
  }
}

/**
 * Mount a lightweight DPR-aware canvas overlay mixing soft falling white
 * snowflakes with shimmering warm golden stardust drifting across the viewport.
 */
export function mountMagicSnow(ctx: MountContext, zIndex: number): Cleanup {
  if (ctx.reducedMotion) {
    return () => {};
  }

  const container = ctx.doc.createElement("div");
  container.className = "sns-xmas-magic-snow";
  container.setAttribute("aria-hidden", "true");
  container.style.zIndex = String(Math.max(50, zIndex + 20));

  const canvas = ctx.doc.createElement("canvas");
  canvas.className = "sns-xmas-magic-snow-canvas";
  canvas.setAttribute("aria-hidden", "true");
  container.appendChild(canvas);
  ctx.doc.body.appendChild(container);

  const g = canvas.getContext("2d");
  if (!g) {
    container.remove();
    return () => {};
  }

  const rng = ctx.createRng("xmas-magic-snow");
  let width = 0;
  let height = 0;
  let particles: MagicParticle[] = [];
  let rafId = 0;
  let lastTime = 0;
  let stopped = false;

  const makeParticle = (startAtTop: boolean): MagicParticle => {
    const roll = rng();
    const depth: 0 | 1 | 2 = roll < 0.42 ? 0 : roll < 0.8 ? 1 : 2;
    const isGold = rng() < 0.28;
    const radius = isGold
      ? depth === 0 ? 1.4 : depth === 1 ? 2.1 : 2.8
      : depth === 0 ? 1.5 : depth === 1 ? 2.4 : 3.5;
    const speedY = isGold
      ? 20 + depth * 12 + rng() * 14
      : depth === 0 ? 28 + rng() * 18 : depth === 1 ? 45 + rng() * 26 : 66 + rng() * 32;
    const alpha =
      depth === 0 ? 0.5 + rng() * 0.26 : depth === 1 ? 0.72 + rng() * 0.2 : 0.88 + rng() * 0.12;

    return {
      x: rng() * width,
      y: startAtTop ? -10 - rng() * 24 : rng() * height,
      depth,
      radius,
      speedY,
      drift: 12 + depth * 6 + rng() * 14,
      phase: rng() * Math.PI * 2,
      twinklePhase: rng() * Math.PI * 2,
      twinkleSpeed: 2.2 + rng() * 2.6,
      alpha,
      kind: isGold ? "stardust" : "snow",
      shape: rng() < 0.62 ? "round" : "pixel",
    };
  };

  const resize = () => {
    const dpr = Math.min(ctx.win.devicePixelRatio || 1, 2);
    width = ctx.win.innerWidth || 1024;
    height = ctx.win.innerHeight || 768;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    g.setTransform(dpr, 0, 0, dpr, 0, 0);

    const desired = Math.max(58, Math.min(155, Math.round((width * height) / 9800)));
    if (particles.length < desired) {
      while (particles.length < desired) particles.push(makeParticle(false));
    } else if (particles.length > desired) {
      particles = particles.slice(0, desired);
    }
  };

  resize();
  ctx.win.addEventListener("resize", resize, { passive: true });

  const tick = (now: number) => {
    if (stopped) return;
    if (lastTime === 0) lastTime = now;
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;

    const wind = Math.sin(now * 0.0003) * 15 + Math.sin(now * 0.00074) * 6;
    const lightBg = isLightBackground(ctx.win, ctx.doc);

    g.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.y += p.speedY * dt;
      p.phase += dt * (0.9 + p.depth * 0.25);
      p.twinklePhase += dt * p.twinkleSpeed;
      p.x += (Math.sin(p.phase) * p.drift + wind * (0.35 + p.depth * 0.35)) * dt;

      if (p.y > height + 12) {
        particles[i] = makeParticle(true);
        continue;
      }
      if (p.x < -12) p.x = width + 12;
      else if (p.x > width + 12) p.x = -12;

      if (p.kind === "stardust") {
        const shimmer = 0.55 + 0.45 * Math.sin(p.twinklePhase);
        const a = Math.min(1, p.alpha * shimmer);
        g.fillStyle = lightBg
          ? `rgba(202, 138, 4, ${a.toFixed(2)})`
          : `rgba(254, 240, 138, ${a.toFixed(2)})`;
        const cx = Math.round(p.x);
        const cy = Math.round(p.y);
        const r = Math.max(2, Math.round(p.radius));
        // Tiny 4-point shimmer cross
        g.fillRect(cx - r, cy, r * 2 + 1, 1);
        g.fillRect(cx, cy - r, 1, r * 2 + 1);
        g.fillStyle = lightBg
          ? `rgba(250, 204, 21, ${(a * 0.9).toFixed(2)})`
          : `rgba(255, 255, 255, ${(a * 0.95).toFixed(2)})`;
        g.fillRect(cx, cy, 1, 1);
      } else {
        const fill = lightBg
          ? `rgba(186, 220, 250, ${Math.min(1, p.alpha + 0.1).toFixed(2)})`
          : `rgba(255, 255, 255, ${p.alpha.toFixed(2)})`;

        if (p.shape === "round") {
          g.beginPath();
          g.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          g.fillStyle = fill;
          g.fill();
        } else {
          const size = Math.max(2, Math.round(p.radius * 1.4));
          g.fillStyle = fill;
          g.fillRect(Math.round(p.x), Math.round(p.y), size, size);
        }
      }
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
