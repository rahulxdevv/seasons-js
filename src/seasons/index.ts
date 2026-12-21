import { getSeason, listSeasons, registerSeason } from "../core/engine";
import { autumnSeason } from "./autumn";
import { christmasSeason } from "./christmas";
import { halloweenSeason } from "./halloween";
import { rainySeason } from "./rainy";
import { springSeason } from "./spring";
import { summerSeason } from "./summer";
import { winterSeason } from "./winter";

// Register built-in seasons (no DOM access happens here: purely Map registration).
registerSeason(winterSeason);
registerSeason(springSeason);
registerSeason(summerSeason);
registerSeason(autumnSeason);
registerSeason(halloweenSeason);
registerSeason(christmasSeason);
registerSeason(rainySeason);

export {
  winterSeason,
  springSeason,
  summerSeason,
  autumnSeason,
  halloweenSeason,
  christmasSeason,
  rainySeason,
  registerSeason,
  getSeason,
  listSeasons,
};
