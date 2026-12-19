import type { Cleanup, MountContext } from "../../core/types";

interface Flake {
  x: number;
  y: number;
  depth: 0 | 1 | 2;
  radius: number;
  speedY: number;
  drift: number;
  phase: number;
  alpha: number;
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
 * Mount a lightweight fixed canvas overlay rendering realistic white round
 * snowflakes mixed with crisp pixel snowflakes falling smoothly from top to
 * bottom across the entire viewport.
 */
export function mountSnowfall(ctx: MountContext, zIndex: number): Cleanup {
  if (ctx.reducedMotion) {
    return () => {};
  }

  const container = ctx.doc.createElement("div");
  container.className = "sns-snowfall";
  container.setAttribute("aria-hidden", "true");
  // Float above backgrounds/cards cleanly while never blocking clicks
  container.style.zIndex = String(Math.max(50, zIndex + 20));

  const canvas = ctx.doc.createElement("canvas");
  canvas.className = "sns-snowfall-canvas";
  canvas.setAttribute("aria-hidden", "true");
  container.appendChild(canvas);
  ctx.doc.body.appendChild(container);

  const g = canvas.getContext("2d");
  if (!g) {
    container.remove();
    return () => {};
  }

  const rng = ctx.createRng("snowfall");
  let width = 0;
  let height = 0;
  let flakes: Flake[] = [];
  let rafId = 0;
  let lastTime = 0;
  let stopped = false;

  const makeFlake = (startAtTop: boolean): Flake => {
    const roll = rng();
    const depth: 0 | 1 | 2 = roll < 0.42 ? 0 : roll < 0.8 ? 1 : 2;
    const radius = depth === 0 ? 1.5 : depth === 1 ? 2.4 : 3.6;
    const speedY =
      depth === 0 ? 28 + rng() * 20 : depth === 1 ? 46 + rng() * 28 : 68 + rng() * 34;
    const alpha =
      depth === 0 ? 0.5 + rng() * 0.25 : depth === 1 ? 0.72 + rng() * 0.22 : 0.88 + rng() * 0.12;
    // Mix real soft round flakes (65%) with crisp pixel flakes (35%)
    const shape: Flake["shape"] = rng() < 0.65 ? "round" : "pixel";

    return {
      x: rng() * width,
      y: startAtTop ? -10 - rng() * 24 : rng() * height,
      depth,
      radius,
      speedY,
      drift: 12 + depth * 6 + rng() * 14,
      phase: rng() * Math.PI * 2,
      alpha,
      shape,
    };
  };

  const resize = () => {
    const dpr = Math.min(ctx.win.devicePixelRatio || 1, 2);
    width = ctx.win.innerWidth || 1024;
    height = ctx.win.innerHeight || 768;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    g.setTransform(dpr, 0, 0, dpr, 0, 0);

    const desired = Math.max(55, Math.min(150, Math.round((width * height) / 10000)));
    if (flakes.length < desired) {
      while (flakes.length < desired) flakes.push(makeFlake(false));
    } else if (flakes.length > desired) {
      flakes = flakes.slice(0, desired);
    }
  };

  resize();
  ctx.win.addEventListener("resize", resize, { passive: true });

  const tick = (now: number) => {
    if (stopped) return;
    if (lastTime === 0) lastTime = now;
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;

    // Gentle organic breeze from side to side
    const wind = Math.sin(now * 0.00032) * 16 + Math.sin(now * 0.00078) * 6;
    const lightBg = isLightBackground(ctx.win, ctx.doc);

    g.clearRect(0, 0, width, height);
    for (let i = 0; i < flakes.length; i++) {
      const f = flakes[i];
      f.y += f.speedY * dt;
      f.phase += dt * (0.9 + f.depth * 0.25);
      f.x += (Math.sin(f.phase) * f.drift + wind * (0.35 + f.depth * 0.35)) * dt;

      if (f.y > height + 12) {
        flakes[i] = makeFlake(true);
        continue;
      }
      if (f.x < -12) f.x = width + 12;
      else if (f.x > width + 12) f.x = -12;

      const fill = lightBg
        ? `rgba(186, 220, 250, ${Math.min(1, f.alpha + 0.1).toFixed(2)})`
        : `rgba(255, 255, 255, ${f.alpha.toFixed(2)})`;

      if (f.shape === "round") {
        g.beginPath();
        g.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
        g.fillStyle = fill;
        g.fill();
      } else {
        const size = Math.max(2, Math.round(f.radius * 1.4));
        g.fillStyle = fill;
        g.fillRect(Math.round(f.x), Math.round(f.y), size, size);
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
