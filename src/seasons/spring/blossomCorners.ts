import type { Cleanup, MountContext } from "../../core/types";
import { createSvgEl } from "../../core/utils";

/**
 * Draw a delicate 5-petal cherry blossom flower inside an SVG group.
 */
function appendCherryBlossom(
  doc: Document,
  parent: SVGElement,
  cx: number,
  cy: number,
  radius: number,
  opacity: number,
  petalColor: string
) {
  const g = createSvgEl(doc, "g", {
    transform: `translate(${cx} ${cy})`,
    opacity: String(opacity),
  });

  // Two tiny fresh green leaves behind the flower
  g.appendChild(
    createSvgEl(doc, "ellipse", {
      cx: (-radius * 0.85).toFixed(1),
      cy: (radius * 0.55).toFixed(1),
      rx: (radius * 0.52).toFixed(1),
      ry: (radius * 0.24).toFixed(1),
      transform: `rotate(-28 ${(-radius * 0.85).toFixed(1)} ${(radius * 0.55).toFixed(1)})`,
      fill: "#4ade80",
    })
  );
  g.appendChild(
    createSvgEl(doc, "ellipse", {
      cx: (radius * 0.82).toFixed(1),
      cy: (radius * 0.52).toFixed(1),
      rx: (radius * 0.45).toFixed(1),
      ry: (radius * 0.22).toFixed(1),
      transform: `rotate(32 ${(radius * 0.82).toFixed(1)} ${(radius * 0.52).toFixed(1)})`,
      fill: "#22c55e",
    })
  );

  // 5 notched sakura petals
  for (let i = 0; i < 5; i++) {
    const angle = i * 72 - 18;
    const petal = createSvgEl(doc, "g", { transform: `rotate(${angle})` });
    petal.appendChild(
      createSvgEl(doc, "path", {
        d: `M 0 0 C ${(-radius * 0.52).toFixed(1)} ${(-radius * 0.45).toFixed(1)}, ${(-radius * 0.42).toFixed(1)} ${(-radius * 1.08).toFixed(1)}, ${(-radius * 0.14).toFixed(1)} ${(-radius * 1.05).toFixed(1)} L 0 ${(-radius * 0.86).toFixed(1)} L ${(radius * 0.14).toFixed(1)} ${(-radius * 1.05).toFixed(1)} C ${(radius * 0.42).toFixed(1)} ${(-radius * 1.08).toFixed(1)}, ${(radius * 0.52).toFixed(1)} ${(-radius * 0.45).toFixed(1)}, 0 0 Z`,
        fill: petalColor,
      })
    );
    g.appendChild(petal);
  }

  // Soft rosy center + golden stamen dots
  g.appendChild(
    createSvgEl(doc, "circle", {
      cx: "0",
      cy: "0",
      r: (radius * 0.24).toFixed(1),
      fill: "#f472b6",
    })
  );
  g.appendChild(
    createSvgEl(doc, "circle", {
      cx: "0",
      cy: "0",
      r: (radius * 0.12).toFixed(1),
      fill: "#fde047",
    })
  );

  parent.appendChild(g);
}

/**
 * Mount a soft rosy-green inset sheen with delicate 5-petal cherry blossom
 * accents in the corners of a target element.
 */
export function mountBlossomCorners(ctx: MountContext, el: Element, zIndex: number): Cleanup {
  const restorePos = ctx.ensurePositioned(el);
  const wrapper = ctx.doc.createElement("div");
  wrapper.className = "sns-spr-blossoms";
  wrapper.setAttribute("aria-hidden", "true");
  wrapper.style.zIndex = String(zIndex);

  const makeCorner = (
    pos: "tl" | "tr" | "bl" | "br",
    cx: number,
    cy: number,
    r: number,
    op: number,
    color: string
  ) => {
    const svg = createSvgEl(ctx.doc, "svg", {
      class: `sns-spr-blossom-corner sns-spr-blossom-${pos}`,
      viewBox: "0 0 38 38",
      focusable: "false",
      "aria-hidden": "true",
    });
    appendCherryBlossom(ctx.doc, svg, cx, cy, r, op, color);
    return svg;
  };

  wrapper.appendChild(makeCorner("tr", 25, 13, 7.2, 0.72, "#fbcfe8"));
  wrapper.appendChild(makeCorner("bl", 13, 25, 6.2, 0.62, "#fce7f3"));
  wrapper.appendChild(makeCorner("br", 25, 25, 8.2, 0.74, "#f9a8d4"));

  el.appendChild(wrapper);

  return () => {
    wrapper.remove();
    restorePos();
  };
}
