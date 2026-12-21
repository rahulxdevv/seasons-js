export const AUTUMN_CSS = `
.sns-aut-leaf-cap,
.sns-aut-lights,
.sns-aut-scene,
.sns-aut-falling-leaves,
.sns-aut-garland,
.sns-aut-warmth,
.sns-aut-amber,
.sns-aut-pumpkin,
.sns-aut-sparkles,
.sns-aut-edge-nature {
  pointer-events: none !important;
  user-select: none;
  -webkit-user-select: none;
}

.sns-aut-leaf-cap {
  position: absolute;
  inset: 0;
  overflow: visible;
  line-height: 0;
}

.sns-aut-leaf-cap-svg {
  position: absolute;
  top: 0;
  left: 0;
  display: block;
  overflow: visible;
  shape-rendering: crispEdges;
  filter: drop-shadow(0 1px 1px rgba(69, 26, 3, 0.35));
}

.sns-aut-leaf-drip {
  transform-box: fill-box;
  transform-origin: center;
  animation: sns-aut-leaf-drip var(--sns-dur, 3.6s) ease-in var(--sns-delay, 0s) infinite;
}

.sns-still .sns-aut-leaf-drip {
  animation: none !important;
  opacity: 0;
}

@keyframes sns-aut-leaf-drip {
  0%, 16% {
    opacity: 0;
    transform: translate(0px, 0px) rotate(0deg);
  }
  26% {
    opacity: 0.95;
    transform: translate(2px, 3px) rotate(12deg);
  }
  58% {
    opacity: 0.85;
    transform: translate(-3px, 14px) rotate(-18deg);
  }
  84% {
    opacity: 0.5;
    transform: translate(3px, 24px) rotate(16deg);
  }
  100% {
    opacity: 0;
    transform: translate(0px, 30px) rotate(28deg);
  }
}

.sns-aut-garland {
  position: absolute;
  left: 0;
  right: 0;
  top: 100%;
  overflow: visible;
  line-height: 0;
}

.sns-aut-garland-svg {
  display: block;
  width: 100%;
  overflow: visible;
  shape-rendering: crispEdges;
  filter: drop-shadow(0 1px 2px rgba(69, 26, 3, 0.3));
}

.sns-aut-garland-sway {
  transform-box: fill-box;
  transform-origin: top center;
  animation: sns-aut-garland-sway var(--sns-dur, 4.2s) ease-in-out var(--sns-delay, 0s) infinite;
}

.sns-still .sns-aut-garland-sway {
  animation: none !important;
}

@keyframes sns-aut-garland-sway {
  0%, 100% {
    transform: rotate(-1.6deg);
  }
  50% {
    transform: rotate(1.6deg);
  }
}

.sns-aut-warmth {
  position: absolute;
  inset: 0;
  overflow: hidden;
  border-radius: inherit;
  box-shadow:
    inset 0 0 22px rgba(217, 119, 6, 0.22),
    inset 0 1px 0 rgba(253, 230, 138, 0.35),
    inset 0 -1px 0 rgba(120, 53, 15, 0.25);
}

.sns-aut-warmth-corner {
  position: absolute;
  width: 36px;
  height: 36px;
  opacity: 0.85;
  shape-rendering: crispEdges;
}

.sns-aut-warmth-tl { top: 0; left: 0; }
.sns-aut-warmth-tr { top: 0; right: 0; }
.sns-aut-warmth-bl { bottom: 0; left: 0; }
.sns-aut-warmth-br { bottom: 0; right: 0; }

.sns-aut-amber {
  position: absolute;
  inset: 0;
  overflow: hidden;
  border-radius: inherit;
  border: 1px solid rgba(245, 158, 11, 0.48);
  background: linear-gradient(
    180deg,
    rgba(253, 230, 138, 0.16) 0%,
    rgba(245, 158, 11, 0.05) 48%,
    rgba(194, 65, 12, 0.14) 100%
  );
  box-shadow:
    inset 0 1px 0 rgba(253, 230, 138, 0.5),
    inset 0 0 14px rgba(217, 119, 6, 0.24);
}

.sns-aut-amber-sheen {
  position: absolute;
  top: -20%;
  left: -60%;
  width: 45%;
  height: 140%;
  background: linear-gradient(
    105deg,
    transparent 0%,
    rgba(253, 230, 138, 0.32) 50%,
    transparent 100%
  );
  transform: skewX(-18deg);
  animation: sns-aut-amber-sweep 5.2s ease-in-out infinite;
}

.sns-still .sns-aut-amber-sheen {
  animation: none !important;
  opacity: 0;
}

@keyframes sns-aut-amber-sweep {
  0%, 58% {
    left: -65%;
  }
  88%, 100% {
    left: 135%;
  }
}

.sns-aut-pumpkin {
  position: absolute;
  top: -13px;
  right: -10px;
  transform: rotate(14deg);
  transform-origin: center;
  line-height: 0;
  filter: drop-shadow(0 2px 3px rgba(69, 26, 3, 0.42));
}

.sns-aut-pumpkin-svg {
  display: block;
}

.sns-aut-sparkles {
  position: absolute;
  inset: 0;
  overflow: visible;
  line-height: 0;
}

.sns-aut-sparkles-svg {
  display: block;
  width: 100%;
  height: 100%;
  overflow: visible;
}

.sns-aut-sparkle {
  transform-box: fill-box;
  transform-origin: center;
  animation: sns-aut-ember-twinkle var(--sns-dur, 2.8s) ease-in-out var(--sns-delay, 0s) infinite;
}

.sns-still .sns-aut-sparkle {
  animation: none !important;
  opacity: 0.72;
}

@keyframes sns-aut-ember-twinkle {
  0%, 100% {
    opacity: 0.16;
    transform: scale(0.55);
  }
  50% {
    opacity: 0.96;
    transform: scale(1.12);
  }
}

.sns-aut-lights {
  position: absolute;
  left: 0;
  right: 0;
  top: 100%;
  overflow: visible;
  line-height: 0;
}

.sns-aut-lights-svg {
  display: block;
  width: 100%;
  overflow: visible;
}

.sns-aut-bulb-group {
  transform-box: fill-box;
  transform-origin: center;
}

.sns-aut-bulb {
  animation: sns-aut-twinkle var(--sns-dur, 2.4s) ease-in-out var(--sns-delay, 0s) infinite;
}

.sns-aut-bulb-glow {
  animation: sns-aut-glow var(--sns-dur, 2.4s) ease-in-out var(--sns-delay, 0s) infinite;
}

.sns-still .sns-aut-bulb,
.sns-still .sns-aut-bulb-glow {
  animation: none !important;
}

@keyframes sns-aut-twinkle {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.62;
  }
}

@keyframes sns-aut-glow {
  0%, 100% {
    opacity: 0.38;
  }
  50% {
    opacity: 0.12;
  }
}

.sns-aut-scene {
  position: relative;
  width: 100%;
  line-height: 0;
  overflow: hidden;
  display: block;
}

.sns-aut-scene-overlay {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
}

.sns-aut-scene-svg {
  display: block;
  width: 100%;
  height: auto;
  overflow: visible;
  shape-rendering: crispEdges;
}

.sns-aut-scene-far {
  transition: opacity 0.2s ease;
}

.sns-aut-lantern-glow {
  transform-box: fill-box;
  transform-origin: center;
  animation: sns-aut-lantern-flicker 2.6s ease-in-out infinite;
}

.sns-still .sns-aut-lantern-glow {
  animation: none !important;
}

@keyframes sns-aut-lantern-flicker {
  0%, 100% {
    opacity: 0.92;
  }
  35% {
    opacity: 1;
  }
  68% {
    opacity: 0.68;
  }
}

@media (max-width: 639px) {
  .sns-aut-scene-far {
    display: none;
  }
}

.sns-aut-falling-leaves {
  position: fixed;
  inset: 0;
  overflow: hidden;
  line-height: 0;
}

.sns-aut-falling-leaves-canvas {
  display: block;
  width: 100%;
  height: 100%;
}

.sns-aut-edge-nature {
  position: absolute;
  inset: 0;
  overflow: visible;
  line-height: 0;
}

.sns-aut-edge-nature-fixed {
  position: fixed;
  inset: 0;
  overflow: hidden;
}

.sns-aut-edge-bough {
  position: absolute;
  top: 0;
  width: 100px;
  height: 80px;
  display: block;
  shape-rendering: crispEdges;
  filter: drop-shadow(0 2px 3px rgba(69, 26, 3, 0.38));
}

.sns-aut-edge-left {
  left: 0;
}

.sns-aut-edge-right {
  right: 0;
}

.sns-aut-sway {
  transform-box: fill-box;
  transform-origin: top left;
  animation: sns-aut-sway 4.6s ease-in-out infinite;
}

.sns-still .sns-aut-sway {
  animation: none !important;
}

@keyframes sns-aut-sway {
  0%, 100% {
    transform: rotate(0deg);
  }
  50% {
    transform: rotate(2.1deg);
  }
}

@media (max-width: 639px) {
  .sns-aut-edge-bough {
    width: 72px;
    height: 58px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .sns-aut-bulb,
  .sns-aut-bulb-glow,
  .sns-aut-sparkle,
  .sns-aut-sway,
  .sns-aut-leaf-drip,
  .sns-aut-garland-sway,
  .sns-aut-lantern-glow,
  .sns-aut-amber-sheen {
    animation: none !important;
  }
}
`.trim();
