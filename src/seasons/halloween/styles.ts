export const HALLOWEEN_CSS = `
.sns-hal-goo-cap,
.sns-hal-lights,
.sns-hal-scene,
.sns-hal-bats,
.sns-hal-cobwebs,
.sns-hal-web-corners,
.sns-hal-spooky-glass,
.sns-hal-witch-hat,
.sns-hal-sparkles,
.sns-hal-edge-nature {
  pointer-events: none !important;
  user-select: none;
  -webkit-user-select: none;
}

.sns-hal-goo-cap {
  position: absolute;
  inset: 0;
  overflow: visible;
  line-height: 0;
}

.sns-hal-goo-cap-svg {
  position: absolute;
  top: 0;
  left: 0;
  display: block;
  overflow: visible;
  shape-rendering: crispEdges;
  filter: drop-shadow(0 2px 3px rgba(30, 27, 75, 0.45));
}

.sns-hal-goo-drip {
  animation: sns-hal-goo-drip var(--sns-dur, 4.2s) ease-in var(--sns-delay, 0s) infinite;
}

.sns-still .sns-hal-goo-drip {
  animation: none !important;
  opacity: 0.7;
}

@keyframes sns-hal-goo-drip {
  0%, 24% {
    opacity: 0;
    transform: translateY(0px);
  }
  34% {
    opacity: 0.95;
    transform: translateY(2px);
  }
  82% {
    opacity: 0.65;
    transform: translateY(16px);
  }
  100% {
    opacity: 0;
    transform: translateY(22px);
  }
}

.sns-hal-cobwebs {
  position: absolute;
  left: 0;
  right: 0;
  top: 100%;
  overflow: visible;
  line-height: 0;
}

.sns-hal-cobwebs-svg {
  display: block;
  width: 100%;
  overflow: visible;
  shape-rendering: crispEdges;
  filter: drop-shadow(0 1px 2px rgba(15, 23, 42, 0.35));
}

.sns-hal-spider-bob {
  transform-box: fill-box;
  transform-origin: top center;
  animation: sns-hal-spider-bob var(--sns-dur, 3.6s) ease-in-out var(--sns-delay, 0s) infinite;
}

.sns-still .sns-hal-spider-bob {
  animation: none !important;
}

@keyframes sns-hal-spider-bob {
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(4px);
  }
}

.sns-hal-web-corners {
  position: absolute;
  inset: 0;
  overflow: hidden;
  border-radius: inherit;
  box-shadow:
    inset 0 0 22px rgba(88, 28, 135, 0.28),
    inset 0 1px 0 rgba(168, 85, 247, 0.32);
}

.sns-hal-web-corner {
  position: absolute;
  width: 44px;
  height: 44px;
  opacity: 0.72;
}

.sns-hal-web-tl { top: 0; left: 0; }
.sns-hal-web-tr { top: 0; right: 0; }
.sns-hal-web-bl { bottom: 0; left: 0; }
.sns-hal-web-br { bottom: 0; right: 0; }

.sns-hal-witch-hat {
  position: absolute;
  top: -17px;
  right: -12px;
  transform: rotate(15deg);
  transform-origin: center bottom;
  line-height: 0;
  filter: drop-shadow(0 2px 3px rgba(15, 23, 42, 0.5));
}

.sns-hal-witch-hat-svg {
  display: block;
}

.sns-hal-sparkles {
  position: absolute;
  inset: 0;
  overflow: visible;
  line-height: 0;
}

.sns-hal-sparkles-svg {
  display: block;
  width: 100%;
  height: 100%;
  overflow: visible;
}

.sns-hal-sparkle {
  transform-box: fill-box;
  transform-origin: center;
  animation: sns-hal-sparkle-twinkle var(--sns-dur, 2.8s) ease-in-out var(--sns-delay, 0s) infinite;
}

.sns-still .sns-hal-sparkle {
  animation: none !important;
  opacity: 0.75;
}

@keyframes sns-hal-sparkle-twinkle {
  0%, 100% {
    opacity: 0.14;
    transform: scale(0.5);
  }
  50% {
    opacity: 0.98;
    transform: scale(1.12);
  }
}

.sns-hal-lights {
  position: absolute;
  left: 0;
  right: 0;
  top: 100%;
  overflow: visible;
  line-height: 0;
}

.sns-hal-lights-svg {
  display: block;
  width: 100%;
  overflow: visible;
  shape-rendering: crispEdges;
}

.sns-hal-bulb-group {
  transform-box: fill-box;
  transform-origin: center;
}

.sns-hal-bulb {
  animation: sns-hal-flicker var(--sns-dur, 2.4s) step-end var(--sns-delay, 0s) infinite;
}

.sns-hal-bulb-glow {
  animation: sns-hal-glow var(--sns-dur, 2.4s) step-end var(--sns-delay, 0s) infinite;
}

.sns-still .sns-hal-bulb,
.sns-still .sns-hal-bulb-glow {
  animation: none !important;
}

@keyframes sns-hal-flicker {
  0%, 100% {
    opacity: 1;
  }
  42% {
    opacity: 0.45;
  }
  46% {
    opacity: 1;
  }
  74% {
    opacity: 0.28;
  }
  78% {
    opacity: 0.92;
  }
}

@keyframes sns-hal-glow {
  0%, 100% {
    opacity: 0.36;
  }
  42% {
    opacity: 0.08;
  }
  46% {
    opacity: 0.34;
  }
  74% {
    opacity: 0.04;
  }
  78% {
    opacity: 0.3;
  }
}

.sns-hal-scene {
  position: relative;
  width: 100%;
  line-height: 0;
  overflow: hidden;
  display: block;
}

.sns-hal-scene-overlay {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
}

.sns-hal-scene-svg {
  display: block;
  width: 100%;
  height: auto;
  overflow: visible;
  shape-rendering: crispEdges;
}

.sns-hal-scene-far {
  transition: opacity 0.2s ease;
}

.sns-hal-ghost-float {
  animation: sns-hal-ghost-float var(--sns-dur, 3.8s) ease-in-out var(--sns-delay, 0s) infinite;
}

.sns-hal-pumpkin-glow {
  animation: sns-hal-pumpkin-glow 2.6s ease-in-out infinite;
}

.sns-still .sns-hal-ghost-float,
.sns-still .sns-hal-pumpkin-glow {
  animation: none !important;
}

@keyframes sns-hal-ghost-float {
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-5px);
  }
}

@keyframes sns-hal-pumpkin-glow {
  0%, 100% {
    opacity: 1;
    filter: brightness(1.1);
  }
  50% {
    opacity: 0.72;
    filter: brightness(0.92);
  }
}

@media (max-width: 639px) {
  .sns-hal-scene-far {
    display: none;
  }
}

.sns-hal-bats {
  position: fixed;
  inset: 0;
  overflow: hidden;
  line-height: 0;
}

.sns-hal-bats-canvas {
  display: block;
  width: 100%;
  height: 100%;
}

.sns-hal-edge-nature {
  position: absolute;
  inset: 0;
  overflow: visible;
  line-height: 0;
}

.sns-hal-edge-nature-fixed {
  position: fixed;
  inset: 0;
  overflow: hidden;
}

.sns-hal-edge-corner {
  position: absolute;
  top: 0;
  width: 104px;
  height: 82px;
  display: block;
  shape-rendering: crispEdges;
  filter: drop-shadow(0 2px 3px rgba(15, 23, 42, 0.5));
}

.sns-hal-edge-left {
  left: 0;
}

.sns-hal-edge-right {
  right: 0;
}

.sns-hal-sway {
  transform-box: fill-box;
  transform-origin: top left;
  animation: sns-hal-sway 5.2s ease-in-out infinite;
}

.sns-still .sns-hal-sway {
  animation: none !important;
}

@keyframes sns-hal-sway {
  0%, 100% {
    transform: rotate(0deg);
  }
  50% {
    transform: rotate(1.4deg);
  }
}

@media (max-width: 639px) {
  .sns-hal-edge-corner {
    width: 72px;
    height: 58px;
  }
}

.sns-hal-spooky-glass {
  position: absolute;
  inset: 0;
  overflow: hidden;
  border-radius: inherit;
  border: 1px solid rgba(168, 85, 247, 0.55);
  background: linear-gradient(
    180deg,
    rgba(88, 28, 135, 0.24) 0%,
    rgba(30, 27, 75, 0.14) 48%,
    rgba(234, 88, 12, 0.12) 100%
  );
  box-shadow:
    inset 0 1px 0 rgba(251, 146, 60, 0.4),
    inset 0 0 16px rgba(126, 34, 206, 0.32);
}

.sns-hal-spooky-sheen {
  position: absolute;
  top: -20%;
  left: -60%;
  width: 45%;
  height: 140%;
  background: linear-gradient(
    105deg,
    transparent 0%,
    rgba(168, 85, 247, 0.26) 40%,
    rgba(251, 146, 60, 0.2) 55%,
    transparent 100%
  );
  transform: skewX(-18deg);
  animation: sns-hal-ghost-sheen 5.4s ease-in-out infinite;
}

.sns-still .sns-hal-spooky-sheen {
  animation: none !important;
  opacity: 0;
}

@keyframes sns-hal-ghost-sheen {
  0%, 52% {
    left: -65%;
  }
  86%, 100% {
    left: 135%;
  }
}

@media (prefers-reduced-motion: reduce) {
  .sns-hal-goo-drip,
  .sns-hal-spider-bob,
  .sns-hal-bulb,
  .sns-hal-bulb-glow,
  .sns-hal-sparkle,
  .sns-hal-sway,
  .sns-hal-ghost-float,
  .sns-hal-pumpkin-glow,
  .sns-hal-spooky-sheen {
    animation: none !important;
  }
}
`.trim();
