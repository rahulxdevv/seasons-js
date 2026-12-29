import { palettes } from "../seasons/catalog";
import type { Cleanup, MountContext, NormalizedOptions } from "./types";
import { mergeUniqueElements } from "./utils";

interface SeasonExtraPalette {
  label: string;
  glowA: string;
  glowB: string;
  ribbonBg: string;
  ribbonText: string;
  trailColors: string[];
  trailShape: "circle" | "square" | "diamond" | "drop";
}

const SEASON_EXTRAS: Record<string, SeasonExtraPalette> = {
  ...Object.fromEntries(Object.entries(palettes).map(([name, [a,b,c]])=>[name,{
    label: name.replace(/-/g," ").toUpperCase(),
    glowA:a, glowB:c, ribbonBg:"linear-gradient(135deg,"+b+","+a+")",
    ribbonText:"#fff", trailColors:[a,b,c], trailShape:"diamond"
  }])),
  winter: {
    label: "WINTER",
    glowA: "#7dd3fc",
    glowB: "#e0f2fe",
    ribbonBg: "linear-gradient(135deg, #0284c7, #38bdf8)",
    ribbonText: "#f0f9ff",
    trailColors: ["#ffffff", "#bae6fd", "#7dd3fc", "#e0f2fe"],
    trailShape: "diamond",
  },
  spring: {
    label: "SPRING",
    glowA: "#f472b6",
    glowB: "#86efac",
    ribbonBg: "linear-gradient(135deg, #db2777, #f472b6)",
    ribbonText: "#fdf2f8",
    trailColors: ["#fbcfe8", "#f9a8d4", "#f472b6", "#fef08a"],
    trailShape: "circle",
  },
  summer: {
    label: "SUMMER",
    glowA: "#facc15",
    glowB: "#2dd4bf",
    ribbonBg: "linear-gradient(135deg, #ea580c, #facc15)",
    ribbonText: "#0f172a",
    trailColors: ["#fde047", "#fb923c", "#2dd4bf", "#fb7185"],
    trailShape: "circle",
  },
  autumn: {
    label: "AUTUMN",
    glowA: "#f97316",
    glowB: "#f59e0b",
    ribbonBg: "linear-gradient(135deg, #b91c1c, #ea580c)",
    ribbonText: "#fff7ed",
    trailColors: ["#dc2626", "#ea580c", "#f59e0b", "#fde68a"],
    trailShape: "square",
  },
  halloween: {
    label: "SPOOKY",
    glowA: "#a855f7",
    glowB: "#f97316",
    ribbonBg: "linear-gradient(135deg, #6b21a8, #ea580c)",
    ribbonText: "#faf5ff",
    trailColors: ["#f97316", "#a855f7", "#84cc16", "#fde047"],
    trailShape: "diamond",
  },
  christmas: {
    label: "FESTIVE",
    glowA: "#ef4444",
    glowB: "#facc15",
    ribbonBg: "linear-gradient(135deg, #b91c1c, #15803d)",
    ribbonText: "#fef9c3",
    trailColors: ["#ef4444", "#facc15", "#22c55e", "#ffffff"],
    trailShape: "diamond",
  },
  rainy: {
    label: "RAINY",
    glowA: "#38bdf8",
    glowB: "#5eead4",
    ribbonBg: "linear-gradient(135deg, #0369a1, #0f766e)",
    ribbonText: "#e0f2fe",
    trailColors: ["#7dd3fc", "#38bdf8", "#5eead4", "#e2e8f0"],
    trailShape: "drop",
  },
};

function getPalette(season: string): SeasonExtraPalette {
  return SEASON_EXTRAS[season] ?? SEASON_EXTRAS.winter;
}

