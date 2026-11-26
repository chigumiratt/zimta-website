
import { Component, DestroyRef, ElementRef, afterNextRender, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { prefersReducedMotion } from '../../core/scroll-state';

const FOUNDED = 1942;
const COUNT_FROM = 1900;
const COUNT_MS = 1600;

@Component({
  selector: 'app-membership-cta',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './membership-cta.html',
  styleUrl: './membership-cta.scss'
})
export class MembershipCta {
  /** Server renders the real year; the browser counts up to it on scroll. */
  protected readonly year = signal(FOUNDED);

  constructor() {
    const host = inject(ElementRef<HTMLElement>);
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      if (prefersReducedMotion() || !('IntersectionObserver' in window)) return;

      const badge = (host.nativeElement as HTMLElement).querySelector('.cta-decoration');
      if (!badge) return;

      let frame = 0;
      const observer = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();

        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / COUNT_MS);
          const eased = 1 - Math.pow(1 - t, 3);
          this.year.set(Math.round(COUNT_FROM + (FOUNDED - COUNT_FROM) * eased));
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        this.year.set(COUNT_FROM);
        frame = requestAnimationFrame(tick);
      }, { threshold: 0.6 });

      observer.observe(badge);
      destroyRef.onDestroy(() => {
        observer.disconnect();
        cancelAnimationFrame(frame);
      });
    });
  }
}
