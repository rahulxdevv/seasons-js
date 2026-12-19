import type { Cleanup } from "./types";

function fallbackRect(el: Element): DOMRectReadOnly {
  const rect = el.getBoundingClientRect();
  return rect;
}

/**
 * Observes element resize using `ResizeObserver` when available, falling back
 * to a window `resize` listener in older environments or jsdom.
 */
export function observeElementResize(
  win: Window,
  el: Element,
  cb: (rect: DOMRectReadOnly) => void
): Cleanup {
  let active = true;
  let lastWidth = -1;
  let lastHeight = -1;

  const emit = (rect: DOMRectReadOnly) => {
    if (!active) return;
    const w = Math.round(rect.width * 100) / 100;
    const h = Math.round(rect.height * 100) / 100;
    if (w === lastWidth && h === lastHeight) return;
    lastWidth = w;
    lastHeight = h;
    cb(rect);
  };

  const RO = (win as Window & { ResizeObserver?: typeof ResizeObserver }).ResizeObserver;
  if (typeof RO === "function") {
    const observer = new RO((entries) => {
      for (const entry of entries) {
        if (entry.target === el) {
          // Always measure the border-box rect (contentRect excludes padding/border).
          const rect = fallbackRect(el);
          emit(rect.width > 0 || rect.height > 0 ? rect : entry.contentRect);
        }
      }
    });
    observer.observe(el);
    // Emit initial size right away so decorations paint immediately.
    emit(fallbackRect(el));
    return () => {
      active = false;
      observer.disconnect();
    };
  }

  const onResize = () => emit(fallbackRect(el));
  win.addEventListener("resize", onResize, { passive: true });
  emit(fallbackRect(el));
  return () => {
    active = false;
    win.removeEventListener("resize", onResize);
  };
}
