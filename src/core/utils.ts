import { hashSeed } from "./random";
import type { NormalizedOptions, SeasonsOptions, TargetInput } from "./types";

export const SVG_NS = "http://www.w3.org/2000/svg";

export const DEFAULT_LIGHT_COLORS = ["#ff4d4d", "#ffd23f", "#3ddc84", "#4da3ff"];
export const DEFAULT_Z_INDEX = 10;
export const DEFAULT_SEED = 42;

/**
 * Normalize user-facing options with safe defaults.
 */
export function normalizeOptions(options: SeasonsOptions = {}): NormalizedOptions {
  const lightColors =
    Array.isArray(options.lightColors) && options.lightColors.length > 0
      ? options.lightColors.filter((c): c is string => typeof c === "string" && c.trim().length > 0)
      : [...DEFAULT_LIGHT_COLORS];

  const zIndex =
    typeof options.zIndex === "number" && Number.isFinite(options.zIndex)
      ? Math.round(options.zIndex)
      : DEFAULT_Z_INDEX;

  return {
    season: typeof options.season === "string" && options.season.trim()
      ? options.season.trim().toLowerCase()
      : "winter",
    targets: options.targets ? { ...options.targets } : {},
    snowfall: Boolean(options.snowfall),
    lightColors: lightColors.length > 0 ? lightColors : [...DEFAULT_LIGHT_COLORS],
    zIndex,
    seed: hashSeed(options.seed ?? DEFAULT_SEED),
    useDataAttributes: options.useDataAttributes !== false,
    root: options.root,
    raw: options,
  };
}

/**
 * Canonicalize effect names so `snow-cap`, `snowCap`, and `snow_cap` all match.
 */
export function normalizeEffectToken(token: string): string {
  return token
    .trim()
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .toLowerCase()
    .replace(/[\s_]+/g, "-");
}

/**
 * Parse a `data-seasons="..."` attribute value into canonical effect tokens.
 */
export function parseDataSeasonsAttr(value: string | null | undefined): string[] {
  if (!value) return [];
  const seen = new Set<string>();
  const out: string[] = [];
  for (const part of value.split(/[\s,]+/)) {
    const token = normalizeEffectToken(part);
    if (token && !seen.has(token)) {
      seen.add(token);
      out.push(token);
    }
  }
  return out;
}

/**
 * Resolve selectors, single Elements, arrays, or NodeLists into unique Elements.
 */
export function resolveTargets(root: ParentNode, input: TargetInput): Element[] {
  if (!input) return [];
  const seen = new Set<Element>();
  const result: Element[] = [];

  const push = (el: Element | null | undefined) => {
    if (el && !seen.has(el)) {
      seen.add(el);
      result.push(el);
    }
  };

  if (typeof input === "string") {
    const trimmed = input.trim();
    if (!trimmed) return [];
    root.querySelectorAll(trimmed).forEach(push);
    return result;
  }

  if (typeof Element !== "undefined" && input instanceof Element) {
    push(input);
    return result;
  }

  if (Array.isArray(input)) {
    for (const item of input) {
      if (typeof item === "string") {
        const trimmed = item.trim();
        if (trimmed) root.querySelectorAll(trimmed).forEach(push);
      } else {
        push(item);
      }
    }
    return result;
  }

  // ArrayLike<Element> (NodeList / HTMLCollection)
  if ("length" in input) {
    for (let i = 0; i < input.length; i++) {
      push(input[i]);
    }
  }
  return result;
}

/**
 * Find elements carrying `data-seasons` containing the requested effect token.
 */
export function findDataAttributeTargets(root: ParentNode, token: string): Element[] {
  const canonical = normalizeEffectToken(token);
  const found: Element[] = [];
  const nodes = root.querySelectorAll("[data-seasons]");
  nodes.forEach((el) => {
    const tokens = parseDataSeasonsAttr(el.getAttribute("data-seasons"));
    if (tokens.includes(canonical)) {
      found.push(el);
    }
  });
  return found;
}

/**
 * Deduplicate two Element lists while preserving order.
 */
export function mergeUniqueElements(...groups: Element[][]): Element[] {
  const seen = new Set<Element>();
  const out: Element[] = [];
  for (const group of groups) {
    for (const el of group) {
      if (!seen.has(el)) {
        seen.add(el);
        out.push(el);
      }
    }
  }
  return out;
}

/**
 * Create an SVG element with attributes.
 */
export function createSvgEl<K extends keyof SVGElementTagNameMap>(
  doc: Document,
  tag: K,
  attrs: Record<string, string | number> = {}
): SVGElementTagNameMap[K] {
  const el = doc.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    el.setAttribute(k, String(v));
  }
  return el;
}

/**
 * Parse a CSS pixel value safely (`"16px"` -> `16`, `"9999px"` -> `9999`).
 */
export function parsePx(value: string | null | undefined, fallback = 0): number {
  if (!value) return fallback;
  const num = parseFloat(value);
  return Number.isFinite(num) && num >= 0 ? num : fallback;
}

/**
 * Clamp a number between `min` and `max`.
 */
export function clamp(val: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, val));
}
