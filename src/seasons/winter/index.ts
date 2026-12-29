import { mountContour } from "../contour";
import { mountFeatures } from "../layers";
import type { Cleanup, MountContext, NormalizedOptions, Season } from "../../core/types";
import { mergeUniqueElements } from "../../core/utils";
import { mountEdgeNature } from "./edgeNature";
import { mountFrost } from "./frost";
import { mountFrozen } from "./frozen";
import { mountIcicles } from "./icicles";
import { mountLights } from "./lights";
import { mountSantaHat } from "./santaHat";
import { mountScene } from "./scene";
import { mountSnowCap } from "./snowCap";
import { mountSnowfall } from "./snowfall";
import { mountSparkles } from "./sparkles";
import { WINTER_CSS } from "./styles";

export const winterSeason: Season = {
  name: "winter",
  mount(ctx: MountContext, options: NormalizedOptions): Cleanup {
    const cleanups: Cleanup[] = [];
    mountFeatures(ctx, options, "winter");

    // Inject the single scoped `.sns-` stylesheet once
    cleanups.push(ctx.injectStyles(WINTER_CSS));

    const snowCapTargets = mergeUniqueElements(
      ctx.resolveTargets(options.targets.snowCap ?? options.targets["snow-cap"]),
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
    const icicleTargets = mergeUniqueElements(
      ctx.resolveTargets(options.targets.icicles),
      ctx.getDataAttributeTargets("icicles")
    );
    const frostTargets = mergeUniqueElements(
      ctx.resolveTargets(options.targets.frost),
      ctx.getDataAttributeTargets("frost")
    );
    const frozenTargets = mergeUniqueElements(
      ctx.resolveTargets(options.targets.frozen),
      ctx.getDataAttributeTargets("frozen")
    );
    const santaHatTargets = mergeUniqueElements(
      ctx.resolveTargets(options.targets.santaHat ?? options.targets["santa-hat"]),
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

    snowCapTargets.forEach((el, idx) => {
      if (options.raw.snowCapStyle === "drift") {
        mountContour(ctx, el, "winter", idx, options.zIndex);
      } else {
        cleanups.push(mountSnowCap(ctx, el, options.zIndex, idx));
      }
    });

    lightTargets.forEach((el, idx) => {
      cleanups.push(mountLights(ctx, el, options.lightColors, options.zIndex, idx));
    });

    sceneTargets.forEach((el, idx) => {
      cleanups.push(mountScene(ctx, el, options.zIndex, idx));
    });

    icicleTargets.forEach((el, idx) => {
      cleanups.push(mountIcicles(ctx, el, options.zIndex, idx));
    });

    frostTargets.forEach((el) => {
      cleanups.push(mountFrost(ctx, el, options.zIndex));
    });

    frozenTargets.forEach((el) => {
      cleanups.push(mountFrozen(ctx, el, options.zIndex));
    });

    santaHatTargets.forEach((el) => {
      cleanups.push(mountSantaHat(ctx, el, options.zIndex));
    });

    sparkleTargets.forEach((el, idx) => {
      cleanups.push(mountSparkles(ctx, el, options.zIndex, idx));
    });

    edgeNatureTargets.forEach((el) => {
      cleanups.push(mountEdgeNature(ctx, el, options.zIndex + 1));
    });

    if (options.snowfall) {
      cleanups.push(mountSnowfall(ctx, options.zIndex));
    }

    return () => {
      for (let i = cleanups.length - 1; i >= 0; i--) {
        cleanups[i]();
      }
      cleanups.length = 0;
    };
  },
};

export { buildSnowCapPath, mountSnowCap } from "./snowCap";
export { buildStringLightsLayout, mountLights } from "./lights";
export { buildSceneLayout, mountScene } from "./scene";
export { buildIciclesLayout, mountIcicles } from "./icicles";
export { mountFrost } from "./frost";
export { mountFrozen } from "./frozen";
export { mountEdgeNature } from "./edgeNature";
export { mountSantaHat } from "./santaHat";
export { mountSparkles } from "./sparkles";
export { mountSnowfall } from "./snowfall";
export { WINTER_CSS } from "./styles";
