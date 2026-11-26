import { Injectable, computed, signal } from '@angular/core';

/**
 * Shared, browser-only scroll position exposed as signals.
 * `start()` is called once from the root component after the first render,
 * so nothing here touches `window` during server-side rendering.
 */
@Injectable({ providedIn: 'root' })
export class ScrollState {
  readonly y = signal(0);
  readonly progress = signal(0);
  readonly scrolled = computed(() => this.y() > 24);

  private started = false;

  start(): () => void {
    if (this.started) return () => {};
    this.started = true;

    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      this.y.set(y);
      this.progress.set(max > 0 ? Math.min(1, y / max) : 0);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }
}

export function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
