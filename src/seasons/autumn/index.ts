import { mountFeatures } from "../layers";
import type { Cleanup, MountContext, NormalizedOptions, Season } from "../../core/types";
import { mergeUniqueElements } from "../../core/utils";
import { mountAmberGlass } from "./amberGlass";
import { mountAutumnEdgeNature } from "./edgeNature";
import { mountFallingLeaves } from "./fallingLeaves";
import { mountLeafCap } from "./leafCap";
import { mountLeafGarland } from "./leafGarland";
import { DEFAULT_AUTUMN_LIGHT_COLORS, mountAutumnLights } from "./lights";
import { mountPumpkinBadge } from "./pumpkin";
import { mountAutumnScene } from "./scene";
import { mountAutumnSparkles } from "./sparkles";
import { AUTUMN_CSS } from "./styles";
import { mountWarmCorners } from "./warmCorners";

const WINTER_DEFAULT_LIGHTS = ["#ff4d4d", "#ffd23f", "#3ddc84", "#4da3ff"];

function isWinterDefaultLights(colors: string[]): boolean {
  if (colors.length !== WINTER_DEFAULT_LIGHTS.length) return false;
  return colors.every((c, i) => c.trim().toLowerCase() === WINTER_DEFAULT_LIGHTS[i]);
}

export const autumnSeason: Season = {
  name: "autumn",
  mount(ctx: MountContext, options: NormalizedOptions): Cleanup {
    const cleanups: Cleanup[] = [];
    mountFeatures(ctx, options, "autumn");

    cleanups.push(ctx.injectStyles(AUTUMN_CSS));

    const capTargets = mergeUniqueElements(
      ctx.resolveTargets(options.targets.leafCap ?? options.targets["leaf-cap"]),
      ctx.resolveTargets(options.targets.snowCap ?? options.targets["snow-cap"]),
      ctx.getDataAttributeTargets("leaf-cap"),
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
    const garlandTargets = mergeUniqueElements(
      ctx.resolveTargets(options.targets.leafGarland ?? options.targets["leaf-garland"]),
      ctx.resolveTargets(options.targets.icicles),
      ctx.getDataAttributeTargets("leaf-garland"),
      ctx.getDataAttributeTargets("icicles")
    );
    const warmCornerTargets = mergeUniqueElements(
      ctx.resolveTargets(options.targets.warmth),
      ctx.resolveTargets(options.targets.frost),
      ctx.getDataAttributeTargets("warmth"),
      ctx.getDataAttributeTargets("frost")
    );
    const amberGlassTargets = mergeUniqueElements(
      ctx.resolveTargets(options.targets.amber),
      ctx.resolveTargets(options.targets.frozen),
      ctx.getDataAttributeTargets("amber"),
      ctx.getDataAttributeTargets("frozen")
    );
    const pumpkinTargets = mergeUniqueElements(
      ctx.resolveTargets(options.targets.pumpkin),
      ctx.resolveTargets(options.targets.santaHat ?? options.targets["santa-hat"]),
      ctx.getDataAttributeTargets("pumpkin"),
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

    const lightColors = isWinterDefaultLights(options.lightColors)
      ? DEFAULT_AUTUMN_LIGHT_COLORS
      : options.lightColors;

    capTargets.forEach((el, idx) => {
      cleanups.push(mountLeafCap(ctx, el, options.zIndex, idx));
    });

    lightTargets.forEach((el, idx) => {
      cleanups.push(mountAutumnLights(ctx, el, lightColors, options.zIndex, idx));
    });

    sceneTargets.forEach((el, idx) => {
      cleanups.push(mountAutumnScene(ctx, el, options.zIndex, idx));
    });

    garlandTargets.forEach((el, idx) => {
      cleanups.push(mountLeafGarland(ctx, el, options.zIndex, idx));
    });

    warmCornerTargets.forEach((el) => {
      cleanups.push(mountWarmCorners(ctx, el, options.zIndex));
    });

    amberGlassTargets.forEach((el) => {
      cleanups.push(mountAmberGlass(ctx, el, options.zIndex));
    });

    pumpkinTargets.forEach((el) => {
      cleanups.push(mountPumpkinBadge(ctx, el, options.zIndex));
    });

    sparkleTargets.forEach((el, idx) => {
      cleanups.push(mountAutumnSparkles(ctx, el, options.zIndex, idx));
    });

    edgeNatureTargets.forEach((el) => {
      cleanups.push(mountAutumnEdgeNature(ctx, el, options.zIndex + 1));
    });

    if (options.snowfall || options.raw.particles || options.raw.leaves) {
      cleanups.push(mountFallingLeaves(ctx, options.zIndex));
    }

    return () => {
      for (let i = cleanups.length - 1; i >= 0; i--) {
        cleanups[i]();
      }
      cleanups.length = 0;
    };
  },
};

export { buildLeafCapColumns, mountLeafCap } from "./leafCap";
export {
  buildAutumnLightsLayout,
  DEFAULT_AUTUMN_LIGHT_COLORS,
  mountAutumnLights,
} from "./lights";
export { buildAutumnSceneLayout, mountAutumnScene } from "./scene";
export { buildLeafGarlandLayout, mountLeafGarland } from "./leafGarland";
export { mountWarmCorners } from "./warmCorners";
export { mountAmberGlass } from "./amberGlass";
export { mountAutumnEdgeNature } from "./edgeNature";
export { mountPumpkinBadge } from "./pumpkin";
export { mountAutumnSparkles } from "./sparkles";
export { mountFallingLeaves } from "./fallingLeaves";
export { AUTUMN_CSS } from "./styles";
