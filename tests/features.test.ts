import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { effectsBySeason, normalizeEffectToken, seasons } from "../src";

const rect = vi.fn();
const request = vi.fn(() => 12);
const cancel = vi.fn();
beforeEach(() => {
  vi.stubGlobal("requestAnimationFrame", request);
  vi.stubGlobal("cancelAnimationFrame", cancel);
  vi.stubGlobal("matchMedia", () => ({ matches: false }));
  vi.spyOn(HTMLCanvasElement.prototype, "getBoundingClientRect").mockReturnValue(
    new DOMRect(0, 0, 520, 280),
  );
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue({
    fillRect: rect,
    clearRect: vi.fn(),
    save: vi.fn(),
    restore: vi.fn(),
    translate: vi.fn(),
    scale: vi.fn(),
    createRadialGradient: () => ({ addColorStop: vi.fn() }),
  } as unknown as CanvasRenderingContext2D);
  document.body.innerHTML = '<section id="stage"></section>';
});
afterEach(() => {
  document.body.replaceChildren();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  vi.clearAllMocks();
});

it("retains the original registrations and defaults without extra layers", () => {
  const original = ["winter", "spring", "summer", "autumn", "halloween", "christmas", "rainy"];
  expect(seasons.listSeasons().slice(0, 7)).toEqual(original);
  for (const season of original) {
    const instance = seasons.start({ season, targets: { snowCap: "#stage" } });
    expect(document.querySelector(".sns-pixels")).toBeNull();
    instance.stop();
  }
});

for (const [season, effects] of Object.entries(effectsBySeason)) {
  it(season + " draws each effect independently, deduplicates targets and stops", () => {
    const host = document.querySelector<HTMLElement>("#stage")!;
    for (const key of effects) {
      rect.mockClear();
      host.dataset.seasons = normalizeEffectToken(key);
      const instance = seasons.start({ season, targets: { [key]: host } });
      expect(host.children.length).toBe(1);
      expect(host.firstElementChild?.getAttribute("aria-hidden")).toBe("true");
      expect(rect, key).toHaveBeenCalled();
      instance.stop();
      instance.stop();
      expect(host.children.length).toBe(0);
      expect(host.style.position).toBe("");
    }
    expect(cancel).toHaveBeenCalledWith(12);
  });
}

it.each(["dry", "new-year", "pre-winter", "diwali", "lunar-new-year"])(
  "%s supports every shared slot and reduced motion",
  (season) => {
    vi.stubGlobal("matchMedia", () => ({ matches: true }));
    const host = document.querySelector<HTMLElement>("#stage")!;
    const tokens =
      "snow-cap lights scene icicles frost frozen santa-hat sparkles edge-nature landscape";
    host.dataset.seasons = tokens + " ribbon border-glow";
    const instance = seasons.start({ season, particles: true });
    for (const key of tokens.split(" "))
      expect(host.querySelector(".sns-" + key), key).toBeTruthy();
    expect(document.querySelector(".sns-particles")).toBeTruthy();
    expect(host.querySelector(".sns-ribbon")).toBeTruthy();
    expect(host.querySelector(".sns-border-glow")).toBeTruthy();
    expect(request).not.toHaveBeenCalled();
    instance.stop();
    expect(document.querySelector("canvas")).toBeNull();
    expect(host.children.length).toBe(0);
  },
);

it("respects attribute opt-out, shares feature layers and repeats seeded layouts", () => {
  vi.stubGlobal("matchMedia", () => ({ matches: true }));
  const host = document.querySelector<HTMLElement>("#stage")!;
  host.dataset.seasons = "landscape";
  function sample(seed: number) {
    rect.mockClear();
    const inst = seasons.start({
      seed,
      useDataAttributes: false,
      targets: { aurora: host, "arctic-fox": host },
    });
    expect(host.children.length).toBe(1);
    const calls = rect.mock.calls.slice(0, 200);
    inst.stop();
    return calls;
  }
  expect(sample(42)).toEqual(sample(42));
  expect(sample(42)).not.toEqual(sample(43));
});

it("fits caps to the host radius and redraws when the button resizes", () => {
  const host = document.querySelector<HTMLElement>("#stage")!;
  host.style.borderRadius = "999px";
  let width = 160;
  host.getBoundingClientRect = () => new DOMRect(0, 0, width, 40);
  const inst = seasons.start({ season: "diwali", targets: { snowCap: host } });
  const svg = host.querySelector("svg")!;
  const contour = () => svg.querySelector("path")!.getAttribute("d")!;
  const start = contour();
  expect(start).toMatch(/^M[0-9]+ [1-9]/);
  expect(start).toContain(" 0h2");
  expect(svg.style.width).toBe("160px");
  width = 220;
  host.style.borderRadius = "0px";
  window.dispatchEvent(new Event("resize"));
  expect(svg.style.width).toBe("220px");
  expect(contour()).toMatch(/^M0 0h2/);
  inst.stop();
  expect(host.children.length).toBe(0);
});

it.each(Object.keys(effectsBySeason))("adds a single opt-in crystal layer for %s", (season) => {
  vi.stubGlobal("matchMedia", () => ({ matches: true }));
  const host = document.createElement("button");
  host.textContent = "Explore";
  host.dataset.seasons = "crystal";
  document.body.appendChild(host);
  const original = seasons.start({ season, useDataAttributes: false });
  expect(host.childElementCount).toBe(0);
  original.stop();
  const inst = seasons.start({ season, targets: { crystal: host } });
  expect(host.querySelectorAll(".sns-crystal")).toHaveLength(1);
  expect(host.firstElementChild?.classList.contains("sns-still")).toBe(true);
  expect(host.firstElementChild?.getAttribute("aria-hidden")).toBe("true");
  inst.stop();
  expect(host.innerHTML).toBe("Explore");
  expect(host.style.position).toBe("");
});

it("keeps classic winter snow by default and layers drift snow only on request", () => {
  const host = document.querySelector<HTMLElement>("#stage")!;
  host.dataset.seasons = "snow-cap crystal";
  host.style.borderRadius = "20px";
  host.getBoundingClientRect = () => new DOMRect(0, 0, 190, 42);
  const classic = seasons.start();
  expect(host.querySelector(".sns-snow-cap-svg")).toBeTruthy();
  expect(host.querySelector(".sns-contour")).toBeNull();
  classic.stop();

  function drift(seed: number) {
    const instance = seasons.start({ snowCapStyle: "drift", seed });
    const cap = host.querySelector(".sns-contour")!;
    expect(cap.querySelectorAll("path").length).toBeGreaterThanOrEqual(4);
    expect(host.querySelectorAll(".sns-crystal")).toHaveLength(1);
    const html = cap.outerHTML;
    instance.stop();
    expect(host.children.length).toBe(0);
    return html;
  }
  expect(drift(42)).toBe(drift(42));
  expect(drift(42)).not.toBe(drift(43));
});
