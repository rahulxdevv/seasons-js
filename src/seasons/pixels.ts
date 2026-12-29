// Each character represents one logical pixel. Mirroring keeps paired sprites small.
const colors: Record<string, string> = {
  k: "#15162f",
  b: "#465388",
  s: "#91b9eb",
  w: "#fffdf2",
  p: "#ff96ac",
  r: "#e3263f",
  o: "#f77a24",
  y: "#ffce36",
  a: "#ffef94",
  d: "#833539",
  g: "#54ce61",
  l: "#c1ef65",
  t: "#146f61",
  c: "#52effb",
  f: "#ba82fc",
  m: "#a55533",
  n: "#ffd190",
  u: "#2f335d",
  v: "#733fa7",
};
const sprites = {
  fox: [
    "..w....w",
    "..wp..pw",
    "..wwwwws",
    ".wwkwwkw.......ww",
    "wwwwkwws......wss",
    "..wwwwwwwwww.wss",
    "...swwwwwwwswss",
    "...sswwwwwwsss",
    "...wswssswwss",
    "...ws....ws",
    "..bws...bws",
  ],
  rabbit: [
    "..ww.ww",
    "..wp.wp",
    "..wp.wp",
    "..ws.ws",
    ".wwwwws",
    ".wkwwwsww",
    "pwwwwwwwws",
    "..sswwwwwsw",
    "...swwsswsw",
    "..wwswwwss",
  ],
  squirrel: [
    "..m.....oooo",
    "..om...onnoom",
    ".nooo..oo..om",
    ".nkoom.om..om",
    "knnoom..m.oom",
    "..nnooo..oom",
    ".mnonnoooom",
    "yyoonnooom",
    ".m.nnooom",
    "...mmmmmm",
  ],
  frog: [
    ".lll..lll",
    ".wkwggwkw",
    "gggggggggg",
    "gpkkkkkkpg",
    ".glaaaalg",
    "gglaaaalgg",
    "tglallalgt",
    "llgg..ggll",
  ],
  ghost: [
    "...www",
    "..wwwww",
    ".wwwwwws",
    ".wkkwkkw",
    ".wkkwkkw",
    "wwwwkwwws",
    "wswpwwpws",
    ".wwwwwwws",
    ".wwwwwwss",
    ".ws.ws.ss",
  ],
  flame: ["...c", "..cc.c", "..c.cc", ".ctccc", "ccwawc", "cwwwwc", ".ccct"],
  butterfly: ["yy.....yy", "yoy.k.yoy", ".yaykyay.", ".yyokoyy.", "..yykyy..", ".oy.k.yo."],
  kite: [
    "....y",
    "...yyy",
    "..yyyaa",
    ".yyyyaaa",
    "rrrrooooo",
    ".rrroooo",
    "..rrooo",
    "...roo",
    "....o",
  ],
  boat: [
    ".....w",
    "....wwr",
    "...www.w",
    "..wwaw.ww",
    ".wwaaw.www",
    "wwaaaw.wwww",
    "rrrrrrrrrrr",
    ".ddddddddd",
  ],
  bird: ["w........w", ".ww....ww", "..ws..sw.", "...wwww..", "..nwws...", "oo.w....."],
  crane: [
    "....w........w",
    "....ww......ww",
    ".....ws....ww",
    "..rw..ws..ww",
    "oow...wwwwwkk",
    "..wwwwwwwww..mm",
    "......ss....",
  ],
  santa: [
    "....wrrw",
    "...rrr",
    "...wwww",
    "...pnw",
    "...wwwrr..yy",
    "y..rrrrrryyyy",
    "yrrrrrrrrryyy",
    ".ddddddddddd",
    "..y......y",
    "yyyyyyyyyyyyy",
  ],
  deer: [
    "y.y......",
    "yy..y....",
    ".mmy.....",
    "rnnm....m",
    "..mmmmmmn",
    "...mnmnnm",
    "..m.m..m.m",
    ".y.y....y.y",
  ],
  diya: [
    "....y",
    "...yy",
    "...yay",
    "...ywy",
    "....a",
    "oyyyyyyyo",
    ".rpopopr.",
    "..rrrrr",
    "...ddd",
  ],
  lantern: [
    "...yy",
    "..yyyy",
    ".rryyrr",
    "rorrorrd",
    "rorrorrd",
    "rorrorrd",
    ".rryyrr",
    "..yyyy",
    "...rr",
    "...yy",
    "..ryyr",
  ],
  lion: [
    "rr...yy...rr",
    "ryr.yrry.ryr",
    ".wwwwyywwww.",
    "wwkkwwwwkkww",
    "wkykwrrwkykw",
    "wwkwwyywwkww",
    ".rrryrryrrr.",
    "yyrrkkkkrryy",
    "wwwwwwwwwwww",
    ".rkkkkkkkkr.",
    ".ryyyyyyyyr.",
    "..wwwwwwww",
    "...w.ww.w",
  ],
  pine: [
    "....w",
    "...wsw",
    "..wwwss",
    "...sts",
    "..wwwww",
    ".wwsstts",
    "..stgtt",
    ".wwwwwww",
    "wwwssttts",
    "..ttttt",
    "...mm",
  ],
  clock: [
    ".....y",
    "....byb",
    "...bsssb",
    "..bsssssb",
    ".uuuuuuuuu",
    ".uyyaaaayu",
    ".uyaakaaau",
    ".uaawkwaau",
    ".uaawkwaau",
    ".uaawwwaau",
    ".uyaaaaayu",
    ".uyyaaaayu",
    ".ubbbbbbsu",
    ".uuyuyuyuu",
    ".uuyuyuyuu",
    ".uubububuu",
    ".uuyuyuyuu",
    ".uuyuyuyuu",
  ],
};

export function pixels(c: CanvasRenderingContext2D, w: number, h: number) {
  function box(x: number, y: number, width: number, height: number, color: string) {
    c.fillStyle = colors[color] ?? color;
    c.fillRect(Math.round(x), Math.round(y), Math.ceil(width), Math.ceil(height));
  }
  function sprite(name: keyof typeof sprites, x: number, y: number, scale = 1, flip = false) {
    const rows = sprites[name];
    rows.forEach((row, j) => {
      for (let i = 0; i < row.length; i++) {
        const key = row[i];
        if (key !== ".")
          box(x + (flip ? row.length - 1 - i : i) * scale, y + j * scale, scale, scale, key);
      }
    });
  }
  function star(x: number, y: number, color: string, r = 1) {
    box(x - r, y, 2 * r + 1, 1, color);
    box(x, y - r, 1, 2 * r + 1, color);
    box(x, y, 1, 1, "w");
  }
  function glow(x: number, y: number, r: number, color: string) {
    const g = c.createRadialGradient(x, y, 0, x, y, r);
    // Canvas interpolates RGB towards black for "transparent". Keep the hue
    // at the outer edge so the glow also looks clean on a white surface.
    c.fillStyle = "#ffffff";
    c.fillStyle = color;
    const tint = c.fillStyle;
    const clear = tint.startsWith("#")
      ? tint.slice(0, 7) + "00"
      : tint.replace(/^(rgba\([^,]+,[^,]+,[^,]+,)[^)]+\)$/, "$1 0)");
    g.addColorStop(0, tint);
    g.addColorStop(1, clear === tint ? "transparent" : clear);
    c.fillStyle = g;
    c.fillRect(x - r, y - r, 2 * r, 2 * r);
  }
  return { c, w, h, box, sprite, star, glow };
}
export type Brush = ReturnType<typeof pixels>;
