import { mountFeatures } from "../layers";
import type { Cleanup, MountContext, NormalizedOptions, Season } from "../../core/types";
import { mergeUniqueElements } from "../../core/utils";
import { mountRainyEdgeNature } from "./edgeNature";
import { mountRainyLights } from "./lights";
import { mountMistCorners } from "./mistCorners";
import { mountRainfall } from "./rainfall";
import { mountRainyDrops } from "./raindrops";
import { mountRippleCap } from "./rippleCap";
import { mountRainyScene } from "./scene";
import { mountRainySparkles } from "./sparkles";
import { RAINY_CSS } from "./styles";
import { mountUmbrellaBadge } from "./umbrellaBadge";
import { mountWetGlass } from "./wetGlass";

export const rainySeason: Season = {
  name: "rainy",
  mount(ctx: MountContext, options: NormalizedOptions): Cleanup {
    const cleanups: Cleanup[] = [];
    mountFeatures(ctx, options, "rainy");

    cleanups.push(ctx.injectStyles(RAINY_CSS));

    const capTargets = mergeUniqueElements(
      ctx.resolveTargets(options.targets.rippleCap ?? options.targets["ripple-cap"]),
      ctx.resolveTargets(options.targets.snowCap ?? options.targets["snow-cap"]),
      ctx.getDataAttributeTargets("ripple-cap"),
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

    const dropTargets = mergeUniqueElements(
      ctx.resolveTargets(options.targets.raindrops),
      ctx.resolveTargets(options.targets.icicles),
      ctx.getDataAttributeTargets("raindrops"),
      ctx.getDataAttributeTargets("icicles")
    );

    const mistTargets = mergeUniqueElements(
      ctx.resolveTargets(options.targets.mist),
      ctx.resolveTargets(options.targets.frost),
      ctx.getDataAttributeTargets("mist"),
      ctx.getDataAttributeTargets("frost")
    );

    const wetTargets = mergeUniqueElements(
      ctx.resolveTargets(options.targets.wet),
      ctx.resolveTargets(options.targets.frozen),
      ctx.getDataAttributeTargets("wet"),
      ctx.getDataAttributeTargets("frozen")
    );

    const umbrellaTargets = mergeUniqueElements(
      ctx.resolveTargets(options.targets.umbrella),
      ctx.resolveTargets(options.targets.santaHat ?? options.targets["santa-hat"]),
      ctx.getDataAttributeTargets("umbrella"),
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

    capTargets.forEach((el, idx) => {
      cleanups.push(mountRippleCap(ctx, el, options.zIndex, idx));
    });

    lightTargets.forEach((el, idx) => {
      cleanups.push(mountRainyLights(ctx, el, options.lightColors, options.zIndex, idx));
    });

    sceneTargets.forEach((el, idx) => {
      cleanups.push(mountRainyScene(ctx, el, options.zIndex, idx));
    });

    dropTargets.forEach((el, idx) => {
      cleanups.push(mountRainyDrops(ctx, el, options.zIndex, idx));
    });

    mistTargets.forEach((el) => {
      cleanups.push(mountMistCorners(ctx, el, options.zIndex));
    });

    wetTargets.forEach((el) => {
      cleanups.push(mountWetGlass(ctx, el, options.zIndex));
    });

    umbrellaTargets.forEach((el) => {
      cleanups.push(mountUmbrellaBadge(ctx, el, options.zIndex));
    });

    sparkleTargets.forEach((el, idx) => {
      cleanups.push(mountRainySparkles(ctx, el, options.zIndex, idx));
    });

    edgeNatureTargets.forEach((el) => {
      cleanups.push(mountRainyEdgeNature(ctx, el, options.zIndex + 1));
    });

    if (options.snowfall || options.raw.particles || options.raw.rain) {
      cleanups.push(mountRainfall(ctx, options.zIndex));
    }

    return () => {
      for (let i = cleanups.length - 1; i >= 0; i--) {
        cleanups[i]();
      }
      cleanups.length = 0;
    };
  },
};

export { buildRippleCapColumns, mountRippleCap } from "./rippleCap";
export {
  buildRainyLightsLayout,
  DEFAULT_RAINY_LIGHT_COLORS,
  mountRainyLights,
} from "./lights";
export { buildRainySceneLayout, mountRainyScene } from "./scene";
export { buildRaindropsLayout, mountRainyDrops } from "./raindrops";
export { mountMistCorners } from "./mistCorners";
export { mountWetGlass } from "./wetGlass";
export { mountUmbrellaBadge } from "./umbrellaBadge";
export { mountRainySparkles } from "./sparkles";
export { mountRainyEdgeNature } from "./edgeNature";
export { mountRainfall } from "./rainfall";
export { RAINY_CSS } from "./styles";
