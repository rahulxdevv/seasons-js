import { getSeason, listSeasons, registerSeason } from "../core/engine";
import { autumnSeason } from "./autumn";
import { springSeason } from "./spring";
import { summerSeason } from "./summer";
import { winterSeason } from "./winter";

// Register built-in seasons (no DOM access happens here: purely Map registration).
registerSeason(winterSeason);
registerSeason(springSeason);
registerSeason(summerSeason);
registerSeason(autumnSeason);

export {
  winterSeason,
  springSeason,
  summerSeason,
  autumnSeason,
  registerSeason,
  getSeason,
  listSeasons,
};
