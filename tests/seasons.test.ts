import { describe, expect, it, vi, afterEach } from "vitest";
import {
  seasons,
  registerSeason,
  createSeededRandom,
  normalizeOptions,
  parseDataSeasonsAttr,
  buildIciclesLayout,
  buildSceneLayout,
  buildSnowCapPath,
  buildStringLightsLayout,
  DEFAULT_LIGHT_COLORS,
  type Season,
} from "../src";

afterEach(() => {
  document.body.innerHTML = "";
  document.head.querySelectorAll("style[data-seasons-style]").forEach((el) => el.remove());
  vi.restoreAllMocks();
});

describe("option parsing & normalization", () => {
  it("applies defaults when called with no arguments", () => {
    const opts = normalizeOptions();
    expect(opts.season).toBe("winter");
    expect(opts.snowfall).toBe(false);
    expect(opts.lightColors).toEqual(DEFAULT_LIGHT_COLORS);
    expect(opts.zIndex).toBe(10);
    expect(opts.useDataAttributes).toBe(true);
  });

  it("normalizes empty lightColors back to defaults and lowercases season name", () => {
    const opts = normalizeOptions({
      season: "  WINTER ",
      lightColors: [],
      zIndex: 25.4,
      snowfall: true,
    });
    expect(opts.season).toBe("winter");
    expect(opts.lightColors).toEqual(DEFAULT_LIGHT_COLORS);
    expect(opts.zIndex).toBe(25);
    expect(opts.snowfall).toBe(true);
  });

  it("parses data-seasons tokens with deduplication and kebab normalization", () => {
    expect(parseDataSeasonsAttr("snow-cap lights snowCap, scene  SNOW_CAP")).toEqual([
      "snow-cap",
      "lights",
      "scene",
    ]);
    expect(parseDataSeasonsAttr("")).toEqual([]);
    expect(parseDataSeasonsAttr(null)).toEqual([]);
  });
});

describe("seeded random & deterministic layouts", () => {
  it("produces identical sequences for identical seeds", () => {
    const a = createSeededRandom(12345);
    const b = createSeededRandom(12345);
    const c = createSeededRandom(99999);
    const seqA = Array.from({ length: 6 }, () => a());
    const seqB = Array.from({ length: 6 }, () => b());
    const seqC = Array.from({ length: 6 }, () => c());
    expect(seqA).toEqual(seqB);
    expect(seqA).not.toEqual(seqC);
  });

  it("builds stable footer scene layouts containing props and ground steps", () => {
    const layoutA = buildSceneLayout(960, createSeededRandom(42));
    const layoutB = buildSceneLayout(960, createSeededRandom(42));
    expect(layoutA).toEqual(layoutB);
    expect(layoutA.props.length).toBeGreaterThanOrEqual(4);
    expect(layoutA.props.some((p) => p.kind === "snowman")).toBe(true);
    expect(layoutA.groundSteps.length).toBeGreaterThan(10);
  });

  it("calculates bulb count proportionally to width", () => {
    const narrow = buildStringLightsLayout(220, DEFAULT_LIGHT_COLORS, createSeededRandom(7));
    const wide = buildStringLightsLayout(980, DEFAULT_LIGHT_COLORS, createSeededRandom(7));
    expect(wide.bulbs.length).toBeGreaterThan(narrow.bulbs.length);
    expect(narrow.wirePath.startsWith("M ")).toBe(true);
    expect(wide.wirePath.startsWith("M ")).toBe(true);
  });

  it("builds a closed SVG snow cap path with top overhang and highlight", () => {
    const cap = buildSnowCapPath(240, 44, 22, 22, createSeededRandom(11));
    expect(cap.path.startsWith("M ")).toBe(true);
    expect(cap.path.endsWith("Z")).toBe(true);
    expect(cap.highlightPath.startsWith("M ")).toBe(true);
    expect(cap.overhangTop).toBeGreaterThan(0);
    expect(cap.viewHeight).toBeGreaterThan(cap.overhangTop);
  });

  it("builds deterministic icicle spike rows proportional to width", () => {
    const a = buildIciclesLayout(320, createSeededRandom(55));
    const b = buildIciclesLayout(320, createSeededRandom(55));
    expect(a).toEqual(b);
    expect(a.spikes.length).toBeGreaterThan(0);
  });
});

