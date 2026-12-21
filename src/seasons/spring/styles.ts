export const SPRING_CSS = `
.sns-spr-petal-cap,
.sns-spr-lights,
.sns-spr-scene,
.sns-spr-petals,
.sns-spr-vines,
.sns-spr-blossoms,
.sns-spr-dewy,
.sns-spr-flower-crown,
.sns-spr-sparkles,
.sns-spr-edge-nature {
  pointer-events: none !important;
  user-select: none;
  -webkit-user-select: none;
}

.sns-spr-petal-cap {
  position: absolute;
  inset: 0;
  overflow: visible;
  line-height: 0;
}

.sns-spr-petal-cap-svg {
  position: absolute;
  top: 0;
  left: 0;
  display: block;
  overflow: visible;
  shape-rendering: crispEdges;
  filter: drop-shadow(0 1px 1px rgba(131, 24, 67, 0.22));
}

.sns-spr-petal-drop {
  animation: sns-spr-petal-drop var(--sns-dur, 3.6s) ease-in var(--sns-delay, 0s) infinite;
}

@keyframes sns-spr-petal-drop {
  0%, 16% {
    opacity: 0;
    transform: translate(0px, 0px);
  }
  24% {
    opacity: 0.92;
    transform: translate(2px, 2px);
  }
  55% {
    opacity: 0.78;
    transform: translate(-3px, 12px);
  }
  84% {
    opacity: 0.45;
    transform: translate(3px, 22px);
  }
  100% {
    opacity: 0;
    transform: translate(5px, 28px);
  }
}

.sns-spr-vines {
  position: absolute;
  left: 0;
  right: 0;
  top: 100%;
  overflow: visible;
  line-height: 0;
}

.sns-spr-vines-svg {
  display: block;
  width: 100%;
  overflow: visible;
  shape-rendering: crispEdges;
  filter: drop-shadow(0 1px 2px rgba(20, 83, 45, 0.24));
}

.sns-spr-vine-sway {
  transform-box: fill-box;
  transform-origin: top center;
  animation: sns-spr-vine-sway var(--sns-dur, 4.2s) ease-in-out var(--sns-delay, 0s) infinite;
}

@keyframes sns-spr-vine-sway {
  0%, 100% {
    transform: rotate(-1.6deg);
  }
  50% {
    transform: rotate(1.8deg);
  }
}

.sns-spr-blossoms {
  position: absolute;
  inset: 0;
  overflow: hidden;
  border-radius: inherit;
  box-shadow:
    inset 0 0 18px rgba(249, 168, 212, 0.16),
    inset 0 1px 0 rgba(252, 231, 243, 0.36),
    inset 0 -1px 0 rgba(134, 239, 172, 0.22);
}

.sns-spr-blossom-corner {
  position: absolute;
  width: 38px;
  height: 38px;
  opacity: 0.8;
}

.sns-spr-blossom-tl { top: 0; left: 0; }
.sns-spr-blossom-tr { top: 0; right: 0; }
.sns-spr-blossom-bl { bottom: 0; left: 0; }
.sns-spr-blossom-br { bottom: 0; right: 0; }

.sns-spr-dewy {
  position: absolute;
  inset: 0;
  overflow: hidden;
  border-radius: inherit;
  border: 1px solid rgba(249, 168, 212, 0.55);
  background: linear-gradient(
    180deg,
    rgba(252, 231, 243, 0.20) 0%,
    rgba(220, 252, 231, 0.08) 48%,
    rgba(249, 168, 212, 0.14) 100%
  );
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.58),
    inset 0 0 14px rgba(134, 239, 172, 0.22);
}

.sns-spr-dewy-sheen {
  position: absolute;
  top: -20%;
  left: -60%;
  width: 45%;
  height: 140%;
  background: linear-gradient(
    105deg,
    transparent 0%,
    rgba(252, 231, 243, 0.26) 40%,
    rgba(255, 255, 255, 0.36) 52%,
    rgba(134, 239, 172, 0.22) 64%,
    transparent 100%
  );
  transform: skewX(-18deg);
  animation: sns-spr-dewy-sheen 4.8s ease-in-out infinite;
}

@keyframes sns-spr-dewy-sheen {
  0%, 54% {
    left: -65%;
  }
  86%, 100% {
    left: 135%;
  }
}

.sns-spr-flower-crown {
  position: absolute;
  top: -12px;
  right: -11px;
  transform: rotate(16deg);
  transform-origin: center;
  line-height: 0;
  filter: drop-shadow(0 2px 3px rgba(131, 24, 67, 0.32));
}

.sns-spr-flower-crown-svg {
  display: block;
}

.sns-spr-sparkles {
  position: absolute;
  inset: 0;
  overflow: visible;
  line-height: 0;
}

.sns-spr-sparkles-svg {
  display: block;
  width: 100%;
  height: 100%;
  overflow: visible;
}

.sns-spr-sparkle {
  transform-box: fill-box;
  transform-origin: center;
  animation: sns-spr-sparkle-twinkle var(--sns-dur, 2.8s) ease-in-out var(--sns-delay, 0s) infinite;
}

@keyframes sns-spr-sparkle-twinkle {
  0%, 100% {
    opacity: 0.16;
    transform: scale(0.55);
  }
  50% {
    opacity: 0.96;
    transform: scale(1.12);
  }
}

.sns-spr-lights {
  position: absolute;
  left: 0;
  right: 0;
  top: 100%;
  overflow: visible;
  line-height: 0;
}

.sns-spr-lights-svg {
  display: block;
  width: 100%;
  overflow: visible;
}

.sns-spr-bulb-group {
  transform-box: fill-box;
  transform-origin: center;
}

.sns-spr-bulb {
  animation: sns-spr-twinkle var(--sns-dur, 2.4s) ease-in-out var(--sns-delay, 0s) infinite;
}

.sns-spr-bulb-glow {
  animation: sns-spr-glow var(--sns-dur, 2.4s) ease-in-out var(--sns-delay, 0s) infinite;
}

@keyframes sns-spr-twinkle {
  0%, 100% {
    opacity: 1;
  }
  60% {
    opacity: 0.45;
  }
}

@keyframes sns-spr-glow {
  0%, 100% {
    opacity: 0.36;
  }
  60% {
    opacity: 0.08;
  }
}

.sns-spr-scene {
  position: relative;
  width: 100%;
  line-height: 0;
  overflow: hidden;
  display: block;
}

.sns-spr-scene-overlay {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
}

.sns-spr-scene-svg {
  display: block;
  width: 100%;
  height: auto;
  overflow: visible;
  shape-rendering: crispEdges;
}

.sns-spr-scene-far {
  transition: opacity 0.2s ease;
}

.sns-spr-butterfly {
  transform-box: fill-box;
  transform-origin: center;
  animation: sns-spr-flutter var(--sns-dur, 3.2s) ease-in-out var(--sns-delay, 0s) infinite;
}

@keyframes sns-spr-flutter {
  0%, 100% {
    transform: translateY(0px) scaleX(1);
  }
  25% {
    transform: translateY(-3px) scaleX(0.65);
  }
  50% {
    transform: translateY(-5px) scaleX(1);
  }
  75% {
    transform: translateY(-2px) scaleX(0.68);
  }
}

@media (max-width: 639px) {
  .sns-spr-scene-far {
    display: none;
  }
}

.sns-spr-petals {
  position: fixed;
  inset: 0;
  overflow: hidden;
  line-height: 0;
}

.sns-spr-petals-canvas {
  display: block;
  width: 100%;
  height: 100%;
}

.sns-spr-edge-nature {
  position: absolute;
  inset: 0;
  overflow: visible;
  line-height: 0;
}

.sns-spr-edge-nature-fixed {
  position: fixed;
  inset: 0;
  overflow: hidden;
}

.sns-spr-edge-branch {
  position: absolute;
  top: 0;
  width: 98px;
  height: 78px;
  display: block;
  shape-rendering: crispEdges;
  filter: drop-shadow(0 2px 3px rgba(120, 53, 15, 0.3));
}

.sns-spr-edge-left {
  left: 0;
}

.sns-spr-edge-right {
  right: 0;
}

.sns-spr-sway {
  transform-box: fill-box;
  transform-origin: top left;
  animation: sns-spr-sway 5.2s ease-in-out infinite;
}

@keyframes sns-spr-sway {
  0%, 100% {
    transform: rotate(0deg);
  }
  50% {
    transform: rotate(1.9deg);
  }
}

@media (max-width: 639px) {
  .sns-spr-edge-branch {
    width: 70px;
    height: 56px;
  }
}

.sns-still .sns-spr-petal-drop,
.sns-still .sns-spr-vine-sway,
.sns-still .sns-spr-dewy-sheen,
.sns-still .sns-spr-sparkle,
.sns-still .sns-spr-bulb,
.sns-still .sns-spr-bulb-glow,
.sns-still .sns-spr-butterfly,
.sns-still .sns-spr-sway {
  animation: none !important;
}

.sns-still .sns-spr-sparkle {
  opacity: 0.78;
}

.sns-still .sns-spr-dewy-sheen {
  opacity: 0;
}

@media (prefers-reduced-motion: reduce) {
  .sns-spr-petal-drop,
  .sns-spr-vine-sway,
  .sns-spr-dewy-sheen,
  .sns-spr-sparkle,
  .sns-spr-bulb,
  .sns-spr-bulb-glow,
  .sns-spr-butterfly,
  .sns-spr-sway {
    animation: none !important;
  }

  .sns-spr-dewy-sheen {
    opacity: 0;
  }
}
`.trim();