export const EXTRAS_CSS = `
.sns-crystal {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  overflow: hidden;
  pointer-events: none !important;
  user-select: none;
  box-shadow:
    inset 0 1px 0 #ffffff98,
    inset 0 -1px 0 var(--sns-cut),
    inset 0 0 0 1px var(--sns-cut),
    inset 0 -4px 7px var(--sns-tint);
  background:
    linear-gradient(155deg, #ffffff36 0 22%, transparent 23%) top left / 46px 24px,
    linear-gradient(325deg, var(--sns-cut) 0 22%, transparent 23%) bottom right / 44px 24px,
    linear-gradient(180deg, var(--sns-tint), transparent 12px) top / 100% 14px,
    linear-gradient(0deg, var(--sns-tint), transparent 9px) bottom / 100% 10px;
  background-repeat: no-repeat;
}
.sns-crystal::before, .sns-crystal::after {
  content: "";
  position: absolute;
  pointer-events: none;
}
.sns-crystal::before {
  inset: 0;
  border-radius: inherit;
  background:
    conic-gradient(from 18deg at 0 0, transparent 37deg, #ffffff32 38deg 52deg, transparent 53deg) top left / 27px 15px,
    conic-gradient(from 196deg at 100% 100%, transparent 34deg, #ffffff30 35deg 50deg, transparent 51deg) bottom right / 29px 17px,
    linear-gradient(120deg, transparent 40%, #ffffff60 41% 50%, transparent 51%) 5px 2px / 18px 6px,
    linear-gradient(115deg, transparent 33%, var(--sns-cut) 34% 44%, transparent 45%) right 5px bottom 2px / 24px 6px,
    linear-gradient(90deg, transparent, #ffffff60, transparent) 15% 2px / 31% 1px,
    linear-gradient(90deg, transparent, var(--sns-cut), transparent) 85% calc(100% - 2px) / 32% 1px;
  background-repeat: no-repeat;
}
.sns-crystal::after {
  inset: 0;
  background: linear-gradient(112deg, transparent 39%, #ffffff12 42%, #ffffff50 48%, transparent 51%, #ffffff29 54%, transparent 57%);
  mask-image: linear-gradient(180deg, black, #0002 10px, #0002 calc(100% - 10px), black);
  transform: translateX(-115%);
}
@media (prefers-reduced-motion: no-preference) {
  :is(:hover,:focus-visible) > .sns-crystal:not(.sns-still)::after {
    animation: sns-crystal-glint .72s ease-out both;
  }
}
@keyframes sns-crystal-glint {
  to { transform: translateX(115%); }
}

.sns-border-glow,
.sns-ribbon,
.sns-cursor-trail {
  pointer-events: none !important;
  user-select: none;
  -webkit-user-select: none;
}

.sns-border-glow {
  position: absolute;
  inset: -1px;
  border-radius: inherit;
  border: 1.5px solid transparent;
  background: linear-gradient(
      125deg,
      var(--sns-glow-a, #7dd3fc),
      transparent 40%,
      transparent 60%,
      var(--sns-glow-b, #e0f2fe)
    )
    border-box;
  -webkit-mask: linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  opacity: 0.72;
  animation: sns-extra-glow 3.4s ease-in-out infinite;
}

.sns-still .sns-border-glow {
  animation: none !important;
  opacity: 0.55;
}

@keyframes sns-extra-glow {
  0%, 100% { opacity: 0.42; }
  50% { opacity: 0.95; }
}

.sns-ribbon-wrap {
  position: absolute;
  top: 0;
  right: 0;
  width: 78px;
  height: 78px;
  overflow: hidden;
  border-top-right-radius: inherit;
  pointer-events: none !important;
}

.sns-ribbon {
  position: absolute;
  top: 14px;
  right: -24px;
  width: 98px;
  padding: 3px 0;
  text-align: center;
  font-family: ui-sans-serif, system-ui, -apple-system, sans-serif;
  font-size: 9px;
  font-weight: 800;
  letter-spacing: 0.12em;
  line-height: 1.25;
  text-transform: uppercase;
  transform: rotate(45deg);
  box-shadow: 0 2px 6px rgba(2, 6, 23, 0.35);
}

.sns-cursor-trail {
  position: fixed;
  inset: 0;
  overflow: hidden;
  line-height: 0;
}

.sns-cursor-trail-canvas {
  display: block;
  width: 100%;
  height: 100%;
}

@media (prefers-reduced-motion: reduce) {
  .sns-border-glow {
    animation: none !important;
  }
}
`.trim();

/**
 * Mount a subtle animated seasonal border glow around a target element.
 */
