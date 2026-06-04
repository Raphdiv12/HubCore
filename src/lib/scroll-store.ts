/**
 * scroll-store.ts
 *
 * A minimal, dependency-free scroll progress store.
 * Shared between React components and the Three.js canvas without prop drilling.
 *
 * Pattern: module-level singleton with subscriber callbacks.
 * Works seamlessly with Lenis (which replaces native scroll events).
 */

type ScrollListener = (progress: number) => void;

let _progress = 0;
const _listeners = new Set<ScrollListener>();

/**
 * Update the current scroll progress (0–1).
 * Called by SmoothScroll.tsx via the Lenis 'scroll' callback.
 */
export function setScrollProgress(progress: number): void {
  _progress = Math.max(0, Math.min(1, progress));
  _listeners.forEach((fn) => fn(_progress));
}

/**
 * Read the current scroll progress synchronously.
 * Useful inside Three.js useFrame without needing React state.
 */
export function getScrollProgress(): number {
  return _progress;
}

/**
 * Subscribe to scroll progress changes.
 * Returns an unsubscribe function.
 */
export function subscribeScrollProgress(fn: ScrollListener): () => void {
  _listeners.add(fn);
  return () => _listeners.delete(fn);
}
