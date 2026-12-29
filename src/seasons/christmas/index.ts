import { mountFeatures } from "../layers";
import type { Cleanup, MountContext, NormalizedOptions, Season } from "../../core/types";
import { mergeUniqueElements } from "../../core/utils";
import { mountCandyCap } from "./candyCap";
import { mountChristmasEdgeNature } from "./edgeNature";
import { mountFestiveGlass } from "./festiveGlass";
import { mountHollyCorners } from "./hollyCorners";
import { mountChristmasLights } from "./lights";
import { mountMagicSnow } from "./magicSnow";
import { mountChristmasOrnaments } from "./ornaments";
import { mountChristmasHat } from "./santaHat";
import { mountChristmasScene } from "./scene";
import { mountChristmasSparkles } from "./sparkles";
import { CHRISTMAS_CSS } from "./styles";

export const christmasSeason: Season = {
  name: "christmas",
  mount(ctx: MountContext, options: NormalizedOptions): Cleanup {
    const cleanups: Cleanup[] = [];
    mountFeatures(ctx, options, "christmas");

    cleanups.push(ctx.injectStyles(CHRISTMAS_CSS));

    const capTargets = mergeUniqueElements(
      ctx.resolveTargets(options.targets.candyCap),
      ctx.resolveTargets(options.targets["candy-cap"]),
      ctx.resolveTargets(options.targets.snowCap),
      ctx.resolveTargets(options.targets["snow-cap"]),
      ctx.getDataAttributeTargets("candy-cap"),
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

    const ornamentTargets = mergeUniqueElements(
      ctx.resolveTargets(options.targets.ornaments),
      ctx.resolveTargets(options.targets.icicles),
      ctx.getDataAttributeTargets("ornaments"),
      ctx.getDataAttributeTargets("icicles")
    );

    const hollyTargets = mergeUniqueElements(
      ctx.resolveTargets(options.targets.holly),
      ctx.resolveTargets(options.targets.frost),
      ctx.getDataAttributeTargets("holly"),
      ctx.getDataAttributeTargets("frost")
    );

    const festiveTargets = mergeUniqueElements(
      ctx.resolveTargets(options.targets.festive),
      ctx.resolveTargets(options.targets.frozen),
      ctx.getDataAttributeTargets("festive"),
      ctx.getDataAttributeTargets("frozen")
    );

    const santaHatTargets = mergeUniqueElements(
      ctx.resolveTargets(options.targets.santaHat),
      ctx.resolveTargets(options.targets["santa-hat"]),
      ctx.getDataAttributeTargets("santa-hat")
    );

    const sparkleTargets = mergeUniqueElements(
      ctx.resolveTargets(options.targets.sparkles),
      ctx.getDataAttributeTargets("sparkles")
    );

    const edgeNatureTargets = mergeUniqueElements(
      ctx.resolveTargets(options.targets.edgeNature),
      ctx.resolveTargets(options.targets["edge-nature"]),
      ctx.getDataAttributeTargets("edge-nature")
    );

    capTargets.forEach((el, idx) => {
      cleanups.push(mountCandyCap(ctx, el, options.zIndex, idx));
    });

    lightTargets.forEach((el, idx) => {
      cleanups.push(mountChristmasLights(ctx, el, options.lightColors, options.zIndex, idx));
    });

    sceneTargets.forEach((el, idx) => {
      cleanups.push(mountChristmasScene(ctx, el, options.zIndex, idx));
    });

    ornamentTargets.forEach((el, idx) => {
      cleanups.push(mountChristmasOrnaments(ctx, el, options.zIndex, idx));
    });

    hollyTargets.forEach((el) => {
      cleanups.push(mountHollyCorners(ctx, el, options.zIndex));
    });

    festiveTargets.forEach((el) => {
      cleanups.push(mountFestiveGlass(ctx, el, options.zIndex));
    });

    santaHatTargets.forEach((el) => {
      cleanups.push(mountChristmasHat(ctx, el, options.zIndex));
    });

    sparkleTargets.forEach((el, idx) => {
      cleanups.push(mountChristmasSparkles(ctx, el, options.zIndex, idx));
    });

    edgeNatureTargets.forEach((el) => {
      cleanups.push(mountChristmasEdgeNature(ctx, el, options.zIndex + 1));
    });

    if (options.snowfall || options.raw.particles || options.raw.magicSnow) {
      cleanups.push(mountMagicSnow(ctx, options.zIndex));
    }

    return () => {
      for (let i = cleanups.length - 1; i >= 0; i--) {
        cleanups[i]();
      }
      cleanups.length = 0;
    };
  },
};

export { buildCandyCapSegments, mountCandyCap } from "./candyCap";
export {
  buildChristmasLightsLayout,
  DEFAULT_CHRISTMAS_LIGHT_COLORS,
  mountChristmasLights,
} from "./lights";
export { buildChristmasSceneLayout, mountChristmasScene } from "./scene";
export { buildOrnamentsLayout, mountChristmasOrnaments } from "./ornaments";
export { mountHollyCorners } from "./hollyCorners";
export { mountFestiveGlass } from "./festiveGlass";
export { mountChristmasHat } from "./santaHat";
export { mountChristmasSparkles } from "./sparkles";
export { mountChristmasEdgeNature } from "./edgeNature";
export { mountMagicSnow } from "./magicSnow";
export { CHRISTMAS_CSS } from "./styles";
