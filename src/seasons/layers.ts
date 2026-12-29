import { mountContour } from "./contour";
import type { MountContext, NormalizedOptions, Season } from "../core/types";
import { mergeUniqueElements, normalizeEffectToken } from "../core/utils";
import { effectsBySeason, palettes, type Theme, type NewTheme, type Feature } from "./catalog";
import { drawFeature } from "./features";
import { landscape } from "./landscape";
import { pixels, type Brush } from "./pixels";

type Paint = (b: Brush, time: number, rng: () => number) => void;

function targets(ctx: MountContext, options: NormalizedOptions, name: string) {
  const token = normalizeEffectToken(name);
  return mergeUniqueElements(
    ctx.resolveTargets(options.targets[name]),
    token === name ? [] : ctx.resolveTargets(options.targets[token]),
    ctx.getDataAttributeTargets(token),
  );
}

const placements: Record<string, string> = {
  icicles: "top:100%;height:26px",
  lights: "top:100%;height:28px",
  santaHat: "top:-18px;left:auto;right:-8px;width:32px;height:32px",
  scene: "top:auto;bottom:0;height:min(100%,100px)",
  particles: "position:fixed",
};

// One low-resolution surface per target, shared by all selected feature sprites.
function mountLayer(
  ctx: MountContext,
  options: NormalizedOptions,
  host: Element,
  key: string,
  index: number,
  paint: Paint,
  animated = true,
) {
  const canvas = ctx.doc.createElement("canvas");
  canvas.className = "sns-pixels sns-" + normalizeEffectToken(key);
  canvas.setAttribute("aria-hidden", "true");
  canvas.style.cssText =
    "position:absolute;top:0;left:0;width:100%;height:100%;pointer-events:none!important;user-select:none;image-rendering:pixelated;" +
    "z-index:" +
    options.zIndex +
    ";" +
    (placements[key] ?? "border-radius:inherit");
  if (key === "edgeNature" && host === ctx.doc.body) canvas.style.position = "fixed";
  if (canvas.style.position !== "fixed") ctx.ensurePositioned(host);
  host.appendChild(canvas);
  ctx.addCleanup(() => canvas.remove());
  const c = canvas.getContext("2d");
  if (!c) return;
  let frame = 0,
    last = -Infinity,
    visible = true,
    disposed = false;
  const salt = key + ":" + index;
  const draw = (time: number) => {
    c.clearRect(0, 0, canvas.width, canvas.height);
    paint(pixels(c, canvas.width, canvas.height), time, ctx.createRng(salt));
  };
  ctx.observeResize(canvas, (rect) => {
    const size =
      key === "showcase" || key === "landscape"
        ? Math.max(1, Math.min(3, Math.floor(rect.width / 150), Math.floor(rect.height / 85)))
        : 2;
    canvas.width = Math.max(1, Math.round(rect.width / size));
    canvas.height = Math.max(1, Math.round(rect.height / size));
    draw(1);
  });
  if (!animated || ctx.reducedMotion || !ctx.win.requestAnimationFrame) return;
  const tick = (ms: number) => {
    if (disposed || !visible) return;
    if (ms - last >= 65) {
      draw(1 + ms / 1000);
      last = ms;
    }
    frame = ctx.win.requestAnimationFrame(tick);
  };
  frame = ctx.win.requestAnimationFrame(tick);
  if (typeof IntersectionObserver !== "undefined") {
    const observer = new IntersectionObserver(([entry]) => {
      if (disposed || !entry || visible === entry.isIntersecting) return;
      visible = entry.isIntersecting;
      if (visible) frame = ctx.win.requestAnimationFrame(tick);
      else ctx.win.cancelAnimationFrame(frame);
    });
    observer.observe(canvas);
    ctx.addCleanup(() => observer.disconnect());
  }
  ctx.addCleanup(() => {
    disposed = true;
    visible = false;
    ctx.win.cancelAnimationFrame(frame);
  });
}

export function mountFeatures(ctx: MountContext, options: NormalizedOptions, theme: Theme) {
  targets(ctx, options, "landscape").forEach((el, i) =>
    mountLayer(ctx, options, el, "landscape", i, (b, _, rng) => landscape(b, theme, rng), false),
  );
  const groups = new Map<Element, Feature[]>();
  for (const effect of effectsBySeason[theme]) {
    for (const el of targets(ctx, options, effect)) {
      const list = groups.get(el) ?? [];
      list.push(effect);
      groups.set(el, list);
    }
  }
  let index = 0;
  for (const [el, effects] of groups) {
    const id = index++;
    // Paint the foreground after the buildings, water and fields.
    const back: Feature[] = ["oceanWaves", "village", "savanna", "goldenFields"];
    effects.sort((a, b) => Number(back.includes(b)) - Number(back.includes(a)));
    mountLayer(ctx, options, el, "showcase", id, (brush, time) => {
      for (const effect of effects)
        drawFeature(brush, effect, time, ctx.createRng(effect + ":" + id));
    });
  }
}

const slots = [
  "lights",
  "scene",
  "icicles",
  "frost",
  "frozen",
  "santaHat",
  "sparkles",
  "edgeNature",
  "particles",
] as const;
type Slot = (typeof slots)[number];

