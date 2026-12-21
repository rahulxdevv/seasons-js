export const CHRISTMAS_CSS = `
.sns-xmas-candy-cap,
.sns-xmas-lights,
.sns-xmas-scene,
.sns-xmas-magic-snow,
.sns-xmas-ornaments,
.sns-xmas-holly,
.sns-xmas-festive,
.sns-xmas-santa-hat,
.sns-xmas-sparkles,
.sns-xmas-edge-nature {
  pointer-events: none !important;
  user-select: none;
  -webkit-user-select: none;
}

.sns-xmas-candy-cap {
  position: absolute;
  inset: 0;
  overflow: visible;
  line-height: 0;
}

.sns-xmas-candy-cap-svg {
  position: absolute;
  top: 0;
  left: 0;
  display: block;
  overflow: visible;
  shape-rendering: crispEdges;
  filter: drop-shadow(0 1px 1px rgba(153, 27, 27, 0.28));
}

.sns-xmas-snow-drop {
  animation: sns-xmas-snow-drop var(--sns-xmas-dur, 3.2s) ease-in var(--sns-xmas-delay, 0s) infinite;
}

.sns-still .sns-xmas-snow-drop {
  animation: none !important;
  opacity: 0;
}

@keyframes sns-xmas-snow-drop {
  0%, 18% {
    opacity: 0;
    transform: translateY(0px);
  }
  26% {
    opacity: 0.92;
    transform: translateY(2px);
  }
  82% {
    opacity: 0.55;
    transform: translateY(18px);
  }
  100% {
    opacity: 0;
    transform: translateY(24px);
  }
}

.sns-xmas-lights {
  position: absolute;
  left: 0;
  right: 0;
  top: 100%;
  overflow: visible;
  line-height: 0;
}

.sns-xmas-lights-svg {
  display: block;
  width: 100%;
  overflow: visible;
}

.sns-xmas-bulb-group {
  transform-box: fill-box;
  transform-origin: center;
}

.sns-xmas-bulb {
  animation: sns-xmas-twinkle var(--sns-xmas-dur, 2.2s) step-end var(--sns-xmas-delay, 0s) infinite;
}

.sns-xmas-bulb-glow {
  animation: sns-xmas-glow var(--sns-xmas-dur, 2.2s) step-end var(--sns-xmas-delay, 0s) infinite;
}

.sns-still .sns-xmas-bulb,
.sns-still .sns-xmas-bulb-glow {
  animation: none !important;
}

@keyframes sns-xmas-twinkle {
  0%, 100% {
    opacity: 1;
  }
  70% {
    opacity: 0.42;
  }
}

@keyframes sns-xmas-glow {
  0%, 100% {
    opacity: 0.4;
  }
  70% {
    opacity: 0.08;
  }
}

.sns-xmas-ornaments {
  position: absolute;
  left: 0;
  right: 0;
  top: 100%;
  overflow: visible;
  line-height: 0;
}

.sns-xmas-ornaments-svg {
  display: block;
  width: 100%;
  overflow: visible;
  shape-rendering: crispEdges;
  filter: drop-shadow(0 1px 2px rgba(15, 23, 42, 0.28));
}

.sns-xmas-ornament-sway {
  transform-box: fill-box;
  transform-origin: top center;
  animation: sns-xmas-ornament-sway var(--sns-xmas-dur, 3.8s) ease-in-out var(--sns-xmas-delay, 0s) infinite;
}

.sns-still .sns-xmas-ornament-sway {
  animation: none !important;
}

@keyframes sns-xmas-ornament-sway {
  0%, 100% {
    transform: rotate(-3.2deg);
  }
  50% {
    transform: rotate(3.2deg);
  }
}

.sns-xmas-holly {
  position: absolute;
  inset: 0;
  overflow: hidden;
  border-radius: inherit;
  box-shadow:
    inset 0 0 18px rgba(250, 204, 21, 0.14),
    inset 0 0 8px rgba(220, 38, 38, 0.12),
    inset 0 1px 0 rgba(254, 240, 138, 0.38);
}

.sns-xmas-holly-corner {
  position: absolute;
  width: 40px;
  height: 40px;
  opacity: 0.9;
  shape-rendering: crispEdges;
}

.sns-xmas-holly-tr { top: 0; right: 0; }
.sns-xmas-holly-bl { bottom: 0; left: 0; }
.sns-xmas-holly-br { bottom: 0; right: 0; }

.sns-xmas-festive {
  position: absolute;
  inset: 0;
  overflow: hidden;
  border-radius: inherit;
  border: 1px solid rgba(250, 204, 21, 0.55);
  background: linear-gradient(
    180deg,
    rgba(254, 240, 138, 0.16) 0%,
    rgba(220, 38, 38, 0.05) 48%,
    rgba(153, 27, 27, 0.14) 100%
  );
  box-shadow:
    inset 0 1px 0 rgba(254, 240, 138, 0.6),
    inset 0 0 14px rgba(220, 38, 38, 0.18);
}

.sns-xmas-festive-sheen {
  position: absolute;
  top: -20%;
  left: -60%;
  width: 44%;
  height: 140%;
  background: linear-gradient(
    105deg,
    transparent 0%,
    rgba(254, 240, 138, 0.36) 45%,
    rgba(255, 255, 255, 0.42) 55%,
    transparent 100%
  );
  transform: skewX(-18deg);
  animation: sns-xmas-sheen 4.4s ease-in-out infinite;
}

.sns-still .sns-xmas-festive-sheen {
  animation: none !important;
  opacity: 0;
}

@keyframes sns-xmas-sheen {
  0%, 52% {
    left: -65%;
  }
  84%, 100% {
    left: 135%;
  }
}

.sns-xmas-santa-hat {
  position: absolute;
  top: -13px;
  right: -11px;
  transform: rotate(17deg);
  transform-origin: center;
  line-height: 0;
  filter: drop-shadow(0 2px 3px rgba(15, 23, 42, 0.38));
}

.sns-xmas-santa-hat-svg {
  display: block;
}

.sns-xmas-hat-star {
  transform-box: fill-box;
  transform-origin: center;
  animation: sns-xmas-star-twinkle 2.4s ease-in-out infinite;
}

.sns-still .sns-xmas-hat-star {
  animation: none !important;
}

.sns-xmas-sparkles {
  position: absolute;
  inset: 0;
  overflow: visible;
  line-height: 0;
}

.sns-xmas-sparkles-svg {
  display: block;
  width: 100%;
  height: 100%;
  overflow: visible;
}

.sns-xmas-sparkle {
  transform-box: fill-box;
  transform-origin: center;
  animation: sns-xmas-sparkle-twinkle var(--sns-xmas-dur, 2.8s) ease-in-out var(--sns-xmas-delay, 0s) infinite;
}

.sns-still .sns-xmas-sparkle {
  animation: none !important;
  opacity: 0.8;
}

@keyframes sns-xmas-sparkle-twinkle {
  0%, 100% {
    opacity: 0.16;
    transform: scale(0.55);
  }
  50% {
    opacity: 1;
    transform: scale(1.12);
  }
}

.sns-xmas-scene {
  position: relative;
  width: 100%;
  line-height: 0;
  overflow: hidden;
  display: block;
}

.sns-xmas-scene-overlay {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
}

.sns-xmas-scene-svg {
  display: block;
  width: 100%;
  height: auto;
  overflow: visible;
  shape-rendering: crispEdges;
}

.sns-xmas-scene-far {
  transition: opacity 0.2s ease;
}

@media (max-width: 639px) {
  .sns-xmas-scene-far {
    display: none;
  }
}

.sns-xmas-star-twinkle {
  transform-box: fill-box;
  transform-origin: center;
  animation: sns-xmas-star-twinkle 2.2s ease-in-out infinite;
}

.sns-still .sns-xmas-star-twinkle {
  animation: none !important;
}

@keyframes sns-xmas-star-twinkle {
  0%, 100% {
    opacity: 1;
    filter: brightness(1.18);
  }
  50% {
    opacity: 0.58;
    filter: brightness(0.88);
  }
}

.sns-xmas-edge-nature {
  position: absolute;
  inset: 0;
  overflow: visible;
  line-height: 0;
}

.sns-xmas-edge-nature-fixed {
  position: fixed;
  inset: 0;
  overflow: hidden;
}

.sns-xmas-edge-bough {
  position: absolute;
  top: 0;
  width: 104px;
  height: 82px;
  display: block;
  shape-rendering: crispEdges;
  filter: drop-shadow(0 2px 3px rgba(15, 23, 42, 0.36));
}

.sns-xmas-edge-left { left: 0; }
.sns-xmas-edge-right { right: 0; }

.sns-xmas-sway {
  transform-box: fill-box;
  transform-origin: top left;
  animation: sns-xmas-sway 4.6s ease-in-out infinite;
}

.sns-still .sns-xmas-sway {
  animation: none !important;
}

@keyframes sns-xmas-sway {
  0%, 100% {
    transform: rotate(0deg);
  }
  50% {
    transform: rotate(1.7deg);
  }
}

@media (max-width: 639px) {
  .sns-xmas-edge-bough {
    width: 72px;
    height: 58px;
  }
}

.sns-xmas-magic-snow {
  position: fixed;
  inset: 0;
  overflow: hidden;
  line-height: 0;
}

.sns-xmas-magic-snow-canvas {
  display: block;
  width: 100%;
  height: 100%;
}

@media (prefers-reduced-motion: reduce) {
  .sns-xmas-bulb,
  .sns-xmas-bulb-glow,
  .sns-xmas-ornament-sway,
  .sns-xmas-sparkle,
  .sns-xmas-sway,
  .sns-xmas-snow-drop,
  .sns-xmas-star-twinkle,
  .sns-xmas-hat-star,
  .sns-xmas-festive-sheen {
    animation: none !important;
  }
}
`.trim();
