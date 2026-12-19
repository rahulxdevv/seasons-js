export const WINTER_CSS = `
.sns-snow-cap,
.sns-lights,
.sns-scene,
.sns-snowfall,
.sns-icicles,
.sns-frost,
.sns-frozen,
.sns-santa-hat,
.sns-sparkles,
.sns-edge-nature {
  pointer-events: none !important;
  user-select: none;
  -webkit-user-select: none;
}

.sns-snow-cap {
  position: absolute;
  inset: 0;
  overflow: visible;
  line-height: 0;
}

.sns-snow-cap-svg {
  position: absolute;
  top: 0;
  left: 0;
  display: block;
  overflow: visible;
  shape-rendering: crispEdges;
  filter: drop-shadow(0 1px 1px rgba(15, 23, 42, 0.25));
}

.sns-icicles {
  position: absolute;
  left: 0;
  right: 0;
  top: 100%;
  overflow: visible;
  line-height: 0;
}

.sns-icicles-svg {
  display: block;
  width: 100%;
  overflow: visible;
  filter: drop-shadow(0 1px 2px rgba(15, 23, 42, 0.24));
}

.sns-frost {
  position: absolute;
  inset: 0;
  overflow: hidden;
  border-radius: inherit;
  box-shadow:
    inset 0 0 18px rgba(186, 230, 253, 0.16),
    inset 0 1px 0 rgba(255, 255, 255, 0.32);
}

.sns-frost-corner {
  position: absolute;
  width: 36px;
  height: 36px;
  opacity: 0.72;
}

.sns-frost-tl { top: 0; left: 0; }
.sns-frost-tr { top: 0; right: 0; }
.sns-frost-bl { bottom: 0; left: 0; }
.sns-frost-br { bottom: 0; right: 0; }

.sns-santa-hat {
  position: absolute;
  top: -12px;
  right: -10px;
  transform: rotate(18deg);
  transform-origin: center;
  line-height: 0;
  filter: drop-shadow(0 2px 3px rgba(15, 23, 42, 0.35));
}

.sns-santa-hat-svg {
  display: block;
}

.sns-sparkles {
  position: absolute;
  inset: 0;
  overflow: visible;
  line-height: 0;
}

.sns-sparkles-svg {
  display: block;
  width: 100%;
  height: 100%;
  overflow: visible;
}

.sns-sparkle {
  transform-box: fill-box;
  transform-origin: center;
  animation: sns-sparkle-twinkle var(--sns-dur, 2.8s) ease-in-out var(--sns-delay, 0s) infinite;
}

.sns-still .sns-sparkle {
  animation: none !important;
  opacity: 0.75;
}

@keyframes sns-sparkle-twinkle {
  0%, 100% {
    opacity: 0.15;
    transform: scale(0.55);
  }
  50% {
    opacity: 0.95;
    transform: scale(1.1);
  }
}

.sns-lights {
  position: absolute;
  left: 0;
  right: 0;
  top: 100%;
  overflow: visible;
  line-height: 0;
}

.sns-lights-svg {
  display: block;
  width: 100%;
  overflow: visible;
}

.sns-bulb-group {
  transform-box: fill-box;
  transform-origin: center;
}

.sns-bulb {
  animation: sns-twinkle var(--sns-dur, 2.2s) step-end var(--sns-delay, 0s) infinite;
}

.sns-bulb-glow {
  animation: sns-glow var(--sns-dur, 2.2s) step-end var(--sns-delay, 0s) infinite;
}

.sns-still .sns-bulb,
.sns-still .sns-bulb-glow {
  animation: none !important;
}

@keyframes sns-twinkle {
  0%, 100% {
    opacity: 1;
  }
  72% {
    opacity: 0.35;
  }
}

@keyframes sns-glow {
  0%, 100% {
    opacity: 0.34;
  }
  72% {
    opacity: 0.05;
  }
}

.sns-scene {
  position: relative;
  width: 100%;
  line-height: 0;
  overflow: hidden;
  display: block;
}

.sns-scene-overlay {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
}

.sns-scene-svg {
  display: block;
  width: 100%;
  height: auto;
  overflow: visible;
  shape-rendering: crispEdges;
}

.sns-scene-far {
  transition: opacity 0.2s ease;
}

@media (max-width: 639px) {
  .sns-scene-far {
    display: none;
  }
}

.sns-snowfall {
  position: fixed;
  inset: 0;
  overflow: hidden;
  line-height: 0;
}

.sns-snowfall-canvas {
  display: block;
  width: 100%;
  height: 100%;
}

.sns-edge-nature {
  position: absolute;
  inset: 0;
  overflow: visible;
  line-height: 0;
}

.sns-edge-nature-fixed {
  position: fixed;
  inset: 0;
  overflow: hidden;
}

.sns-edge-bough {
  position: absolute;
  top: 0;
  width: 96px;
  height: 76px;
  display: block;
  shape-rendering: crispEdges;
  filter: drop-shadow(0 2px 3px rgba(15, 23, 42, 0.35));
}

.sns-edge-left {
  left: 0;
}

.sns-edge-right {
  right: 0;
}

.sns-sway {
  transform-box: fill-box;
  transform-origin: top left;
  animation: sns-sway 4.8s ease-in-out infinite;
}

.sns-still .sns-sway {
  animation: none !important;
}

@keyframes sns-sway {
  0%, 100% {
    transform: rotate(0deg);
  }
  50% {
    transform: rotate(1.8deg);
  }
}

.sns-snow-drop {
  animation: sns-snow-drop var(--sns-dur, 3.2s) ease-in var(--sns-delay, 0s) infinite;
}

@keyframes sns-snow-drop {
  0%, 18% {
    opacity: 0;
    transform: translateY(0px);
  }
  26% {
    opacity: 0.9;
    transform: translateY(2px);
  }
  82% {
    opacity: 0.55;
    transform: translateY(20px);
  }
  100% {
    opacity: 0;
    transform: translateY(26px);
  }
}

.sns-star-twinkle {
  transform-box: fill-box;
  transform-origin: center;
  animation: sns-star-twinkle 2.4s ease-in-out infinite;
}

@keyframes sns-star-twinkle {
  0%, 100% {
    opacity: 1;
    filter: brightness(1.15);
  }
  50% {
    opacity: 0.62;
    filter: brightness(0.9);
  }
}

@media (max-width: 639px) {
  .sns-edge-bough {
    width: 68px;
    height: 54px;
  }
}

.sns-frozen {
  position: absolute;
  inset: 0;
  overflow: hidden;
  border-radius: inherit;
  border: 1px solid rgba(186, 230, 253, 0.55);
  background: linear-gradient(
    180deg,
    rgba(224, 242, 254, 0.20) 0%,
    rgba(186, 230, 253, 0.06) 45%,
    rgba(125, 211, 252, 0.14) 100%
  );
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.55),
    inset 0 0 14px rgba(125, 211, 252, 0.22);
}

.sns-frozen-sheen {
  position: absolute;
  top: -20%;
  left: -60%;
  width: 45%;
  height: 140%;
  background: linear-gradient(
    105deg,
    transparent 0%,
    rgba(255, 255, 255, 0.34) 50%,
    transparent 100%
  );
  transform: skewX(-18deg);
  animation: sns-ice-sheen 4.6s ease-in-out infinite;
}

.sns-still .sns-frozen-sheen {
  animation: none !important;
  opacity: 0;
}

@keyframes sns-ice-sheen {
  0%, 55% {
    left: -65%;
  }
  85%, 100% {
    left: 135%;
  }
}

@media (prefers-reduced-motion: reduce) {
  .sns-bulb,
  .sns-bulb-glow,
  .sns-sparkle,
  .sns-sway,
  .sns-snow-drop,
  .sns-star-twinkle,
  .sns-frozen-sheen {
    animation: none !important;
  }
}
`.trim();
