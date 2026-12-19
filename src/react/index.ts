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
    zIndex: options.zIndex ?? 10,
    seed: options.seed ?? 42,
    useDataAttributes: options.useDataAttributes !== false,
    lightColors: options.lightColors ?? null,
    snowCap: typeof options.targets?.snowCap === "string" ? options.targets.snowCap : undefined,
    lights: typeof options.targets?.lights === "string" ? options.targets.lights : undefined,
    scene: typeof options.targets?.scene === "string" ? options.targets.scene : undefined,
    icicles: typeof options.targets?.icicles === "string" ? options.targets.icicles : undefined,
    frost: typeof options.targets?.frost === "string" ? options.targets.frost : undefined,
    frozen: typeof options.targets?.frozen === "string" ? options.targets.frozen : undefined,
    santaHat: typeof options.targets?.santaHat === "string" ? options.targets.santaHat : undefined,
    sparkles: typeof options.targets?.sparkles === "string" ? options.targets.sparkles : undefined,
    edgeNature: typeof options.targets?.edgeNature === "string" ? options.targets.edgeNature : undefined,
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
