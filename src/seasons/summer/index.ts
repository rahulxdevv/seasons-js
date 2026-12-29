import { mountFeatures } from "../layers";
import type { Cleanup, MountContext, NormalizedOptions, Season } from "../../core/types";
import { mergeUniqueElements } from "../../core/utils";
import { mountSummerBunting } from "./bunting";
import { mountSummerEdgeNature } from "./edgeNature";
import { DEFAULT_SUMMER_LIGHT_COLORS, mountSummerLights } from "./lights";
import { mountSummerScene } from "./scene";
import { mountSummerSparkles } from "./sparkles";
import { SUMMER_CSS } from "./styles";
import { mountSunGlow } from "./sunGlow";
import { mountSunHat } from "./sunHat";
import { mountSunMotes } from "./sunMotes";
import { mountSunnyGlass } from "./sunnyGlass";
import { mountWaveCap } from "./waveCap";

const WINTER_DEFAULT_LIGHT_COLORS = ["#ff4d4d", "#ffd23f", "#3ddc84", "#4da3ff"];

function isWinterDefaultColors(colors: string[]): boolean {
  if (colors.length !== WINTER_DEFAULT_LIGHT_COLORS.length) return false;
  return colors.every((c, i) => c.trim().toLowerCase() === WINTER_DEFAULT_LIGHT_COLORS[i]);
}

export const summerSeason: Season = {
  name: "summer",
  mount(ctx: MountContext, options: NormalizedOptions): Cleanup {
    const cleanups: Cleanup[] = [];
    mountFeatures(ctx, options, "summer");

    cleanups.push(ctx.injectStyles(SUMMER_CSS));

    const capTargets = mergeUniqueElements(
      ctx.resolveTargets(
        options.targets.waveCap ??
          options.targets["wave-cap"] ??
          options.targets.snowCap ??
          options.targets["snow-cap"]
      ),
      ctx.getDataAttributeTargets("wave-cap"),
      ctx.getDataAttributeTargets("snow-cap")
    );
    const lightTargets = mergeUniqueElements(
      ctx.resolveTargets(options.targets.lights),
      ctx.getDataAttributeTargets("lights")
    );
    const sceneTargets = mergeUniqueElements(
      ctx.resolveTargets(options.targets.scene),
      ctx.getDataAttributeTargets("scene")
    );
    const buntingTargets = mergeUniqueElements(
      ctx.resolveTargets(options.targets.bunting ?? options.targets.icicles),
      ctx.getDataAttributeTargets("bunting"),
      ctx.getDataAttributeTargets("icicles")
    );
    const sunGlowTargets = mergeUniqueElements(
      ctx.resolveTargets(
        options.targets.sunGlow ?? options.targets["sun-glow"] ?? options.targets.frost
      ),
      ctx.getDataAttributeTargets("sun-glow"),
      ctx.getDataAttributeTargets("frost")
    );
    const sunnyTargets = mergeUniqueElements(
      ctx.resolveTargets(options.targets.sunny ?? options.targets.frozen),
      ctx.getDataAttributeTargets("sunny"),
      ctx.getDataAttributeTargets("frozen")
    );
    const sunHatTargets = mergeUniqueElements(
      ctx.resolveTargets(
        options.targets.sunHat ??
          options.targets["sun-hat"] ??
          options.targets.santaHat ??
          options.targets["santa-hat"]
      ),
      ctx.getDataAttributeTargets("sun-hat"),
      ctx.getDataAttributeTargets("santa-hat")
    );
    const sparkleTargets = mergeUniqueElements(
      ctx.resolveTargets(options.targets.sparkles),
      ctx.getDataAttributeTargets("sparkles")
    );
    const edgeNatureTargets = mergeUniqueElements(
      ctx.resolveTargets(options.targets.edgeNature ?? options.targets["edge-nature"]),
      ctx.getDataAttributeTargets("edge-nature")
    );

    const lightColors = isWinterDefaultColors(options.lightColors)
      ? DEFAULT_SUMMER_LIGHT_COLORS
      : options.lightColors;

    capTargets.forEach((el, idx) => {
      cleanups.push(mountWaveCap(ctx, el, options.zIndex, idx));
    });

    lightTargets.forEach((el, idx) => {
      cleanups.push(mountSummerLights(ctx, el, lightColors, options.zIndex, idx));
    });

    sceneTargets.forEach((el, idx) => {
      cleanups.push(mountSummerScene(ctx, el, options.zIndex, idx));
    });

    buntingTargets.forEach((el, idx) => {
      cleanups.push(mountSummerBunting(ctx, el, options.zIndex, idx));
    });

    sunGlowTargets.forEach((el) => {
      cleanups.push(mountSunGlow(ctx, el, options.zIndex));
    });

    sunnyTargets.forEach((el) => {
      cleanups.push(mountSunnyGlass(ctx, el, options.zIndex));
    });

    sunHatTargets.forEach((el) => {
      cleanups.push(mountSunHat(ctx, el, options.zIndex));
    });

    sparkleTargets.forEach((el, idx) => {
      cleanups.push(mountSummerSparkles(ctx, el, options.zIndex, idx));
    });

    edgeNatureTargets.forEach((el) => {
      cleanups.push(mountSummerEdgeNature(ctx, el, options.zIndex + 1));
    });

    if (options.snowfall || options.raw.particles || options.raw.sunMotes) {
      cleanups.push(mountSunMotes(ctx, options.zIndex));
    }

    return () => {
      for (let i = cleanups.length - 1; i >= 0; i--) {
        cleanups[i]();
      }
      cleanups.length = 0;
    };
  },
};

export { buildWaveCapColumns, mountWaveCap } from "./waveCap";
export {
  buildSummerLightsLayout,
  DEFAULT_SUMMER_LIGHT_COLORS,
  mountSummerLights,
} from "./lights";
export { buildSummerSceneLayout, mountSummerScene } from "./scene";
export { buildBuntingLayout, mountSummerBunting } from "./bunting";
export { mountSunGlow } from "./sunGlow";
export { mountSunnyGlass } from "./sunnyGlass";
export { mountSunHat } from "./sunHat";
export { mountSummerSparkles } from "./sparkles";
export { mountSummerEdgeNature } from "./edgeNature";
export { mountSunMotes } from "./sunMotes";
export { SUMMER_CSS } from "./styles";
