import type { Cleanup } from "./types";

const STYLE_ATTR = "data-seasons-style";

interface StyleRecord {
  el: HTMLStyleElement;
  refCount: number;
  cssSet: Set<string>;
}

const styleRegistry = new WeakMap<Document, StyleRecord>();

export function isBrowser(): boolean {
  return typeof window !== "undefined" && typeof document !== "undefined";
}

export function prefersReducedMotion(win: Window): boolean {
  if (typeof win.matchMedia !== "function") return false;
  try {
    return win.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch {
    return false;
  }
}

/**
 * Injects a single shared `<style data-seasons-style>` element into `<head>`
 * (or `documentElement`). Removes it completely when the last active instance
 * calls its returned cleanup.
 */
export function injectScopedStyle(doc: Document, css: string): Cleanup {
  let record = styleRegistry.get(doc);
  if (!record || !record.el.isConnected) {
    const existing = doc.querySelector<HTMLStyleElement>(`style[${STYLE_ATTR}]`);
    const el = existing ?? doc.createElement("style");
    el.setAttribute(STYLE_ATTR, "true");
    if (!el.isConnected) {
      (doc.head ?? doc.documentElement).appendChild(el);
    }
    record = { el, refCount: 0, cssSet: new Set() };
    styleRegistry.set(doc, record);
  }

  const wasAdded = !record.cssSet.has(css);
  if (wasAdded) {
    record.cssSet.add(css);
    record.el.textContent = Array.from(record.cssSet).join("\n");
  }
  record.refCount += 1;

  let disposed = false;
  return () => {
    if (disposed) return;
    disposed = true;
    const current = styleRegistry.get(doc);
    if (!current) return;
    current.refCount -= 1;
    if (wasAdded && current.refCount <= 0) {
      current.cssSet.delete(css);
    }
    if (current.refCount <= 0) {
      current.el.remove();
      styleRegistry.delete(doc);
    } else if (wasAdded) {
      // Check if another active caller still needs the same css
      current.el.textContent = Array.from(current.cssSet).join("\n");
    }
  };
}

/**
 * Ensures an element can host `position: absolute` decoration children.
 * If its computed position is `static`, sets inline `position: relative` and
 * restores the exact previous inline value on cleanup.
 */
export function ensurePositioned(win: Window, el: Element): Cleanup {
  const htmlEl = el as HTMLElement;
  if (!htmlEl.style) return () => {};

  const computed = win.getComputedStyle(el);
  if (computed.position && computed.position !== "static") {
    return () => {};
  }

  const prevValue = htmlEl.style.getPropertyValue("position");
  const prevPriority = htmlEl.style.getPropertyPriority("position");
  htmlEl.style.setProperty("position", "relative");

  let restored = false;
  return () => {
    if (restored) return;
    restored = true;
    if (prevValue) {
      htmlEl.style.setProperty("position", prevValue, prevPriority);
    } else {
      htmlEl.style.removeProperty("position");
    }
  };
}

/**
 * Creates a disposable cleanup bag that executes callbacks in LIFO order
 * and is safe to call multiple times.
 */
export function createCleanupBag(): { add: (fn: Cleanup) => void; flush: Cleanup } {
  const fns: Cleanup[] = [];
  let flushed = false;
  return {
    add(fn: Cleanup) {
      if (flushed) {
        fn();
        return;
      }
      fns.push(fn);
    },
    flush() {
      if (flushed) return;
      flushed = true;
      for (let i = fns.length - 1; i >= 0; i--) {
        try {
          fns[i]();
        } catch {
          // Ensure one failing cleanup never prevents the rest from running.
        }
      }
      fns.length = 0;
    },
  };
}
