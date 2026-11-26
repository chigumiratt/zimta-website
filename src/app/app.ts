
import { Component, DestroyRef, afterNextRender, computed, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { Header } from './layout/header/header';
import { Footer } from './layout/footer/footer';
import { ScrollState } from './core/scroll-state';
import { ScrollReveal } from './core/scroll-reveal';
import { Seo } from './core/seo';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Header, Footer],
  template: `
    <a class="skip-link" href="#main-content" (click)="skipToContent($event)">
      Skip to main content
    </a>

    <div class="scroll-progress" aria-hidden="true"
         [style.transform]="'scaleX(' + scroll.progress() + ')'"></div>

    <app-header />
    <div id="main-content" tabindex="-1">
      <router-outlet />
    </div>
    <app-footer />

    <button type="button" class="back-to-top"
            [class.show]="showBackToTop()"
            [attr.tabindex]="showBackToTop() ? 0 : -1"
            aria-label="Back to top"
            (click)="toTop()">
      <span aria-hidden="true">↑</span>
    </button>
  `
})
export class App {
  protected readonly scroll = inject(ScrollState);
  private readonly reveal = inject(ScrollReveal);

  protected readonly showBackToTop = computed(() => this.scroll.y() > 600);

  constructor() {
    // Runs on the server too, so prerendered pages ship with their meta tags.
    inject(Seo).start();

    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      const stopScroll = this.scroll.start();
      const stopReveal = this.reveal.start();
      destroyRef.onDestroy(() => {
        stopScroll();
        stopReveal();
      });
    });
  }

  /** In-page jump that doesn't trigger a router navigation (base href is "/"). */
  protected skipToContent(event: Event): void {
    event.preventDefault();
    const main = document.getElementById('main-content');
    main?.focus();
    main?.scrollIntoView();
  }

  protected toTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