export function mountBorderGlow(
  ctx: MountContext,
  el: Element,
  season: string,
  zIndex: number
): Cleanup {
  const palette = getPalette(season);
  const restorePos = ctx.ensurePositioned(el);
  const glow = ctx.doc.createElement("div");
  glow.className = ctx.reducedMotion ? "sns-border-glow sns-still" : "sns-border-glow";
  glow.setAttribute("aria-hidden", "true");
  glow.style.zIndex = String(zIndex);
  glow.style.setProperty("--sns-glow-a", palette.glowA);
  glow.style.setProperty("--sns-glow-b", palette.glowB);
  el.appendChild(glow);

  return () => {
    glow.remove();
    restorePos();
  };
}

/**
 * Mount a crisp corner diagonal ribbon badge tinted for the active season.
 */
export function mountRibbon(
  ctx: MountContext,
  el: Element,
  season: string,
  zIndex: number,
  labelOverride?: string
): Cleanup {
  const palette = getPalette(season);
  const restorePos = ctx.ensurePositioned(el);
  const wrap = ctx.doc.createElement("div");
  wrap.className = "sns-ribbon-wrap";
  wrap.setAttribute("aria-hidden", "true");
  wrap.style.zIndex = String(zIndex + 2);

  const ribbon = ctx.doc.createElement("span");
  ribbon.className = "sns-ribbon";
  ribbon.setAttribute("aria-hidden", "true");
  ribbon.textContent = labelOverride || palette.label;
  ribbon.style.background = palette.ribbonBg;
  ribbon.style.color = palette.ribbonText;

  wrap.appendChild(ribbon);
  el.appendChild(wrap);

  return () => {
    wrap.remove();
    restorePos();
  };
}

interface TrailParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  maxLife: number;
  color: string;
  rot: number;
  vRot: number;
}

/**
 * Mount a lightweight interactive pointer particle trail canvas overlay
 * adapted to the active season. Respects `prefers-reduced-motion: reduce`.
 */
export function mountCursorTrail(
  ctx: MountContext,
  season: string,
  zIndex: number
): Cleanup {
  if (ctx.reducedMotion) return () => {};
  const palette = getPalette(season);

  const wrap = ctx.doc.createElement("div");
  wrap.className = "sns-cursor-trail";
  wrap.setAttribute("aria-hidden", "true");
  wrap.style.zIndex = String(Math.max(60, zIndex + 25));

  const canvas = ctx.doc.createElement("canvas");
  canvas.className = "sns-cursor-trail-canvas";
  canvas.setAttribute("aria-hidden", "true");
  wrap.appendChild(canvas);
  ctx.doc.body.appendChild(wrap);

  const g = canvas.getContext("2d");
  if (!g) {
    wrap.remove();
    return () => {};
  }

  let width = 0;
  let height = 0;
  let particles: TrailParticle[] = [];
  let rafId = 0;
  let lastSpawn = 0;
  let lastTime = 0;
  let stopped = false;

  const resize = () => {
    const dpr = Math.min(ctx.win.devicePixelRatio || 1, 2);
    width = ctx.win.innerWidth || 1024;
    height = ctx.win.innerHeight || 768;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  const onMove = (e: PointerEvent) => {
    const now = performance.now();
    if (now - lastSpawn < 24) return;
    lastSpawn = now;
    const count = particles.length > 90 ? 1 : 2;
    for (let i = 0; i < count; i++) {
      const color = palette.trailColors[Math.floor(Math.random() * palette.trailColors.length)];
      particles.push({
        x: e.clientX + (Math.random() - 0.5) * 10,
        y: e.clientY + (Math.random() - 0.5) * 10,
        vx: (Math.random() - 0.5) * 34,
        vy: palette.trailShape === "drop" ? 28 + Math.random() * 24 : -12 + Math.random() * 32,
        size: 2.8 + Math.random() * 3.4,
        life: 0,
        maxLife: 0.45 + Math.random() * 0.45,
        color,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 5,
      });
    }
    if (particles.length > 140) {
      particles = particles.slice(particles.length - 140);
    }
  };

  resize();
  ctx.win.addEventListener("resize", resize, { passive: true });
  ctx.win.addEventListener("pointermove", onMove, { passive: true });

  const tick = (now: number) => {
    if (stopped) return;
    if (lastTime === 0) lastTime = now;
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;

    g.clearRect(0, 0, width, height);
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.life += dt;
      if (p.life >= p.maxLife) {
        particles.splice(i, 1);
        continue;
      }
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.rot += p.vRot * dt;
      const alpha = 1 - p.life / p.maxLife;
      const s = p.size * (0.5 + 0.5 * alpha);

      g.save();
      g.globalAlpha = Math.max(0, alpha);
      g.fillStyle = p.color;
      g.translate(p.x, p.y);
      g.rotate(p.rot);

      if (palette.trailShape === "circle") {
        g.beginPath();
        g.arc(0, 0, s * 0.6, 0, Math.PI * 2);
        g.fill();
      } else if (palette.trailShape === "diamond") {
        g.beginPath();
        g.moveTo(0, -s);
        g.lineTo(s * 0.7, 0);
        g.lineTo(0, s);
        g.lineTo(-s * 0.7, 0);
        g.closePath();
        g.fill();
      } else if (palette.trailShape === "drop") {
        g.fillRect(-1, -s, 2, s * 2);
      } else {
        g.fillRect(-s * 0.6, -s * 0.6, s * 1.2, s * 1.2);
      }
      g.restore();
    }

    rafId = ctx.win.requestAnimationFrame(tick);
  };

  rafId = ctx.win.requestAnimationFrame(tick);

  return () => {
    stopped = true;
    ctx.win.cancelAnimationFrame(rafId);
    ctx.win.removeEventListener("resize", resize);
    ctx.win.removeEventListener("pointermove", onMove);
    wrap.remove();
  };
}

