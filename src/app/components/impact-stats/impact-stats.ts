import {
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  inject,
  signal
} from '@angular/core';

import { SITE } from '../../core/site-info';
import { prefersReducedMotion } from '../../core/scroll-state';

interface Stat {
  value: number;
  suffix: string;
  label: string;
  /** Show the number without thousands separators (for years). */
  plain?: boolean;
}

@Component({
  selector: 'app-impact-stats',
  standalone: true,
  templateUrl: './impact-stats.html',
  styleUrl: './impact-stats.scss'
})
export class ImpactStats {
  private readonly host = inject(ElementRef<HTMLElement>);

  /*
   * Only figures we can stand behind. TODO: add a confirmed
   * membership figure, e.g. { value: 40000, suffix: '+', label: 'Members' }.
   */
  readonly stats: Stat[] = [
    { value: new Date().getFullYear() - SITE.founded, suffix: '+', label: 'Years serving educators' },
    { value: SITE.founded, suffix: '', label: 'Year founded', plain: true },
    { value: 10, suffix: '', label: 'Provinces represented' },
    { value: 5, suffix: '', label: 'Core member services' }
  ];

  /** Rendered on the server at full value, so no-JS visitors and crawlers see real numbers. */
  readonly display = signal(this.stats.map(s => s.value));

  constructor() {
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      if (prefersReducedMotion() || !('IntersectionObserver' in window)) return;

      const el = this.host.nativeElement as HTMLElement;
      // Already on screen at load: leave the final numbers in place.
      if (el.getBoundingClientRect().top < window.innerHeight) return;

      this.display.set(this.stats.map(s => (s.plain ? Math.round(s.value * 0.97) : 0)));

      const observer = new IntersectionObserver(entries => {
        if (entries.some(e => e.isIntersecting)) {
          observer.disconnect();
          this.countUp();
        }
      }, { threshold: 0.4 });

      observer.observe(el);
      destroyRef.onDestroy(() => observer.disconnect());
    });
  }

  format(value: number, stat: Stat): string {
    return stat.plain ? String(value) : value.toLocaleString('en-GB');
  }

  private countUp(): void {
    const from = this.display();
    const duration = 1600;
    const start = performance.now();

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 4);

      this.display.set(
        this.stats.map((s, i) => Math.round(from[i] + (s.value - from[i]) * eased))
      );

      if (t < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  }
}
