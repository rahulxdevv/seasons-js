import { mountFeatures } from "../layers";
import type { Cleanup, MountContext, NormalizedOptions, Season } from "../../core/types";
import { mergeUniqueElements } from "../../core/utils";
import { mountBlossomCorners } from "./blossomCorners";
import { mountDewyGlass } from "./dewyGlass";
import { mountSpringEdgeNature } from "./edgeNature";
import { mountFlowerCrown } from "./flowerCrown";
import { mountSpringLights, resolveSpringLightColors } from "./lights";
import { mountPetalCap } from "./petalCap";
import { mountFallingPetals } from "./petals";
import { mountSpringScene } from "./scene";
import { mountSpringSparkles } from "./sparkles";
import { SPRING_CSS } from "./styles";
import { mountSpringVines } from "./vines";

export const springSeason: Season = {
  name: "spring",
  mount(ctx: MountContext, options: NormalizedOptions): Cleanup {
    const cleanups: Cleanup[] = [];
    mountFeatures(ctx, options, "spring");

    // Inject the scoped `.sns-spr-` stylesheet once
    cleanups.push(ctx.injectStyles(SPRING_CSS));

    const capTargets = mergeUniqueElements(
      ctx.resolveTargets(options.targets.petalCap),
      ctx.resolveTargets(options.targets["petal-cap"]),
      ctx.resolveTargets(options.targets.snowCap),
      ctx.resolveTargets(options.targets["snow-cap"]),
      ctx.getDataAttributeTargets("petal-cap"),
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
    const vineTargets = mergeUniqueElements(
      ctx.resolveTargets(options.targets.vines),
      ctx.resolveTargets(options.targets.icicles),
      ctx.getDataAttributeTargets("vines"),
      ctx.getDataAttributeTargets("icicles")
    );
    const blossomTargets = mergeUniqueElements(
      ctx.resolveTargets(options.targets.blossoms),
      ctx.resolveTargets(options.targets.frost),
      ctx.getDataAttributeTargets("blossoms"),
      ctx.getDataAttributeTargets("frost")
    );
    const dewyTargets = mergeUniqueElements(
      ctx.resolveTargets(options.targets.dewy),
      ctx.resolveTargets(options.targets.frozen),
      ctx.getDataAttributeTargets("dewy"),
      ctx.getDataAttributeTargets("frozen")
    );
    const crownTargets = mergeUniqueElements(
      ctx.resolveTargets(options.targets.flowerCrown),
      ctx.resolveTargets(options.targets["flower-crown"]),
      ctx.resolveTargets(options.targets.santaHat),
      ctx.resolveTargets(options.targets["santa-hat"]),
      ctx.getDataAttributeTargets("flower-crown"),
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

    const springColors = resolveSpringLightColors(options.lightColors);

    capTargets.forEach((el, idx) => {
      cleanups.push(mountPetalCap(ctx, el, options.zIndex, idx));
    });

    lightTargets.forEach((el, idx) => {
      cleanups.push(mountSpringLights(ctx, el, springColors, options.zIndex, idx));
    });

    sceneTargets.forEach((el, idx) => {
      cleanups.push(mountSpringScene(ctx, el, options.zIndex, idx));
    });

    vineTargets.forEach((el, idx) => {
      cleanups.push(mountSpringVines(ctx, el, options.zIndex, idx));
    });

    blossomTargets.forEach((el) => {
      cleanups.push(mountBlossomCorners(ctx, el, options.zIndex));
    });

    dewyTargets.forEach((el) => {
      cleanups.push(mountDewyGlass(ctx, el, options.zIndex));
    });

    crownTargets.forEach((el) => {
      cleanups.push(mountFlowerCrown(ctx, el, options.zIndex));
    });

    sparkleTargets.forEach((el, idx) => {
      cleanups.push(mountSpringSparkles(ctx, el, options.zIndex, idx));
    });

    edgeNatureTargets.forEach((el) => {
      cleanups.push(mountSpringEdgeNature(ctx, el, options.zIndex + 1));
    });

    if (options.snowfall || options.raw.particles || options.raw.petals) {
      cleanups.push(mountFallingPetals(ctx, options.zIndex));
    }

    return () => {
      for (let i = cleanups.length - 1; i >= 0; i--) {
        cleanups[i]();
      }
      cleanups.length = 0;
    };
  },
};

export { buildPetalCapColumns, mountPetalCap } from "./petalCap";
export {
  buildSpringLightsLayout,
  mountSpringLights,
  resolveSpringLightColors,
  SPRING_LIGHT_COLORS,
} from "./lights";
export { buildSpringSceneLayout, mountSpringScene } from "./scene";
export { buildVinesLayout, mountSpringVines } from "./vines";
export { mountBlossomCorners } from "./blossomCorners";
export { mountDewyGlass } from "./dewyGlass";
export { mountFlowerCrown } from "./flowerCrown";
export { mountSpringSparkles } from "./sparkles";
export { mountSpringEdgeNature } from "./edgeNature";
export { mountFallingPetals } from "./petals";
export { SPRING_CSS } from "./styles";
