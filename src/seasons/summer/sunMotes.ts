import type { Cleanup, MountContext } from "../../core/types";

interface SunMote {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  drift: number;
  phase: number;
  alpha: number;
  color: string;
  kind: "mote" | "bokeh";
}

const MOTE_COLORS = [
  "254, 240, 138", // sunny yellow #fef08a
  "253, 224, 71",  // warm gold #fde047
  "251, 146, 60",  // sunset orange #fb923c
  "125, 211, 252", // light ocean blue #7dd3fc
];

/**
 * Mount a lightweight DPR-aware fixed `<canvas>` overlay rendering softly
 * floating golden sun motes & warm translucent summer bokeh bubbles drifting
 * gently upward and sideways across the viewport. Respects `ctx.reducedMotion`.
 */
export function mountSunMotes(ctx: MountContext, zIndex: number): Cleanup {
  if (ctx.reducedMotion) {
    return () => {};
  }

  const container = ctx.doc.createElement("div");
  container.className = "sns-sum-motes";
  container.setAttribute("aria-hidden", "true");
  container.style.zIndex = String(Math.max(50, zIndex + 20));

  const canvas = ctx.doc.createElement("canvas");
  canvas.className = "sns-sum-motes-canvas";
  canvas.setAttribute("aria-hidden", "true");
  container.appendChild(canvas);
  ctx.doc.body.appendChild(container);

  const g = canvas.getContext("2d");
  if (!g) {
    container.remove();
    return () => {};
  }

  const rng = ctx.createRng("sun-motes");
  let width = 0;
  let height = 0;
  let motes: SunMote[] = [];
  let rafId = 0;
  let lastTime = 0;
  let stopped = false;

  const makeMote = (startAtBottom: boolean): SunMote => {
    const isBokeh = rng() < 0.28;
    const radius = isBokeh ? 6 + rng() * 10 : 1.5 + rng() * 2.5;
    const speedY = isBokeh ? 10 + rng() * 12 : 16 + rng() * 20;
    const alpha = isBokeh ? 0.08 + rng() * 0.12 : 0.35 + rng() * 0.45;
    const color = MOTE_COLORS[Math.floor(rng() * (isBokeh ? 3 : MOTE_COLORS.length))];

    return {
      x: rng() * width,
      y: startAtBottom ? height + radius + rng() * 20 : rng() * height,
      radius,
      speedY,
      drift: 8 + rng() * 14,
      phase: rng() * Math.PI * 2,
      alpha,
      color,
      kind: isBokeh ? "bokeh" : "mote",
    };
  };

  const resize = () => {
    const dpr = Math.min(ctx.win.devicePixelRatio || 1, 2);
    width = ctx.win.innerWidth || 1024;
    height = ctx.win.innerHeight || 768;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    g.setTransform(dpr, 0, 0, dpr, 0, 0);

    const desired = Math.max(28, Math.min(72, Math.round((width * height) / 18000)));
    if (motes.length < desired) {
      while (motes.length < desired) motes.push(makeMote(false));
    } else if (motes.length > desired) {
      motes = motes.slice(0, desired);
    }
  };

  resize();
  ctx.win.addEventListener("resize", resize, { passive: true });

  const tick = (now: number) => {
    if (stopped) return;
    if (lastTime === 0) lastTime = now;
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;

    const breeze = Math.sin(now * 0.00028) * 10;

    g.clearRect(0, 0, width, height);
    for (let i = 0; i < motes.length; i++) {
      const m = motes[i];
      m.y -= m.speedY * dt;
      m.phase += dt * (0.65 + (m.kind === "bokeh" ? 0.15 : 0.35));
      m.x += (Math.sin(m.phase) * m.drift + breeze * (m.kind === "bokeh" ? 0.45 : 0.7)) * dt;

      if (m.y < -m.radius - 16) {
        motes[i] = makeMote(true);
        continue;
      }
      if (m.x < -m.radius - 16) m.x = width + m.radius + 16;
      else if (m.x > width + m.radius + 16) m.x = -m.radius - 16;

      const twinkle = 0.75 + 0.25 * Math.sin(m.phase * 1.4);
      const a = Math.min(1, m.alpha * twinkle);

      if (m.kind === "bokeh") {
        g.beginPath();
        g.arc(m.x, m.y, m.radius, 0, Math.PI * 2);
        g.fillStyle = `rgba(${m.color}, ${a.toFixed(3)})`;
        g.fill();
      } else {
        const size = Math.max(2, Math.round(m.radius * 1.5));
        g.fillStyle = `rgba(${m.color}, ${a.toFixed(3)})`;
        g.fillRect(Math.round(m.x), Math.round(m.y), size, size);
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
