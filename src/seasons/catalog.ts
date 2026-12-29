export const effectsBySeason = {
  winter: ["aurora", "arcticFox", "floatingIce"],
  spring: ["butterflies", "wisteria", "rabbits"],
  summer: ["kites", "sailboats", "oceanWaves"],
  autumn: ["migratingBirds", "squirrels", "windGusts"],
  rainy: ["lightning", "frogs", "waterRipples"],
  halloween: ["ghosts", "hauntedMansion", "spiritFlames"],
  christmas: ["flyingSanta", "giftTrain", "village"],
  "new-year": ["fireworks", "streamers", "midnightClock"],
  dry: ["heatShimmer", "dustDevils", "savanna"],
  "pre-winter": ["morningFog", "cranes", "goldenFields"],
  diwali: ["diyas", "rangoli", "marigolds"],
  "lunar-new-year": ["lanterns", "lionDance", "goldenSparkles"],
} as const;

export type Theme = keyof typeof effectsBySeason;
export type Feature = (typeof effectsBySeason)[Theme][number];

export const palettes = {
  "new-year": ["#60e7ff", "#fc73cf", "#ffda71"],
  dry: ["#f59938", "#d66c3e", "#ffdc83"],
  "pre-winter": ["#9bb989", "#ffbd67", "#e4f5ff"],
  diwali: ["#ff4094", "#ff802b", "#ffe36f"],
  "lunar-new-year": ["#ff393e", "#cd163d", "#ffce46"],
} as const;
export type NewTheme = keyof typeof palettes;
