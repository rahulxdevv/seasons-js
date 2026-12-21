export const SUMMER_CSS = `
.sns-sum-wave-cap,
.sns-sum-lights,
.sns-sum-scene,
.sns-sum-motes,
.sns-sum-bunting,
.sns-sum-sun-glow,
.sns-sum-sunny,
.sns-sum-sun-hat,
.sns-sum-sparkles,
.sns-sum-edge-nature {
  pointer-events: none !important;
  user-select: none;
  -webkit-user-select: none;
}

.sns-sum-wave-cap {
  position: absolute;
  inset: 0;
  overflow: visible;
  line-height: 0;
}

.sns-sum-wave-cap-svg {
  position: absolute;
  top: 0;
  left: 0;
  display: block;
  overflow: visible;
  shape-rendering: crispEdges;
  filter: drop-shadow(0 1px 1px rgba(2, 132, 199, 0.28));
}

.sns-sum-drop {
  animation: sns-sum-drop var(--sns-dur, 3.0s) ease-in var(--sns-delay, 0s) infinite;
}

@keyframes sns-sum-drop {
  0%, 16% {
    opacity: 0;
    transform: translateY(0px);
  }
  26% {
    opacity: 0.92;
    transform: translateY(2px);
  }
  80% {
    opacity: 0.5;
    transform: translateY(16px);
  }
  100% {
    opacity: 0;
    transform: translateY(22px);
  }
}

.sns-sum-bunting {
  position: absolute;
  left: 0;
  right: 0;
  top: 100%;
  overflow: visible;
  line-height: 0;
}

.sns-sum-bunting-svg {
  display: block;
  width: 100%;
  overflow: visible;
  shape-rendering: crispEdges;
  filter: drop-shadow(0 1px 2px rgba(15, 23, 42, 0.22));
}

.sns-sum-pennant {
  transform-box: fill-box;
  transform-origin: top center;
  animation: sns-sum-pennant-sway var(--sns-dur, 3.6s) ease-in-out var(--sns-delay, 0s) infinite;
}

@keyframes sns-sum-pennant-sway {
  0%, 100% {
    transform: rotate(-1.5deg);
  }
  50% {
    transform: rotate(1.5deg);
  }
}

.sns-sum-sun-glow {
  position: absolute;
  inset: 0;
  overflow: hidden;
  border-radius: inherit;
  box-shadow:
    inset 0 0 20px rgba(253, 224, 71, 0.16),
    inset 0 1px 0 rgba(254, 240, 138, 0.38);
}

.sns-sum-sun-corner {
  position: absolute;
  width: 36px;
  height: 36px;
  opacity: 0.78;
}

.sns-sum-sun-tr { top: 0; right: 0; }
.sns-sum-sun-bl { bottom: 0; left: 0; }
.sns-sum-sun-br { bottom: 0; right: 0; }

.sns-sum-sun-hat {
  position: absolute;
  top: -13px;
  right: -12px;
  transform: rotate(16deg);
  transform-origin: center;
  line-height: 0;
  filter: drop-shadow(0 2px 3px rgba(15, 23, 42, 0.32));
}

.sns-sum-sun-hat-svg {
  display: block;
}

.sns-sum-sparkles {
  position: absolute;
  inset: 0;
  overflow: visible;
  line-height: 0;
}

.sns-sum-sparkles-svg {
  display: block;
  width: 100%;
  height: 100%;
  overflow: visible;
}

.sns-sum-sparkle {
  transform-box: fill-box;
  transform-origin: center;
  animation: sns-sum-sparkle-twinkle var(--sns-dur, 2.8s) ease-in-out var(--sns-delay, 0s) infinite;
}

@keyframes sns-sum-sparkle-twinkle {
  0%, 100% {
    opacity: 0.18;
    transform: scale(0.55);
  }
  50% {
    opacity: 0.98;
    transform: scale(1.12);
  }
}

.sns-sum-lights {
  position: absolute;
  left: 0;
  right: 0;
  top: 100%;
  overflow: visible;
  line-height: 0;
}

.sns-sum-lights-svg {
  display: block;
  width: 100%;
  overflow: visible;
}

.sns-sum-bulb-group {
  transform-box: fill-box;
  transform-origin: center;
}

.sns-sum-bulb {
  animation: sns-sum-twinkle var(--sns-dur, 2.4s) ease-in-out var(--sns-delay, 0s) infinite;
}

.sns-sum-bulb-glow {
  animation: sns-sum-glow var(--sns-dur, 2.4s) ease-in-out var(--sns-delay, 0s) infinite;
}

@keyframes sns-sum-twinkle {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.62;
  }
}

@keyframes sns-sum-glow {
  0%, 100% {
    opacity: 0.42;
  }
  50% {
    opacity: 0.14;
  }
}

.sns-sum-scene {
  position: relative;
  width: 100%;
  line-height: 0;
  overflow: hidden;
  display: block;
}

.sns-sum-scene-overlay {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
}

.sns-sum-scene-svg {
  display: block;
  width: 100%;
  height: auto;
  overflow: visible;
  shape-rendering: crispEdges;
}

.sns-sum-scene-far {
  transition: opacity 0.2s ease;
}

.sns-sum-palm-sway {
  transform-box: fill-box;
  transform-origin: bottom center;
  animation: sns-sum-palm-sway var(--sns-dur, 5.2s) ease-in-out var(--sns-delay, 0s) infinite;
}

@keyframes sns-sum-palm-sway {
  0%, 100% {
    transform: rotate(-1.6deg);
  }
  50% {
    transform: rotate(1.6deg);
  }
}

.sns-sum-sun-pulse {
  transform-box: fill-box;
  transform-origin: center;
  animation: sns-sum-sun-pulse 4.4s ease-in-out infinite;
}

@keyframes sns-sum-sun-pulse {
  0%, 100% {
    opacity: 0.92;
    transform: scale(1);
  }
  50% {
    opacity: 1;
    transform: scale(1.04);
  }
}

.sns-sum-wave-shimmer {
  animation: sns-sum-wave-shimmer 3.8s ease-in-out infinite;
}

@keyframes sns-sum-wave-shimmer {
  0%, 100% {
    transform: translateX(0px);
    opacity: 0.86;
  }
  50% {
    transform: translateX(6px);
    opacity: 1;
  }
}

@media (max-width: 639px) {
  .sns-sum-scene-far {
    display: none;
  }
}

.sns-sum-motes {
  position: fixed;
  inset: 0;
  overflow: hidden;
  line-height: 0;
}

.sns-sum-motes-canvas {
  display: block;
  width: 100%;
  height: 100%;
}

.sns-sum-edge-nature {
  position: absolute;
  inset: 0;
  overflow: visible;
  line-height: 0;
}

.sns-sum-edge-nature-fixed {
  position: fixed;
  inset: 0;
  overflow: hidden;
}

.sns-sum-frond {
  position: absolute;
  top: 0;
  width: 104px;
  height: 82px;
  display: block;
  shape-rendering: crispEdges;
  filter: drop-shadow(0 2px 3px rgba(15, 23, 42, 0.3));
}

.sns-sum-edge-left {
  left: 0;
}

.sns-sum-edge-right {
  right: 0;
}

.sns-sum-frond-sway {
  transform-box: fill-box;
  transform-origin: top left;
  animation: sns-sum-frond-sway 5.0s ease-in-out infinite;
}

@keyframes sns-sum-frond-sway {
  0%, 100% {
    transform: rotate(0deg);
  }
  50% {
    transform: rotate(2.4deg);
  }
}

@media (max-width: 639px) {
  .sns-sum-frond {
    width: 72px;
    height: 58px;
  }
}

.sns-sum-sunny {
  position: absolute;
  inset: 0;
  overflow: hidden;
  border-radius: inherit;
  border: 1px solid rgba(56, 189, 248, 0.5);
  background: linear-gradient(
    180deg,
    rgba(254, 240, 138, 0.16) 0%,
    rgba(45, 212, 191, 0.06) 48%,
    rgba(14, 165, 233, 0.14) 100%
  );
  box-shadow:
    inset 0 1px 0 rgba(254, 240, 138, 0.58),
    inset 0 0 14px rgba(56, 189, 248, 0.2);
}

.sns-sum-sunny-sheen {
  position: absolute;
  top: -20%;
  left: -60%;
  width: 45%;
  height: 140%;
  background: linear-gradient(
    105deg,
    transparent 0%,
    rgba(254, 240, 138, 0.36) 50%,
    transparent 100%
  );
  transform: skewX(-18deg);
  animation: sns-sum-sunny-sheen 4.8s ease-in-out infinite;
}

@keyframes sns-sum-sunny-sheen {
  0%, 52% {
    left: -65%;
  }
  84%, 100% {
    left: 135%;
  }
}

.sns-still .sns-sum-drop,
.sns-still .sns-sum-pennant,
.sns-still .sns-sum-sparkle,
.sns-still .sns-sum-bulb,
.sns-still .sns-sum-bulb-glow,
.sns-still .sns-sum-palm-sway,
.sns-still .sns-sum-sun-pulse,
.sns-still .sns-sum-wave-shimmer,
.sns-still .sns-sum-frond-sway,
.sns-still .sns-sum-sunny-sheen {
  animation: none !important;
}

.sns-still .sns-sum-sparkle {
  opacity: 0.78;
}

.sns-still .sns-sum-sunny-sheen {
  opacity: 0;
}

@media (prefers-reduced-motion: reduce) {
  .sns-sum-drop,
  .sns-sum-pennant,
  .sns-sum-sparkle,
  .sns-sum-bulb,
  .sns-sum-bulb-glow,
  .sns-sum-palm-sway,
  .sns-sum-sun-pulse,
  .sns-sum-wave-shimmer,
  .sns-sum-frond-sway,
  .sns-sum-sunny-sheen {
    animation: none !important;
  }
}
`.trim();
