import { builtins } from "../seasons/builtins";
import { mountSharedExtras } from "./extras";
import {
  createCleanupBag,
  ensurePositioned,
  injectScopedStyle,
  isBrowser,
  prefersReducedMotion,
} from "./lifecycle";
import { observeElementResize } from "./observer";
import { createSeededRandom, deriveSeed } from "./random";
import type {
  Cleanup,
  MountContext,
  Season,
  SeasonsInstance,
  SeasonsOptions,
} from "./types";
import {
  findDataAttributeTargets,
  normalizeOptions,
  resolveTargets,
} from "./utils";

// Keep the registry populated even when only start() or the React entry is bundled.
const registry = new Map<string, Season>(builtins.map(plugin => [plugin.name, plugin]));

/**
 * Register a season plugin so it can be started via `seasons.start({ season: name })`.
 */
export function registerSeason(season: Season): void {
  if (!season || typeof season.name !== "string" || !season.name.trim()) {
    throw new Error("[seasons] Season plugin must have a non-empty string `name`.");
  }
  if (typeof season.mount !== "function") {
    throw new Error(`[seasons] Season "${season.name}" must implement a \`mount\` function.`);
  }
  registry.set(season.name.trim().toLowerCase(), season);
}

/**
 * Look up a registered season plugin by name.
 */
export function getSeason(name: string): Season | undefined {
  return registry.get(name.trim().toLowerCase());
}

/**
 * List names of all registered season plugins.
 */
export function listSeasons(): string[] {
  return Array.from(registry.keys());
}

function createNoopInstance(seasonName: string): SeasonsInstance {
  return {
    season: seasonName,
    active: false,
    stop() {},
  };
}

/**
 * Start a season on the current document. SSR-safe: returns a no-op instance
 * when `window` or `document` is unavailable.
 */
export function start(rawOptions: SeasonsOptions = {}): SeasonsInstance {
  const options = normalizeOptions(rawOptions);
  if (!isBrowser()) {
    return createNoopInstance(options.season);
  }

  const plugin = getSeason(options.season);
  if (!plugin) {
    throw new Error(
      `[seasons] Unknown season "${options.season}". Registered seasons: ${
        listSeasons().join(", ") || "(none)"
      }`
    );
  }

  const doc = document;
  const win = window;
  const root: ParentNode = options.root ?? doc;
  const bag = createCleanupBag();
  let active = true;

  const ctx: MountContext = {
    doc,
    win,
    root,
    reducedMotion: prefersReducedMotion(win),
    injectStyles(css: string): Cleanup {
      const cleanup = injectScopedStyle(doc, css);
      bag.add(cleanup);
      return cleanup;
    },
    addCleanup(fn: Cleanup): void {
      bag.add(fn);
    },
    resolveTargets(input) {
      return resolveTargets(root, input);
    },
    getDataAttributeTargets(token: string) {
      if (!options.useDataAttributes) return [];
      return findDataAttributeTargets(root, token);
    },
    ensurePositioned(el: Element): Cleanup {
      const cleanup = ensurePositioned(win, el);
      bag.add(cleanup);
      return cleanup;
    },
    observeResize(el: Element, cb) {
      const cleanup = observeElementResize(win, el, cb);
      bag.add(cleanup);
      return cleanup;
    },
    createRng(salt?: string | number) {
      return createSeededRandom(
        salt === undefined ? options.seed : deriveSeed(options.seed, salt)
      );
    },
  };

  try {
    const pluginCleanup = plugin.mount(ctx, options);
    if (typeof pluginCleanup === "function") {
      bag.add(pluginCleanup);
    }
    bag.add(mountSharedExtras(ctx, options));
  } catch (err) {
    bag.flush();
    active = false;
    throw err;
  }

  return {
    season: plugin.name,
    get active() {
      return active;
    },
    stop() {
      if (!active) return;
      active = false;
      bag.flush();
    },
  };
}

export const seasons = {
  start,
  registerSeason,
  getSeason,
  listSeasons,
};
