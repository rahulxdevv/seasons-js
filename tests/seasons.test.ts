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

  it("mounts and cleanly unmounts all built-in seasons plus shared extras", () => {
    const cases = [
      {
        season: "spring",
        expectedSelectors: [
          ".sns-spr-petal-cap",
          ".sns-spr-lights",
          ".sns-spr-flower-crown",
          ".sns-spr-sparkles",
          ".sns-spr-vines",
          ".sns-spr-blossoms",
          ".sns-spr-dewy",
          ".sns-spr-edge-nature",
          ".sns-spr-scene",
        ],
      },
      {
        season: "summer",
        expectedSelectors: [
          ".sns-sum-wave-cap",
          ".sns-sum-lights",
          ".sns-sum-sun-hat",
          ".sns-sum-sparkles",
          ".sns-sum-bunting",
          ".sns-sum-sun-glow",
          ".sns-sum-sunny",
          ".sns-sum-edge-nature",
          ".sns-sum-scene",
        ],
      },
      {
        season: "autumn",
        expectedSelectors: [
          ".sns-aut-leaf-cap",
          ".sns-aut-lights",
          ".sns-aut-pumpkin",
          ".sns-aut-sparkles",
          ".sns-aut-garland",
          ".sns-aut-warmth",
          ".sns-aut-amber",
          ".sns-aut-edge-nature",
          ".sns-aut-scene",
        ],
      },
      {
        season: "halloween",
        expectedSelectors: [
          ".sns-hal-goo-cap",
          ".sns-hal-lights",
          ".sns-hal-witch-hat",
          ".sns-hal-sparkles",
          ".sns-hal-cobwebs",
          ".sns-hal-web-corners",
          ".sns-hal-spooky-glass",
          ".sns-hal-edge-nature",
          ".sns-hal-scene",
        ],
      },
      {
        season: "christmas",
        expectedSelectors: [
          ".sns-xmas-candy-cap",
          ".sns-xmas-lights",
          ".sns-xmas-santa-hat",
          ".sns-xmas-sparkles",
          ".sns-xmas-ornaments",
          ".sns-xmas-holly",
          ".sns-xmas-festive",
          ".sns-xmas-edge-nature",
          ".sns-xmas-scene",
        ],
      },
      {
        season: "rainy",
        expectedSelectors: [
          ".sns-rain-ripple-cap",
          ".sns-rain-lights",
          ".sns-rain-umbrella",
          ".sns-rain-sparkles",
          ".sns-rain-drops",
          ".sns-rain-mist",
          ".sns-rain-wet",
          ".sns-rain-edge-nature",
          ".sns-rain-scene",
        ],
      },
    ];

    for (const c of cases) {
      document.body.innerHTML = `
        <nav class="navbar" data-seasons="lights">
          <span class="brand">seasons</span>
        </nav>
        <section class="hero"></section>
        <div class="card" data-seasons="icicles frost frozen border-glow ribbon"></div>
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

      const inst = seasons.start({
        season: c.season,
        targets: {
          snowCap: ".navbar",
          santaHat: ".brand",
          sparkles: ".hero",
          edgeNature: "body",
          scene: "footer",
        },
        zIndex: 12,
      });

      expect(inst.active).toBe(true);
      expect(inst.season).toBe(c.season);
      expect(document.head.querySelectorAll("style[data-seasons-style]").length).toBe(1);

      for (const sel of [...c.expectedSelectors, ".sns-border-glow", ".sns-ribbon"]) {
        const nodes = document.querySelectorAll(sel);
        expect(nodes.length, `${c.season} missing ${sel}`).toBeGreaterThanOrEqual(1);
        nodes.forEach((n) => expect(n.getAttribute("aria-hidden")).toBe("true"));
      }

      inst.stop();
      expect(inst.active).toBe(false);
      expect(document.head.querySelectorAll("style[data-seasons-style]").length).toBe(0);
      for (const sel of [...c.expectedSelectors, ".sns-border-glow", ".sns-ribbon"]) {
        expect(document.querySelectorAll(sel).length, `${c.season} leaked ${sel}`).toBe(0);
      }
      expect((nav as HTMLElement).style.position).toBe("");
    }
  });
});