/**
 * Mount shared extra effects (`borderGlow`, `ribbon`, `cursorTrail`, `crystal`) for any season.
 */
export function mountSharedExtras(
  ctx: MountContext,
  options: NormalizedOptions
): Cleanup {
  const cleanups: Cleanup[] = [];

  const glowTargets = mergeUniqueElements(
    ctx.resolveTargets(options.targets.borderGlow ?? options.targets["border-glow"]),
    ctx.getDataAttributeTargets("border-glow")
  );
  const ribbonTargets = mergeUniqueElements(
    ctx.resolveTargets(options.targets.ribbon),
    ctx.getDataAttributeTargets("ribbon")
  );
  const crystals = mergeUniqueElements(
    ctx.resolveTargets(options.targets.crystal),
    ctx.getDataAttributeTargets("crystal")
  );
  const wantsTrail = Boolean(options.raw.cursorTrail);

  if (glowTargets.length > 0 || ribbonTargets.length > 0 || crystals.length > 0 || wantsTrail) {
    cleanups.push(ctx.injectStyles(EXTRAS_CSS));
  }

  for (const el of crystals) {
    const { glowA, glowB } = getPalette(options.season);
    ctx.ensurePositioned(el);
    const surface = ctx.doc.createElement("span");
    surface.className = ctx.reducedMotion ? "sns-crystal sns-still" : "sns-crystal";
    surface.setAttribute("aria-hidden", "true");
    surface.style.zIndex = String(options.zIndex);
    surface.style.setProperty("--sns-cut", glowA + "66");
    surface.style.setProperty("--sns-tint", glowB + "25");
    el.appendChild(surface);
    cleanups.push(() => surface.remove());
  }

  glowTargets.forEach((el) => {
    cleanups.push(mountBorderGlow(ctx, el, options.season, options.zIndex));
  });

  const labelOverride =
    typeof options.raw.ribbonText === "string" && options.raw.ribbonText.trim()
      ? options.raw.ribbonText.trim()
      : undefined;

  ribbonTargets.forEach((el) => {
    cleanups.push(mountRibbon(ctx, el, options.season, options.zIndex, labelOverride));
  });

  if (wantsTrail) {
    cleanups.push(mountCursorTrail(ctx, options.season, options.zIndex));
  }

  return () => {
    for (let i = cleanups.length - 1; i >= 0; i--) {
      cleanups[i]();
    }
  };
}
