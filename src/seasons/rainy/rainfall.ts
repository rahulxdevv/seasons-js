import type { Cleanup, MountContext } from "../../core/types";

interface RainStreak {
  x: number;
  y: number;
  length: number;
  speedY: number;
  speedX: number;
  alpha: number;
  width: number;
  tint: string;
}

interface SplashRing {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  life: number;
  maxLife: number;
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
 * Mount a lightweight DPR-aware fixed `<canvas>` overlay rendering angled
 * falling pixel rain streaks with tiny expanding puddle splash rings near
 * the bottom edge of the viewport.
 */
export function mountRainfall(ctx: MountContext, zIndex: number): Cleanup {
  if (ctx.reducedMotion) {
    return () => {};
  }

  const container = ctx.doc.createElement("div");
  container.className = "sns-rain-rainfall";
  container.setAttribute("aria-hidden", "true");
  container.style.zIndex = String(Math.max(50, zIndex + 20));

  const canvas = ctx.doc.createElement("canvas");
  canvas.className = "sns-rain-rainfall-canvas";
  canvas.setAttribute("aria-hidden", "true");
  container.appendChild(canvas);
  ctx.doc.body.appendChild(container);

  const g = canvas.getContext("2d");
  if (!g) {
    container.remove();
    return () => {};
  }

  const rng = ctx.createRng("rain-rainfall");
  let width = 0;
  let height = 0;
  let streaks: RainStreak[] = [];
  const splashes: SplashRing[] = [];
  let rafId = 0;
  let lastTime = 0;
  let stopped = false;

  const tintsDark = ["125,211,252", "56,189,248", "226,232,240", "94,234,212"];
  const tintsLight = ["14,165,233", "51,65,85", "71,85,105", "56,189,248"];

  const makeStreak = (startAtTop: boolean): RainStreak => {
    const depth = rng();
    const speedY = 340 + depth * 320;
    const speedX = -58 - depth * 46;
    const length = 10 + depth * 14;
    const alpha = 0.24 + depth * 0.42;
    const idx = Math.floor(rng() * tintsDark.length);

    return {
      x: rng() * (width + 120),
      y: startAtTop ? -length - rng() * 60 : rng() * height,
      length,
      speedY,
      speedX,
      alpha,
      width: depth > 0.7 ? 2 : 1.5,
      tint: String(idx),
    };
  };

  const resize = () => {
    const dpr = Math.min(ctx.win.devicePixelRatio || 1, 2);
    width = ctx.win.innerWidth || 1024;
    height = ctx.win.innerHeight || 768;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    g.setTransform(dpr, 0, 0, dpr, 0, 0);

    const desired = Math.max(48, Math.min(130, Math.round((width * height) / 11500)));
    if (streaks.length < desired) {
      while (streaks.length < desired) streaks.push(makeStreak(false));
    } else if (streaks.length > desired) {
      streaks = streaks.slice(0, desired);
    }
  };

  resize();
  ctx.win.addEventListener("resize", resize, { passive: true });

  const tick = (now: number) => {
    if (stopped) return;
    if (lastTime === 0) lastTime = now;
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;

    const lightBg = isLightBackground(ctx.win, ctx.doc);
    const palette = lightBg ? tintsLight : tintsDark;
    const floorBand = height - 8;

    g.clearRect(0, 0, width, height);

    // Draw angled falling rain streaks
    for (let i = 0; i < streaks.length; i++) {
      const s = streaks[i];
      s.x += s.speedX * dt;
      s.y += s.speedY * dt;

      if (s.y >= floorBand) {
        if (splashes.length < 28 && rng() < 0.42) {
          splashes.push({
            x: s.x,
            y: height - 4 - rng() * 14,
            radius: 1.5,
            maxRadius: 6 + rng() * 6,
            life: 0,
            maxLife: 0.36 + rng() * 0.24,
          });
        }
        streaks[i] = makeStreak(true);
        continue;
      }

      if (s.x < -40) {
        s.x = width + 40 + rng() * 60;
      }

      const rgb = palette[Number(s.tint) % palette.length];
      g.strokeStyle = `rgba(${rgb},${s.alpha.toFixed(2)})`;
      g.lineWidth = s.width;
      g.beginPath();
      g.moveTo(Math.round(s.x), Math.round(s.y));
      g.lineTo(
        Math.round(s.x - (s.speedX / s.speedY) * s.length),
        Math.round(s.y - s.length)
      );
      g.stroke();
    }

    // Draw tiny expanding puddle splash rings near the bottom edge
    for (let i = splashes.length - 1; i >= 0; i--) {
      const sp = splashes[i];
      sp.life += dt;
      if (sp.life >= sp.maxLife) {
        splashes.splice(i, 1);
        continue;
      }
      const t = sp.life / sp.maxLife;
      const r = sp.radius + (sp.maxRadius - sp.radius) * t;
      const alpha = (1 - t) * (lightBg ? 0.48 : 0.55);
      const rgb = lightBg ? "14,165,233" : "125,211,252";
      g.strokeStyle = `rgba(${rgb},${alpha.toFixed(2)})`;
      g.lineWidth = 1.2;
      g.beginPath();
      g.ellipse(Math.round(sp.x), Math.round(sp.y), r, r * 0.32, 0, 0, Math.PI * 2);
      g.stroke();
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
