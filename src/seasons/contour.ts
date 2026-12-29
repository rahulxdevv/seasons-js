import type { MountContext } from "../core/types";
import { createSvgEl, parsePx } from "../core/utils";
import { buildSnowCapColumns } from "./winter/snowCap";
import type { NewTheme } from "./catalog";

// Shadow, body, lit edge and occasional flecks.
type ContourTheme = NewTheme | "winter";
const colors: Record<ContourTheme, string[]> = {
  winter: ["#749dcf", "#b1d2f4", "#deefff", "#ffffff", "#93c3ed"],
  "new-year": ["#5764ae", "#77cffa", "#d3f6ff", "#ffca74"],
  dry: ["#ac6134", "#e8a453", "#ffda8e", "#fff0ba"],
  "pre-winter": ["#598781", "#98bda4", "#d2ece2", "#ffffff"],
  diwali: ["#c05349", "#ff963e", "#ffda75", "#ff69a0"],
  "lunar-new-year": ["#a81c38", "#e73e46", "#ff9875", "#ffda6c"],
};

function radius(value: string, width: number, height: number) {
  const [x, y = x] = value.split(/\s+/);
  const length = (s: string, base: number) => parsePx(s) * (s.endsWith("%") ? base / 100 : 1);
  return { x: length(x, width), y: length(y, height) };
}

export function mountContour(
  ctx: MountContext,
  host: Element,
  theme: ContourTheme,
  index: number,
  zIndex: number,
) {
  ctx.ensurePositioned(host);
  const svg = createSvgEl(ctx.doc, "svg", {
    class: "sns-snow-cap sns-contour",
    "aria-hidden": "true",
    focusable: "false",
    "shape-rendering": "crispEdges",
    preserveAspectRatio: "none",
  });
  svg.style.cssText =
    "position:absolute;pointer-events:none!important;overflow:visible;user-select:none;z-index:" +
    zIndex;
  host.appendChild(svg);
  ctx.addCleanup(() => svg.remove());
  ctx.observeResize(host, (rect) => {
    const w = rect.width,
      h = rect.height;
    svg.replaceChildren();
    if (w < 20 || h < 14) return;
    const style = ctx.win.getComputedStyle(host);
    const [tl, tr, br, bl] = [
      style.borderTopLeftRadius,
      style.borderTopRightRadius,
      style.borderBottomRightRadius,
      style.borderBottomLeftRadius,
    ].map((value) => radius(value || style.borderRadius || "0", w, h));
    // CSS scales all radii together when opposing curves would overlap.
    const scale = Math.min(
      1,
      w / (tl.x + tr.x),
      w / (bl.x + br.x),
      h / (tl.y + bl.y),
      h / (tr.y + br.y),
    );
    const left = tl.x * scale,
      right = tr.x * scale;
    const rng = ctx.createRng("contour:" + theme + ":" + index);
    const { cols, px } = buildSnowCapColumns(w, h, left, right, rng);
    const paths = colors[theme].map(() => "");
    const winter = theme === "winter";
    const phase = rng() * Math.PI * 2;
    const snowLine = (x: number) => Math.sin(x / 8 + phase) + .46 * Math.sin(x / 3.5 - phase);
    const block = (i: number, x: number, y: number, height: number) => {
      paths[i] += "M" + x + " " + y + "h" + px + "v" + height + "h-" + px + "Z";
    };
    let bottom = 0;
    for (const col of cols) {
      const cx = col.x + px / 2;
      const corner = cx < left ? tl : cx > w - right ? tr : null;
      const distance = corner === tl ? cx : w - cx;
      let seat = 0;
      if (corner) {
        const dx = 1 - distance / (corner.x * scale);
        seat = corner.y * scale * (1 - Math.sqrt(Math.max(0, 1 - dx * dx)));
      }
      if (seat > Math.min(h * 0.32, 16)) continue;
      const y = Math.round(seat / px) * px;
      const depth = col.bottomY - col.topY - px;
      if (winter) {
        // Pack the snow in broad drifts with a shorter, uneven overhang below.
        const edge = Math.min(1, cx / 14, (w - cx) / 14);
        const swell = snowLine(cx);
        const crown = Math.max(px, depth + px * Math.round(edge * (1 + .7 * swell)));
        const lip = edge === 1 && snowLine(cx + 13) > .86 ? px : 0;
        const base = y + lip;
        const top = y - crown;
        const shade = crown >= 6 && swell > .2 ? 4 : 2;
        block(0, col.x, base, px);
        block(1, col.x, top, base - top + 1);
        block(2, col.x, top, Math.max(1, base - top - shade + 1));
        block(3, col.x, top, Math.max(1, crown - shade));
        if (edge === 1 && rng() < .12) block(4, col.x, base - 1, 1);
        bottom = Math.max(bottom, base + px);
        continue;
      }
      block(0, col.x, y, px);
      block(1, col.x, y - depth, depth);
      block(2, col.x, y - depth, 1);
      if (depth >= 4 && rng() < 0.13) block(3, col.x, y - depth + 1, px);
      bottom = Math.max(bottom, y + px);
    }
    const overhang = winter ? 16 : 10;
    const height = bottom + overhang;
    svg.setAttribute("viewBox", "0 -" + overhang + " " + w + " " + height);
    svg.style.left = -parsePx(style.borderLeftWidth) + "px";
    svg.style.top = -overhang - parsePx(style.borderTopWidth) + "px";
    svg.style.width = w + "px";
    svg.style.height = height + "px";
    paths.forEach((d, i) => {
      if (d) svg.appendChild(createSvgEl(ctx.doc, "path", { d, fill: colors[theme][i] }));
    });
  });
}
