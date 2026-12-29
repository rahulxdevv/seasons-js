import { mountFeatures } from "../layers";
import type { Cleanup, MountContext, NormalizedOptions, Season } from "../../core/types";
import { mergeUniqueElements } from "../../core/utils";
import { mountHalloweenBats } from "./bats";
import { mountHalloweenWebs } from "./cobwebs";
import { mountHalloweenEdgeNature } from "./edgeNature";
import { mountGooCap } from "./gooCap";
import { mountHalloweenLights } from "./lights";
import { mountHalloweenScene } from "./scene";
import { mountHalloweenSparkles } from "./sparkles";
import { mountSpookyGlass } from "./spookyGlass";
import { HALLOWEEN_CSS } from "./styles";
import { mountWebCorners } from "./webCorners";
import { mountWitchHat } from "./witchHat";

export const halloweenSeason: Season = {
  name: "halloween",
  mount(ctx: MountContext, options: NormalizedOptions): Cleanup {
    const cleanups: Cleanup[] = [];
    mountFeatures(ctx, options, "halloween");

    cleanups.push(ctx.injectStyles(HALLOWEEN_CSS));

    const capTargets = mergeUniqueElements(
      ctx.resolveTargets(options.targets.gooCap ?? options.targets["goo-cap"]),
      ctx.resolveTargets(options.targets.snowCap ?? options.targets["snow-cap"]),
      ctx.getDataAttributeTargets("goo-cap"),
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
    const danglingTargets = mergeUniqueElements(
      ctx.resolveTargets(options.targets.spiders),
      ctx.resolveTargets(options.targets.cobwebs),
      ctx.resolveTargets(options.targets.icicles),
      ctx.getDataAttributeTargets("spiders"),
      ctx.getDataAttributeTargets("cobwebs"),
      ctx.getDataAttributeTargets("icicles")
    );
    const cornerTargets = mergeUniqueElements(
      ctx.resolveTargets(options.targets.webs),
      ctx.resolveTargets(options.targets.frost),
      ctx.getDataAttributeTargets("webs"),
      ctx.getDataAttributeTargets("frost")
    );
    const glassTargets = mergeUniqueElements(
      ctx.resolveTargets(options.targets.spooky),
      ctx.resolveTargets(options.targets.frozen),
      ctx.getDataAttributeTargets("spooky"),
      ctx.getDataAttributeTargets("frozen")
    );
    const hatTargets = mergeUniqueElements(
      ctx.resolveTargets(options.targets.witchHat ?? options.targets["witch-hat"]),
      ctx.resolveTargets(options.targets.santaHat ?? options.targets["santa-hat"]),
      ctx.getDataAttributeTargets("witch-hat"),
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
      cleanups.push(mountGooCap(ctx, el, options.zIndex, idx));
    });

    lightTargets.forEach((el, idx) => {
      cleanups.push(mountHalloweenLights(ctx, el, options.lightColors, options.zIndex, idx));
    });

    sceneTargets.forEach((el, idx) => {
      cleanups.push(mountHalloweenScene(ctx, el, options.zIndex, idx));
    });

    danglingTargets.forEach((el, idx) => {
      cleanups.push(mountHalloweenWebs(ctx, el, options.zIndex, idx));
    });

    cornerTargets.forEach((el) => {
      cleanups.push(mountWebCorners(ctx, el, options.zIndex));
    });

    glassTargets.forEach((el) => {
      cleanups.push(mountSpookyGlass(ctx, el, options.zIndex));
    });

    hatTargets.forEach((el) => {
      cleanups.push(mountWitchHat(ctx, el, options.zIndex));
    });

    sparkleTargets.forEach((el, idx) => {
      cleanups.push(mountHalloweenSparkles(ctx, el, options.zIndex, idx));
    });

    edgeNatureTargets.forEach((el) => {
      cleanups.push(mountHalloweenEdgeNature(ctx, el, options.zIndex + 1));
    });

    if (options.snowfall || options.raw.particles || options.raw.bats) {
      cleanups.push(mountHalloweenBats(ctx, options.zIndex));
    }

    return () => {
      for (let i = cleanups.length - 1; i >= 0; i--) {
        cleanups[i]();
      }
      cleanups.length = 0;
    };
  },
};

export { buildGooCapColumns, mountGooCap } from "./gooCap";
export {
  buildHalloweenLightsLayout,
  DEFAULT_HALLOWEEN_LIGHT_COLORS,
  mountHalloweenLights,
} from "./lights";
export { buildHalloweenSceneLayout, mountHalloweenScene } from "./scene";
export { buildWebDripsLayout, mountHalloweenWebs } from "./cobwebs";
export { mountWebCorners } from "./webCorners";
export { mountSpookyGlass } from "./spookyGlass";
export { mountWitchHat } from "./witchHat";
export { mountHalloweenSparkles } from "./sparkles";
export { mountHalloweenEdgeNature } from "./edgeNature";
export { mountHalloweenBats } from "./bats";
export { HALLOWEEN_CSS } from "./styles";