describe("lifecycle & cleanup", () => {
  it("mounts winter effects via selectors and data-seasons and cleans up completely on stop()", () => {
    document.body.innerHTML = `
      <nav class="navbar" data-seasons="lights">
        <span class="brand">seasons</span>
        <button class="active">Home</button>
      </nav>
      <section class="hero"></section>
      <div class="card" data-seasons="icicles frost frozen"></div>
      <footer></footer>
    `;

    const nav = document.querySelector(".navbar")!;
    const hero = document.querySelector(".hero")!;
    const card = document.querySelector(".card")!;
    const footer = document.querySelector("footer")!;
    for (const [el, w, h] of [
      [nav, 420, 48],
      [hero, 800, 220],
      [card, 320, 140],
      [footer, 900, 120],
    ] as const) {
      Object.defineProperty(el, "getBoundingClientRect", {
        value: () => ({ width: w, height: h, top: 0, left: 0, right: w, bottom: h }),
      });
    }

    const instance = seasons.start({
      season: "winter",
      targets: {
        snowCap: ".navbar",
        santaHat: ".brand",
        sparkles: ".hero",
        edgeNature: "body",
        scene: "footer",
      },
      zIndex: 12,
    });

    expect(instance.active).toBe(true);
    expect(document.head.querySelectorAll("style[data-seasons-style]").length).toBe(1);
    expect(nav.querySelectorAll(".sns-snow-cap").length).toBe(1);
    expect(nav.querySelectorAll(".sns-lights").length).toBe(1);
    expect(nav.querySelectorAll(".sns-santa-hat").length).toBe(1);
    expect(hero.querySelectorAll(".sns-sparkles").length).toBe(1);
    expect(card.querySelectorAll(".sns-icicles").length).toBe(1);
    expect(card.querySelectorAll(".sns-frost").length).toBe(1);
    expect(card.querySelectorAll(".sns-frozen").length).toBe(1);
    expect(document.body.querySelectorAll(".sns-edge-nature").length).toBe(1);
    expect(footer.querySelectorAll(".sns-scene").length).toBe(1);

    // Every decoration must be aria-hidden="true"
    document
      .querySelectorAll(
        ".sns-snow-cap, .sns-lights, .sns-scene, .sns-icicles, .sns-frost, .sns-frozen, .sns-santa-hat, .sns-sparkles, .sns-edge-nature"
      )
      .forEach((el) => {
        expect(el.getAttribute("aria-hidden")).toBe("true");
      });

    // Inline position promoted on static host element
    expect((nav as HTMLElement).style.position).toBe("relative");

    instance.stop();
    expect(instance.active).toBe(false);

    // Calling stop() twice is a safe no-op
    instance.stop();

    expect(document.head.querySelectorAll("style[data-seasons-style]").length).toBe(0);
    expect(
      document.querySelectorAll(
        ".sns-snow-cap, .sns-lights, .sns-scene, .sns-icicles, .sns-frost, .sns-frozen, .sns-santa-hat, .sns-sparkles, .sns-edge-nature"
      ).length
    ).toBe(0);
    expect((nav as HTMLElement).style.position).toBe("");
  });

  it("supports registering and stopping custom season plugins", () => {
    const cleanupSpy = vi.fn();
    const spring: Season = {
      name: "spring-test",
      mount(ctx) {
        ctx.injectStyles(".sns-petal { pointer-events: none; }");
        return cleanupSpy;
      },
    };

    registerSeason(spring);
    const inst = seasons.start({ season: "spring-test" });
    expect(inst.season).toBe("spring-test");
    expect(document.head.querySelector("style[data-seasons-style]")).not.toBeNull();

    inst.stop();
    expect(cleanupSpy).toHaveBeenCalledTimes(1);
    expect(document.head.querySelector("style[data-seasons-style]")).toBeNull();
  });

  it("throws a helpful error for unknown seasons", () => {
    expect(() => seasons.start({ season: "nonexistent-season" })).toThrow(/Unknown season/);
  });
});
