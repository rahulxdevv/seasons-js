import type { Feature } from "./catalog";
import type { Brush } from "./pixels";
import { buildings } from "./landscape";

const { sin, cos, PI, floor } = Math;
export function drawFeature(b: Brush, key: Feature, t: number, rng: () => number) {
  const { c, w, h, box, sprite, star, glow } = b;
  const sway = sin(t * 2);
  const travel = (speed: number, offset: number, margin = 30) =>
    ((t * speed + w * offset + margin) % (w + 2 * margin)) - margin;
  switch (key) {
    case "aurora":
      for (let x = 0; x < w; x++) {
        const length =
          (0.65 + 0.35 * sin(1.5 + t + x * 0.057)) * (22 + 6 * sin(x * 0.13 + t) + 3 * rng());
        const color = sin(x * 0.062 + t * 0.4) > 0 ? "#40ffd7" : "#ad78ff";
        for (let i = 0; i < 8; i++) {
          c.globalAlpha = (i + 1) * 0.085;
          box(x, (length * i) / 8, 1, length / 8, color);
        }
      }
      c.globalAlpha = 1;
      break;
    case "arcticFox":
      sprite("fox", w * 0.71 - 17, h - 28 + Math.round(sway * 0.55), 2);
      break;
    case "floatingIce":
      for (let i = 0; i < 6; i++) {
        const x = w * (0.08 + i * 0.14) + 5 * sin(i + t * 0.6),
          y = h - 7 + 3 * sin(i * 8 + t);
        box(x, y, 19, 4, "b");
        box(x + 2, y - 1, 16, 4, "s");
        box(x - 1, y, 20, 1, "w");
        box(x + 3, y - 2, 12, 2, "w");
      }
      break;
    case "butterflies":
      for (let i = 0; i < 5; i++) {
        const x = (i % 2 ? 0.87 : 0.1) * w + sin(t + i * 8) * w * 0.08,
          y = h * (0.27 + i * 0.12) + sin(i + t * 2) * 5;
        c.save();
        c.translate(x, y);
        c.scale(0.35 + Math.abs(sin(t * 6 + i)) * 0.65, 1);
        sprite("butterfly", -5, 0);
        c.restore();
      }
      break;
    case "wisteria":
      for (let x = 0; x < w; x += 4) {
        const len = (0.35 + Math.abs(x / w - 0.5) * 1.5) * (8 + 19 * rng());
        box(x, 0, 4, len, "t");
        for (let j = 2; j < len; j += 2) {
          const u = x + sin(t + x * 0.03) * j * 0.13;
          box(u - 1, j, 4, 2, j < len * 0.3 ? "g" : "v");
          box(u + rng() * 2, j, 2, 2, rng() > 0.5 ? "f" : "#e4bfff");
        }
      }
      break;
    case "rabbits":
      sprite("rabbit", w * 0.61, h - 28, 2, true);
      sprite("rabbit", w * 0.61 + 24, h - 17 - Math.max(0, sway) * 5);
      break;
    case "kites":
      for (let i = 0; i < 2; i++) {
        const x = w * (0.68 + i * 0.14) + sin(t + i) * 5,
          y = 6 + i * 9 + 3 * cos(t + i);
        for (let j = 0; j < 24; j++)
          box(x + 4 + j, y + 8 + j * 0.6 + 2 * sin(j * 0.4 + t * 3), 2, 1, j % 5 ? "r" : "y");
        sprite("kite", x, y);
      }
      break;
    case "sailboats":
      for (let i = 0; i < 2; i++)
        sprite("boat", travel(5, 0.17 + i * 0.42), h - 12 - (2 - i) * 10 + sin(t * 2 + i), 2 - i);
      break;
    case "oceanWaves":
      box(0, h - 13, w, 13, "#1070ac");
      for (let i = 0; i < 3; i++)
        for (let x = 0; x < w; x++) {
          const y = h - 15 + i * 5 + sin(x * 0.12 + t * 2 + i) * 1.4;
          box(x, y, 1, 4, ["#158cca", "#22bfd6", "#48dfdb"][i]);
          if (sin(x * 0.22 + t + i) + rng() > 0.2) box(x, y, 1, 1, "w");
        }
      break;
    case "migratingBirds":
    case "cranes":
      for (let i = 0; i < 5; i++)
        sprite(
          key === "cranes" ? "crane" : "bird",
          w - travel(10, 0.23, 100) + 18 * (i - 2),
          7 + 5 * Math.abs(i - 2) + 2 * sin(i + t * 3),
        );
      break;
    case "squirrels":
      sprite("squirrel", w * 0.66, h - 29 + Math.round(sway * 0.65), 2);
      sprite("squirrel", w * 0.21, h - 18, 1, true);
      break;
    case "windGusts":
    case "heatShimmer":
      for (let i = 0; i < 10; i++) {
        const hot = key === "heatShimmer",
          x = travel(hot ? 4 : 24, rng(), 50),
          y = (hot ? 0.15 : 0.07) * h + rng() * h * 0.18;
        for (let j = 0; j < 38; j++)
          box(
            x + j,
            y + sin(t * 2 + j * 0.17 + i) * (hot ? 1 : 3),
            1,
            1,
            hot ? "#ffad5277" : "#ffebbe77",
          );
        if (!hot) box(x + 37, y + sin(t * 2 + 37 * 0.17 + i) * 3, 3, 2, "o");
      }
      break;
    case "lightning":
      for (let i = 0; i < 3; i++) {
        const x = w * (0.12 + 0.36 * i);
        for (let j = -24; j < 24; j++) {
          const height = 4 + 3 * cos(j * 0.22) + rng() * 2;
          box(x + j, 0, 1, height, "#344268");
          box(x + j, height, 1, 2, "#687398");
        }
        const intensity = Math.pow(Math.max(0, cos(t * 1.35 + i * 2)), 12);
        glow(x, 11, 28, "rgba(146,175,255," + intensity * 0.55 + ")");
        c.globalAlpha = 0.47 + 0.53 * intensity;
        for (let j = 0; j < 30; j++) {
          const u = x - j * 0.54 + floor(j / 10) * 5 + rng() * 2;
          box(u, j, 2, 2, "a");
          if (j > 11 && j < 19) box(x + j - 12, j, 1, 1, "w");
        }
        c.globalAlpha = 1;
      }
      break;
    case "frogs":
      for (let i = 0; i < 2; i++) {
        const x = w * (i ? 0.8 : 0.15);
        box(x - 5, h - 8, 30, 3, "t");
        box(x - 3, h - 9, 26, 2, "l");
        sprite("frog", x, h - 9 - (2 - i) * 8 - Math.max(0, sin(t * 2 + i * 3)) ** 7 * 6, 2 - i);
      }
      break;
    case "waterRipples":
      for (let i = 0; i < 8; i++) {
        const x = w * rng(),
          y = h - 1 - rng() * 10,
          r = (t * 6 + i * 7) % 14;
        c.globalAlpha = 1 - r / 15;
        for (let j = 0; j < 50; j++) box(x + r * cos(j), y + r * sin(j) * 0.23, 2, 1, "c");
      }
      c.globalAlpha = 1;
      break;
    case "ghosts":
      for (let i = 0; i < 3; i++)
        sprite(
          "ghost",
          w * (i === 1 ? 0.84 : 0.2) + 7 * sin(t + i),
          h * (0.19 + i * 0.22) + 5 * cos(t * 2 + i),
          i === 0 ? 2 : 1,
        );
      break;
    case "hauntedMansion":
      for (let i = 0; i < 3; i++) {
        const x = w - 59 + i * 14,
          y = h - (i === 1 ? 46 : 30);
        box(x, y, 16, h - y, "u");
        for (let j = 0; j <= 10; j++) box(x - 2 + j, y - j, 21 - 2 * j, 1, j % 3 ? "v" : "b");
        for (let j = y + 3; j < h - 7; j += 8)
          for (let k = 3; k <= 10; k += 6)
            box(x + k, j, 3, 5, sin(t + i + j + k) > 0.7 ? "m" : "y");
      }
      break;
    case "spiritFlames":
      for (let i = 0; i < 5; i++) {
        const x = w * (0.07 + i * 0.16),
          y = h - 17 + 3 * sin(i + t * 3);
        glow(x + 3, y + 4, 12, "#20ffddaa");
        sprite("flame", x, y);
      }
      break;
    case "flyingSanta": {
      const x = w - travel(15, 0.36, 80),
        y = 10 + sway * 3;
      for (let i = 0; i < 3; i++) sprite("deer", x - 14 * (i + 1), y - 1 + sin(i + t * 4));
      sprite("santa", x, y);
      for (let i = 0; i < 10; i++) star(x + 14 + i * 3, y + 9 + rng() * 4 + sin(t + i), "y", i % 2);
      break;
    }
    case "giftTrain": {
      const x = travel(17, 0.55, 90);
      box(0, h - 3, w, 2, "k");
      for (let i = 0; i < 4; i++) {
        const u = x - i * 19;
        box(u, h - 10, 18, 5, "r");
        box(u, h - 6, 18, 1, "y");
        for (let j = 2; j < 16; j += 9) {
          box(u + j, h - 6, 4, 4, "k");
          box(u + j + 1, h - 5, 2, 2, "s");
          box(u + j, h - 16, 6, 6, i ? (j === 2 ? "g" : "y") : "d");
          box(u + j + 2, h - 16, i ? 1 : 3, 6, i ? "r" : "a");
        }
      }
      box(x, h - 18, 10, 2, "r");
      box(x + 12, h - 19, 4, 9, "k");
      for (let i = 0; i < 6; i++)
        box(x + 12 - i * 4, h - 22 - i * 2 + sin(i + t * 3), 4 + i, 4, "#ffffffaa");
      break;
    }
    case "village":
      buildings(b, true, rng);
      break;
    case "fireworks":
      for (let i = 0; i < 5; i++) {
        const x = (w * (i + 0.5)) / 5,
          y = 16 + rng() * 9,
          r = (t * 8 + i * 7) % 25;
        const color = ["#ff7197", "y", "c", "f", "o"][i];
        glow(x, y, 14, "#ffa75255");
        c.globalAlpha = Math.min(1, (25 - r) / 8);
        for (let j = 0; j < 16; j++)
          for (let k = 0.6; k <= 1; k += 0.12) {
            const a = (j * PI) / 8;
            box(x + cos(a) * r * k, y + sin(a) * r * k + r * r * 0.01, 1, 2, k > 0.9 ? "w" : color);
          }
      }
      c.globalAlpha = 1;
      break;
    case "streamers":
      for (const x of [6, 16, w - 18, w - 8])
        for (let i = 0; i < h * 0.45; i++)
          box(x + 4 * sin(i * 0.37 + t), i, 3, 1, cos(i * 0.37 + t) > 0 ? "a" : "o");
      break;
    case "midnightClock":
      sprite("clock", w * 0.8 - 11, h - 54, 3);
      glow(w * 0.8 + 5, h - 31, 18, "#ffcc4444");
      break;
    case "dustDevils":
      for (let i = 0; i < 3; i++)
        for (let j = 1; j < 25; j++) {
          const x = travel(7, 0.18 + i * 0.31) + sin(t + j * 0.16) * 3;
          box(x - j * 0.35, h - 6 - j, j * 0.7, 1, "#ffd28a55");
          box(x + sin(j + t * 6) * j * 0.35, h - 6 - j, 3, 1, "n");
        }
      break;
    case "savanna":
      for (let x = 0; x < w; x++) box(x, h - 5 - rng() * 6, 1, 11, rng() > 0.5 ? "o" : "y");
      for (const x of [w * 0.1, w * 0.85]) {
        for (let j = 0; j < 24; j++) box(x + sin(j * 0.19) * 3, h - 7 - j, 3, 1, "d");
        for (let j = -21; j < 21; j++) {
          const y = h - 29 - rng() * 4 + Math.abs(j) * 0.24;
          box(x + j, y, 1, 6, "#836126");
          box(x + j, y, 1, 2, "y");
        }
      }
      break;
    case "morningFog":
      for (let i = 0; i < 18; i++) glow(travel(4, rng(), 40), h - 9 - rng() * 17, 40, "#cbdefb55");
      break;
    case "goldenFields":
      for (let x = 0; x < w; x += 2) {
        const len = 5 + rng() * 13;
        for (let j = 0; j < len; j++)
          box(
            x + j * 0.15 * sin(t + x * 0.05),
            h - j,
            1,
            1,
            j > len - 6 ? (j % 2 ? "a" : "y") : "g",
          );
      }
      break;
    case "diyas":
      for (let i = 0; i < 6; i++) {
        const x = w * (i < 3 ? 0.07 + i * 0.13 : 0.67 + (i - 3) * 0.13);
        glow(x, h - 13, 14 + 2 * sin(t * 6 + i), "#ff961aac");
        sprite("diya", x - 9, h - 19, 2);
      }
      break;
    case "rangoli":
      for (let j = 0; j < 240; j++) {
        const a = (j * PI) / 120;
        for (let i = 1; i <= 6; i++) {
          const r = i * (5 + 1.8 * sin(a * 8));
          box(
            w / 2 + cos(a) * r,
            h - 12 + sin(a) * r * 0.27,
            2,
            1,
            ["", "y", "p", "c", "r", "o", "p"][i],
          );
        }
      }
      star(w / 2, h - 12, "a", 3);
      break;
    case "marigolds":
      for (let x = 0; x < w; x += 3) {
        const y = 2 + Math.abs(sin((x * PI) / 55)) * 10;
        star(x, y, "o", 3);
        star(x, y - 1, x % 2 ? "y" : "r", 1);
        if (x % 54 === 0) sprite("lantern", x - 4, y + 3 + sway);
      }
      break;
    case "lanterns":
      for (let i = 0; i < 6; i++) {
        const x = (w * (i + 0.5)) / 6,
          y = 4 + (i % 2) * 7 + sin(i + t);
        box(x, 0, 1, y, "y");
        glow(x, y + 9, 18, "#ff611366");
        sprite("lantern", x - 8, y, 2);
      }
      break;
    case "lionDance":
      sprite("lion", w * 0.76 + 4 * sway, h - 42 + 3 * sin(t * 4), 3);
      break;
    case "goldenSparkles":
      for (let i = 0; i < w / 6; i++) {
        const x = rng() * w,
          y = rng() * h;
        if (y < h * 0.25 || x < w * 0.16 || x > w * 0.84 || y > h * 0.8)
          star(x, y, "y", floor(1.5 + sin(i + t * 3)));
      }
      break;
  }
}
