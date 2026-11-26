import { Injectable, Injector, afterNextRender, inject } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';

import { prefersReducedMotion } from './scroll-state';

/**
 * Elements that fade/slide in as they scroll into view, on every page.
 * Siblings that match get a small stagger so card grids cascade in.
 */
const REVEAL_SELECTORS = [
  '.section-heading',
  '.section-header',
  '.about-content',
  '.about-highlights',
  '.story-content',
  '.story-visual',
  '.intro-section .container > *',
  '.intro-grid > *',
  '.cta-content',
  '.news-card',
  '.services-page .service-card',
  '.purpose-card',
  '.value-card',
  '.structure-card',
  '.leader-card',
  '.benefit-card',
  '.step-card',
  '.governance-card',
  '.eligibility-card',
  '.contact-information',
  '.form-card',
  '.map-frame',
  '.province-card',
  '.quote-card',
  '.std-page .card',
  '.timeline-item',
  '.faq-list',
  '.highlight-item',
  '.final-cta .container',
  '.leadership-cta .container',
  '.membership-banner .container',
  '.footer-about',
  '.footer-column'
].join(',');

const MAX_STAGGER_STEPS = 5;
const STAGGER_MS = 90;

@Injectable({ providedIn: 'root' })
export class ScrollReveal {
  private readonly router = inject(Router);
  private readonly injector = inject(Injector);
  private observer?: IntersectionObserver;

  /** Browser only — call from afterNextRender. */
  start(): () => void {
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      return () => {};
    }

    this.observer = new IntersectionObserver(
      entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            this.observer?.unobserve(entry.target);
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 }
    );

    this.scan();

    const sub = this.router.events
      .pipe(filter(e => e instanceof NavigationEnd))
      .subscribe(() => afterNextRender(() => this.scan(), { injector: this.injector }));

    return () => {
      sub.unsubscribe();
      this.observer?.disconnect();
    };
  }

  private scan(): void {
    const viewportBottom = window.innerHeight;

    document.querySelectorAll<HTMLElement>(REVEAL_SELECTORS).forEach(el => {
      if (el.classList.contains('reveal')) return;

      // Leave anything already on screen alone so there's no flash on load.
      if (el.getBoundingClientRect().top < viewportBottom) return;

      const siblings = el.parentElement
        ? Array.from(el.parentElement.children).filter(c => c.matches(REVEAL_SELECTORS))
        : [];
      const index = Math.max(0, siblings.indexOf(el));
      el.style.setProperty('--reveal-delay', `${Math.min(index, MAX_STAGGER_STEPS) * STAGGER_MS}ms`);

      el.classList.add('reveal');
      this.observer?.observe(el);
    });
  }
}
