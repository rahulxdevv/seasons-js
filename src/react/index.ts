import { useEffect, useRef } from "react";
import { seasons } from "../index";
import type { SeasonsInstance, SeasonsOptions } from "../core/types";

export interface SeasonsProps extends SeasonsOptions {
  /** Toggle decorations on/off without unmounting (defaults to `true`). */
  enabled?: boolean;
}

/**
 * React hook that mounts a season on mount and cleans it up cleanly on unmount
 * or when options change. SSR-safe (runs inside `useEffect`).
 */
export function useSeasons(options: SeasonsOptions = {}, enabled = true): void {
  const optionsRef = useRef<SeasonsOptions>(options);
  optionsRef.current = options;

  const key = JSON.stringify({
    season: options.season ?? "winter",
    snowfall: Boolean(options.snowfall),
    snowCapStyle: options.snowCapStyle,
    zIndex: options.zIndex ?? 10,
    seed: options.seed ?? 42,
    useDataAttributes: options.useDataAttributes !== false,
    lightColors: options.lightColors ?? null,
    particles: options.particles,
    cursorTrail: options.cursorTrail,
    ribbonText: options.ribbonText,
    targets: Object.entries(options.targets ?? {}).map(([key, value]) => [
      key, Array.isArray(value) ? value.filter(item => typeof item === "string")
        : typeof value === "string" ? value : undefined,
    ]),
  });

  useEffect(() => {
    if (!enabled) return;
    let instance: SeasonsInstance | undefined;
    try {
      instance = seasons.start(optionsRef.current);
    } catch (err) {
      if (typeof console !== "undefined" && console.warn) {
        console.warn("[seasons/react]", err);
      }
      return;
    }
    return () => {
      instance?.stop();
    };
  }, [enabled, key]);
}

/**
 * Renderless React component that activates seasonal decorations for its lifetime.
 */
export function Seasons({ enabled = true, ...options }: SeasonsProps): null {
  useSeasons(options, enabled);
  return null;
}
