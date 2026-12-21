export const RAINY_CSS = `
.sns-rain-ripple-cap,
.sns-rain-lights,
.sns-rain-scene,
.sns-rain-rainfall,
.sns-rain-drops,
.sns-rain-mist,
.sns-rain-wet,
.sns-rain-umbrella,
.sns-rain-sparkles,
.sns-rain-edge-nature {
  pointer-events: none !important;
  user-select: none;
  -webkit-user-select: none;
}

.sns-rain-ripple-cap {
  position: absolute;
  inset: 0;
  overflow: visible;
  line-height: 0;
}

.sns-rain-ripple-cap-svg {
  position: absolute;
  top: 0;
  left: 0;
  display: block;
  overflow: visible;
  shape-rendering: crispEdges;
  filter: drop-shadow(0 1px 1px rgba(15, 23, 42, 0.32));
}

.sns-rain-drip {
  animation: sns-rain-drip var(--sns-rain-dur, 2.8s) ease-in var(--sns-rain-delay, 0s) infinite;
}

.sns-still .sns-rain-drip {
  animation: none !important;
  opacity: 0.72;
}

@keyframes sns-rain-drip {
  0%, 16% {
    opacity: 0;
    transform: translateY(0px);
  }
  26% {
    opacity: 0.92;
    transform: translateY(2px);
  }
  80% {
    opacity: 0.65;
    transform: translateY(18px);
  }
  100% {
    opacity: 0;
    transform: translateY(24px);
  }
}

.sns-rain-drops {
  position: absolute;
  left: 0;
  right: 0;
  top: 100%;
  overflow: visible;
  line-height: 0;
}

.sns-rain-drops-svg {
  display: block;
  width: 100%;
  overflow: visible;
  shape-rendering: crispEdges;
  filter: drop-shadow(0 1px 2px rgba(15, 23, 42, 0.28));
}

.sns-rain-hanging-drop {
  animation: sns-rain-hanging-drop var(--sns-rain-dur, 3.2s) ease-in var(--sns-rain-delay, 0s) infinite;
}

.sns-still .sns-rain-hanging-drop {
  animation: none !important;
  opacity: 0.75;
}

@keyframes sns-rain-hanging-drop {
  0%, 24% {
    opacity: 0.85;
    transform: translateY(0px);
  }
  38% {
    opacity: 0.95;
    transform: translateY(1px);
  }
  84% {
    opacity: 0.55;
    transform: translateY(14px);
  }
  100% {
    opacity: 0;
    transform: translateY(18px);
  }
}

.sns-rain-mist {
  position: absolute;
  inset: 0;
  overflow: hidden;
  border-radius: inherit;
  box-shadow:
    inset 0 0 22px rgba(51, 65, 85, 0.24),
    inset 0 1px 0 rgba(226, 232, 240, 0.38),
    inset 0 0 10px rgba(125, 211, 252, 0.14);
  background: radial-gradient(
    ellipse at top left,
    rgba(226, 232, 240, 0.10) 0%,
    transparent 45%
  ),
  radial-gradient(
    ellipse at bottom right,
    rgba(125, 211, 252, 0.10) 0%,
    transparent 48%
  );
}

.sns-rain-mist-corner {
  position: absolute;
  width: 42px;
  height: 42px;
  opacity: 0.76;
}

.sns-rain-mist-tl { top: 0; left: 0; }
.sns-rain-mist-tr { top: 0; right: 0; }
.sns-rain-mist-bl { bottom: 0; left: 0; }
.sns-rain-mist-br { bottom: 0; right: 0; }

.sns-rain-umbrella {
  position: absolute;
  top: -13px;
  right: -11px;
  transform: rotate(16deg);
  transform-origin: center;
  line-height: 0;
  filter: drop-shadow(0 2px 3px rgba(15, 23, 42, 0.4));
}

.sns-rain-umbrella-svg {
  display: block;
}

.sns-rain-sparkles {
  position: absolute;
  inset: 0;
  overflow: visible;
  line-height: 0;
}

.sns-rain-sparkles-svg {
  display: block;
  width: 100%;
  height: 100%;
  overflow: visible;
}

.sns-rain-sparkle {
  transform-box: fill-box;
  transform-origin: center;
  animation: sns-rain-sparkle-twinkle var(--sns-rain-dur, 2.9s) ease-in-out var(--sns-rain-delay, 0s) infinite;
}

.sns-still .sns-rain-sparkle {
  animation: none !important;
  opacity: 0.72;
}

@keyframes sns-rain-sparkle-twinkle {
  0%, 100% {
    opacity: 0.16;
    transform: scale(0.55);
  }
  50% {
    opacity: 0.96;
    transform: scale(1.12);
  }
}

.sns-rain-lights {
  position: absolute;
  left: 0;
  right: 0;
  top: 100%;
  overflow: visible;
  line-height: 0;
}

.sns-rain-lights-svg {
  display: block;
  width: 100%;
  overflow: visible;
}

.sns-rain-bulb-group {
  transform-box: fill-box;
  transform-origin: center;
}

.sns-rain-bulb {
  animation: sns-rain-twinkle var(--sns-rain-dur, 2.6s) ease-in-out var(--sns-rain-delay, 0s) infinite;
}

.sns-rain-bulb-glow {
  animation: sns-rain-glow var(--sns-rain-dur, 2.6s) ease-in-out var(--sns-rain-delay, 0s) infinite;
}

.sns-still .sns-rain-bulb,
.sns-still .sns-rain-bulb-glow {
  animation: none !important;
}

@keyframes sns-rain-twinkle {
  0%, 100% {
    opacity: 1;
  }
  55% {
    opacity: 0.58;
  }
}

@keyframes sns-rain-glow {
  0%, 100% {
    opacity: 0.36;
  }
  55% {
    opacity: 0.14;
  }
}

.sns-rain-scene {
  position: relative;
  width: 100%;
  line-height: 0;
  overflow: hidden;
  display: block;
}

.sns-rain-scene-overlay {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
}

.sns-rain-scene-svg {
  display: block;
  width: 100%;
  height: auto;
  overflow: visible;
  shape-rendering: crispEdges;
}

.sns-rain-scene-far {
  transition: opacity 0.2s ease;
}

.sns-rain-puddle-ripple {
  transform-box: fill-box;
  transform-origin: center;
  animation: sns-rain-ripple var(--sns-rain-dur, 2.8s) ease-out var(--sns-rain-delay, 0s) infinite;
}

.sns-still .sns-rain-puddle-ripple {
  animation: none !important;
  opacity: 0.55;
}

@keyframes sns-rain-ripple {
  0% {
    opacity: 0.85;
    transform: scaleX(0.45) scaleY(0.6);
  }
  70% {
    opacity: 0.28;
    transform: scaleX(1.25) scaleY(1.1);
  }
  100% {
    opacity: 0;
    transform: scaleX(1.4) scaleY(1.15);
  }
}

.sns-rain-lamp-glow {
  animation: sns-rain-lamp-pulse 3.6s ease-in-out infinite;
}

.sns-still .sns-rain-lamp-glow {
  animation: none !important;
  opacity: 0.28;
}

@keyframes sns-rain-lamp-pulse {
  0%, 100% {
    opacity: 0.34;
  }
  50% {
    opacity: 0.2;
  }
}

@media (max-width: 639px) {
  .sns-rain-scene-far {
    display: none;
  }
}

.sns-rain-rainfall {
  position: fixed;
  inset: 0;
  overflow: hidden;
  line-height: 0;
}

.sns-rain-rainfall-canvas {
  display: block;
  width: 100%;
  height: 100%;
}

.sns-rain-edge-nature {
  position: absolute;
  inset: 0;
  overflow: visible;
  line-height: 0;
}

.sns-rain-edge-nature-fixed {
  position: fixed;
  inset: 0;
  overflow: hidden;
}

.sns-rain-edge-bough {
  position: absolute;
  top: 0;
  width: 96px;
  height: 76px;
  display: block;
  shape-rendering: crispEdges;
  filter: drop-shadow(0 2px 3px rgba(15, 23, 42, 0.38));
}

.sns-rain-edge-left {
  left: 0;
}

.sns-rain-edge-right {
  right: 0;
}

.sns-rain-sway {
  transform-box: fill-box;
  transform-origin: top left;
  animation: sns-rain-sway 4.4s ease-in-out infinite;
}

.sns-still .sns-rain-sway {
  animation: none !important;
}

@keyframes sns-rain-sway {
  0%, 100% {
    transform: rotate(0deg);
  }
  50% {
    transform: rotate(2.1deg);
  }
}

@media (max-width: 639px) {
  .sns-rain-edge-bough {
    width: 68px;
    height: 54px;
  }
}

.sns-rain-wet {
  position: absolute;
  inset: 0;
  overflow: hidden;
  border-radius: inherit;
  border: 1px solid rgba(125, 211, 252, 0.42);
  background: linear-gradient(
    180deg,
    rgba(226, 232, 240, 0.16) 0%,
    rgba(56, 189, 248, 0.05) 42%,
    rgba(30, 41, 59, 0.12) 100%
  );
  box-shadow:
    inset 0 1px 0 rgba(248, 250, 252, 0.44),
    inset 0 0 16px rgba(14, 165, 233, 0.18);
}

.sns-rain-wet-streaks {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  display: block;
}

.sns-rain-wet-sheen {
  position: absolute;
  top: -20%;
  left: -65%;
  width: 48%;
  height: 140%;
  background: linear-gradient(
    108deg,
    transparent 0%,
    rgba(226, 232, 240, 0.28) 50%,
    transparent 100%
  );
  transform: skewX(-18deg);
  animation: sns-rain-wet-sheen 5.8s ease-in-out infinite;
}

.sns-still .sns-rain-wet-sheen {
  animation: none !important;
  opacity: 0;
}

@keyframes sns-rain-wet-sheen {
  0%, 58% {
    left: -68%;
  }
  88%, 100% {
    left: 138%;
  }
}

@media (prefers-reduced-motion: reduce) {
  .sns-rain-bulb,
  .sns-rain-bulb-glow,
  .sns-rain-sparkle,
  .sns-rain-sway,
  .sns-rain-drip,
  .sns-rain-hanging-drop,
  .sns-rain-puddle-ripple,
  .sns-rain-lamp-glow,
  .sns-rain-wet-sheen {
    animation: none !important;
  }
}
`.trim();
