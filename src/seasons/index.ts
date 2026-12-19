import { getSeason, listSeasons, registerSeason } from "../core/engine";
import { winterSeason } from "./winter";

// Register built-in seasons (no DOM access happens here: purely Map registration).
registerSeason(winterSeason);

export { winterSeason, registerSeason, getSeason, listSeasons };
