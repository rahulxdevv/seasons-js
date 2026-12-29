import type { Brush } from "./pixels";
import type { Theme } from "./catalog";

export function buildings({ w, h, box }: Brush, snowy: boolean, rng: () => number) {
  for (let x = -4; x < w; ) {
    const width = 9 + Math.floor(rng() * 11);
    const top = h - 5 - Math.floor(rng() * (snowy ? 10 : 18));
    box(x, top, width, h - top, snowy ? "#884149" : "#353565");
    box(x, top, 3, h - top, "u");
    for (let i = 0; i < width / 2; i++) {
      box(x - 1 + i, top - i, width + 2 - 2 * i, 1, snowy ? "s" : "b");
      if (snowy) box(x - 1 + i, top - i, 3, 1, "w");
    }
    for (let y = top + 2; y < h - 2; y += 5)
      for (let j = 4; j < width - 1; j += 4) box(x + j, y, 2, 3, rng() > 0.32 ? "a" : "k");
    x += width + 1;
  }
}

// A separate backdrop lets a site keep its original footer scene.
export function landscape(brush: Brush, theme: Theme, rng: () => number) {
  const { w, h, box, sprite, star, glow } = brush;
  const snow = theme === "winter" || theme === "christmas";
  const water = theme === "winter" || theme === "rainy" || theme === "summer";
  const night = theme === "halloween" || theme === "new-year";
  const festival = theme === "diwali" || theme === "lunar-new-year";
  const dry = theme === "dry" || theme === "pre-winter";
  const autumn = theme === "autumn";
  for (let i = 0; i < w / 7; i++)
    star(rng() * w, rng() * h * 0.29, "#d6e4ff99", rng() > 0.86 ? 1 : 0);
  if (theme === "halloween" || dry || theme === "summer") {
    const x = w * 0.14;
    glow(x, 22, 29, night ? "#bc7bff99" : "#ff9622aa");
    for (let j = -8; j <= 8; j++) {
      const r = Math.round(Math.sqrt(70 - j * j));
      box(x - r, 22 + j, 2 * r + 1, 1, night ? "#efd3ff" : j < 2 ? "a" : "y");
    }
  }
  if (theme === "new-year" || theme === "lunar-new-year") buildings(brush, false, rng);
  if (festival) {
    for (let i = 0; i < 13; i++) box(0, h - 13 + i, w, 1, i % 4 ? "#582137" : "#a64540");
    for (let i = 0; i < w; i += 14) box(i, h - 12, 1, 12, "#803140");
  } else if (theme !== "new-year") {
    for (let x = 0; x < w; x++) {
      const ridge = Math.floor(14 + 8 * Math.sin(x * 0.035) + 5 * Math.sin(x * 0.116) + rng() * 2);
      box(
        x,
        h - ridge,
        1,
        ridge,
        dry ? "#a25549" : snow ? "#364886" : night ? "#372e58" : "#20576a",
      );
      if (snow) box(x, h - ridge, 1, 2, "s");
      const height = Math.floor(9 + Math.sin(x * 0.07) * 2 + rng() * 2);
      box(
        x,
        h - height,
        1,
        height,
        water ? "#0c4b74" : snow ? "s" : dry ? "m" : night ? "u" : "#325633",
      );
      box(
        x,
        h - height,
        1,
        2,
        water ? "#46cbdb" : snow ? "w" : dry ? "y" : night ? "v" : autumn ? "o" : "l",
      );
    }
    if (water)
      for (let i = 0; i < w / 3; i++) box(rng() * w, h - rng() * 8, 1 + rng() * 5, 1, "#94ecff88");
  }
  for (const side of [0, 1]) {
    const edge = (x: number) => (side ? w - x : x);
    if (snow)
      for (let i = 0; i < 4; i++) sprite("pine", edge(10 + i * 7) - 9, h - 41 + i * 4, 3 - (i % 2));
    if (autumn || theme === "spring" || theme === "rainy" || festival) {
      const leaf = autumn ? ["r", "o", "y"] : festival ? ["r", "p", "y"] : ["t", "g", "l"];
      for (let i = 0; i < 38; i++) {
        const x = edge(i),
          y = Math.floor(18 - i * 0.39);
        box(x, y, 1, 4, "m");
        if (i % 3 === 0) {
          box(x - 3, y - 4, 7, 6, leaf[i % 2]);
          box(x - 2, y - 5, 4, 2, leaf[2]);
        }
        const base = h - 3 - rng() * 12;
        box(x, base, 1, h - base, leaf[i % 2]);
        if (i % 4 === 0)
          star(x, base, autumn ? "y" : theme === "rainy" ? "s" : i % 8 ? "p" : "w", 2);
      }
    }
    if (night) for (let i = 0; i < 30; i++) box(edge(i), h - 4 - rng() * 5, 1, 10, "k");
  }
}
