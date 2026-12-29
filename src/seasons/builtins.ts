import { createTheme } from "./layers";
import { autumnSeason } from "./autumn";
import { christmasSeason } from "./christmas";
import { halloweenSeason } from "./halloween";
import { rainySeason } from "./rainy";
import { springSeason } from "./spring";
import { summerSeason } from "./summer";
import { winterSeason } from "./winter";

export const newYearSeason = createTheme("new-year");
export const drySeason = createTheme("dry");
export const preWinterSeason = createTheme("pre-winter");
export const diwaliSeason = createTheme("diwali");
export const lunarNewYearSeason = createTheme("lunar-new-year");

export {
  winterSeason,
  springSeason,
  summerSeason,
  autumnSeason,
  halloweenSeason,
  christmasSeason,
  rainySeason,
};

export const builtins = [
  winterSeason,
  springSeason,
  summerSeason,
  autumnSeason,
  halloweenSeason,
  christmasSeason,
  rainySeason,
  newYearSeason,
  drySeason,
  preWinterSeason,
  diwaliSeason,
  lunarNewYearSeason,
];
