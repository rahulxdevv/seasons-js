import type { Cleanup, MountContext } from "../../core/types";
import { createSvgEl } from "../../core/utils";

/**
 * Draw a miniature 5-petal blossom for the flower crown.
 */
function appendMiniFlower(
  doc: Document,
  parent: SVGElement,
  cx: number,
  cy: number,
  r: number,
  petalFill: string,
  centerFill: string
) {
  const g = createSvgEl(doc, "g", { transform: `translate(${cx} ${cy})` });
  for (let i = 0; i < 5; i++) {
    const a = (i * Math.PI * 2) / 5 - Math.PI / 2;
    g.appendChild(
      createSvgEl(doc, "circle", {
        cx: (Math.cos(a) * r * 0.72).toFixed(2),
        cy: (Math.sin(a) * r * 0.72).toFixed(2),
        r: (r * 0.56).toFixed(2),
        fill: petalFill,
      })
    );
  }
  g.appendChild(
    createSvgEl(doc, "circle", {
      cx: "0",
      cy: "0",
      r: (r * 0.42).toFixed(2),
      fill: centerFill,
    })
  );
  parent.appendChild(g);
}

/**
 * Mount a cute tilted inline SVG spring flower crown perched on the top-right
 * corner of a target badge or brand mark.
 */
export function mountFlowerCrown(ctx: MountContext, el: Element, zIndex: number): Cleanup {
  const restorePos = ctx.ensurePositioned(el);
  const wrapper = ctx.doc.createElement("div");
  wrapper.className = "sns-spr-flower-crown";
  wrapper.setAttribute("aria-hidden", "true");
  wrapper.style.zIndex = String(zIndex + 1);

  const svg = createSvgEl(ctx.doc, "svg", {
    class: "sns-spr-flower-crown-svg",
    viewBox: "0 0 42 30",
    width: "30",
    height: "22",
    focusable: "false",
    "aria-hidden": "true",
  });

  // Woven leafy twig band
  svg.appendChild(
    createSvgEl(ctx.doc, "path", {
      d: "M 4 21 Q 21 10 38 20",
      fill: "none",
      stroke: "#15803d",
      "stroke-width": "3.2",
      "stroke-linecap": "round",
    })
  );
  svg.appendChild(
    createSvgEl(ctx.doc, "path", {
      d: "M 6 20 Q 21 11 36 19",
      fill: "none",
      stroke: "#4ade80",
      "stroke-width": "1.2",
      "stroke-linecap": "round",
    })
  );

  // Cute sprouting green leaves along the arc
  svg.appendChild(
    createSvgEl(ctx.doc, "ellipse", {
      cx: "6",
      cy: "18",
      rx: "4",
      ry: "2",
      transform: "rotate(-28 6 18)",
      fill: "#22c55e",
    })
  );
  svg.appendChild(
    createSvgEl(ctx.doc, "ellipse", {
      cx: "16",
      cy: "12",
      rx: "3.8",
      ry: "1.9",
      transform: "rotate(-45 16 12)",
      fill: "#4ade80",
    })
  );
  svg.appendChild(
    createSvgEl(ctx.doc, "ellipse", {
      cx: "27",
      cy: "12",
      rx: "3.8",
      ry: "1.9",
      transform: "rotate(38 27 12)",
      fill: "#22c55e",
    })
  );
  svg.appendChild(
    createSvgEl(ctx.doc, "ellipse", {
      cx: "36",
      cy: "18",
      rx: "4",
      ry: "2",
      transform: "rotate(24 36 18)",
      fill: "#86efac",
    })
  );

  // Blossom cluster (lavender, bright sakura pink center, soft blush right)
  appendMiniFlower(ctx.doc, svg, 11.5, 16, 4.4, "#ddd6fe", "#fde047");
  appendMiniFlower(ctx.doc, svg, 21, 13.5, 5.4, "#f9a8d4", "#fef08a");
  appendMiniFlower(ctx.doc, svg, 30.5, 15.8, 4.4, "#fce7f3", "#f472b6");

  // Tiny center daisy highlight buds
  svg.appendChild(
    createSvgEl(ctx.doc, "circle", { cx: "16.5", cy: "17.5", r: "1.7", fill: "#fef08a" })
  );
  svg.appendChild(
    createSvgEl(ctx.doc, "circle", { cx: "25.8", cy: "17.2", r: "1.7", fill: "#fbcfe8" })
  );

  wrapper.appendChild(svg);
  el.appendChild(wrapper);

  return () => {
    wrapper.remove();
    restorePos();
  };
}