function paintSlot(theme: NewTheme, slot: Slot, options: NormalizedOptions): Paint {
  const palette = palettes[theme];
  const lights = options.raw.lightColors?.length ? options.lightColors : palette;
  const emblem = (
    {
      "new-year": "clock",
      diwali: "diya",
      "lunar-new-year": "lantern",
      dry: "kite",
      "pre-winter": "crane",
    } as const
  )[theme];
  return (b, t, rng) => {
    const { w, h, c, box, sprite, glow, star } = b;
    const [main, accent, gold] = palette;
    switch (slot) {
      case "scene":
        landscape(b, theme, rng);
        drawFeature(
          b,
          (
            {
              "new-year": "midnightClock",
              dry: "savanna",
              "pre-winter": "goldenFields",
              diwali: "diyas",
              "lunar-new-year": "lionDance",
            } as const
          )[theme],
          t,
          rng,
        );
        break;
      case "lights": {
        // Span the full row with complete, evenly suspended arcs.
        const inset = Math.min(10, w * 0.13);
        const span = w - 2 * inset;
        const arcs = Math.max(1, Math.round(span / 92));
        const sag = (x: number) => {
          const u = (((x - inset) * arcs) / span) % 1;
          return 4 * u * (1 - u) * Math.min(4, span / 14);
        };
        for (let x = Math.ceil(inset); x <= w - inset; x++) box(x, sag(x), 1, 1, "#72647d");
        const count = Math.max(1, Math.round(span / 15));
        for (let i = 0; i < count; i++) {
          const x = inset + ((i + 0.5) * span) / count,
            y = sag(x);
          const color = lights[i % lights.length];
          const pulse = 0.5 + 0.5 * Math.sin(t * (1 + rng()) + rng() * 6);
          box(x - 1, y + 1, 3, 2, "#554555");
          c.globalAlpha = 0.32 + 0.22 * pulse;
          glow(x, y + 5, 6 + pulse * 2, color);
          c.globalAlpha = 1;
          box(x - 1, y + 3, 3, 4, color);
          box(x - 2, y + 4, 5, 2, color);
          box(x - 1, y + 4, 1, 1, "w");
        }
        break;
      }
      case "icicles": {
        const count = Math.max(1, Math.floor(w / 17));
        for (let i = 0; i < count; i++) {
          const x = ((i + 0.5) * w) / count;
          const len = 2 + Math.round(rng() * 4);
          const drift = Math.sin(t * 1.35 + rng() * 6) * 1.25;
          for (let j = 0; j < len; j++) box(x + (drift * j) / len, j, 1, 1, gold);
          const u = x + drift;
          box(u - 1, len, 3, 1, accent);
          box(u - 2, len + 1, 5, 3, main);
          box(u - 1, len + 4, 3, 1, accent);
          box(u, len + 5, 1, 1, gold);
          box(u - 1, len + 1, 1, 2, "w");
          box(u, len + 2, 1, 2, gold);
        }
        break;
      }
      case "edgeNature":
      case "frost":
        for (const x of [0, w - 1])
          for (const y of [0, h - 1]) {
            const size = slot === "frost" ? 6 : Math.min(30, w / 5);
            for (let i = 0; i < size; i++) {
              const u = x ? x - i : i,
                v = y ? y - i : i;
              box(u, y ? y - 1 : y, 1, 2, main);
              box(x ? x - 1 : x, v, 2, 1, accent);
              if (i % 4 === 0) star(u, v, gold, 1);
            }
            if (slot === "edgeNature") sprite(emblem, x ? x - 19 : 4, y ? y - 19 : 4);
          }
        break;
      case "frozen":
        c.globalAlpha = 0.09;
        box(0, 0, w, h, main);
        const sweep = ((t * 0.12) % 1) * 2 * (w + h) - h;
        for (let y = 0; y < h; y++) {
          box(sweep - y * 0.6, y, Math.max(4, w * 0.09), 1, "w");
          box(sweep - y * 0.6 - 4, y, 1, 1, gold);
        }
        c.globalAlpha = 1;
        break;
      case "santaHat":
        sprite(emblem, 1, 0);
        break;
      case "sparkles":
        for (let i = 0; i < w / 12; i++)
          star(
            rng() * w,
            rng() > 0.5 ? 3 : h - 4,
            palette[i % 3],
            Math.round(1 + Math.sin(i + t * 3)),
          );
        break;
      case "particles":
        for (let i = 0; i < Math.min(90, w / 6); i++) {
          const x = rng() * w + Math.sin(i + t) * 5,
            y = (rng() * h + t * (4 + rng() * 10)) % h;
          if (theme === "new-year") box(x, y, 1 + Math.abs(Math.sin(i + t * 3)), 3, palette[i % 3]);
          else if (theme === "dry") box((x + t * 7) % w, h - y, 2, 1, palette[i % 3]);
          else if (theme === "pre-winter") box(x, y, 1, 2, gold);
          else star(x, theme === "diwali" ? h - y : y, palette[i % 3], i % 2);
        }
        break;
    }
  };
}

export function createTheme(name: NewTheme): Season {
  return {
    name,
    mount(ctx, options) {
      targets(ctx, options, "snowCap").forEach((host, i) =>
        mountContour(ctx, host, name, i, options.zIndex),
      );
      for (const slot of slots) {
        const hosts =
          slot === "particles"
            ? options.snowfall || options.raw.particles
              ? [ctx.doc.body]
              : []
            : targets(ctx, options, slot);
        hosts.forEach((el, i) =>
          mountLayer(
            ctx,
            options,
            el,
            slot,
            i,
            paintSlot(name, slot, options),
            !["scene", "santaHat", "edgeNature", "frost"].includes(slot),
          ),
        );
      }
      mountFeatures(ctx, options, name);
      return () => {};
    },
  };
}
