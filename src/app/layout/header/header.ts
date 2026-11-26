
import { Component, ElementRef, afterNextRender, inject, signal, viewChild } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationStart, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { filter } from 'rxjs';

import { ScrollState } from '../../core/scroll-state';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.html',
  styleUrl: './header.scss',
  host: {
    '(document:keydown.escape)': 'menuOpen.set(false)'
  }
})
export class Header {
  protected readonly scroll = inject(ScrollState);

  menuOpen = signal(false);

  /** True when the logo image can't be displayed; the text brand shows instead. */
  readonly logoFailed = signal(false);

  private readonly logo = viewChild<ElementRef<HTMLImageElement>>('logo');

  links = [
    { label: 'Home', path: '/' },
    { label: 'About ZIMTA', path: '/about' },
    { label: 'Leadership', path: '/leadership' },
    { label: 'Membership', path: '/membership' },
    { label: 'Member Services', path: '/services' },
    { label: 'News & Events', path: '/news' },
    { label: 'Contact Us', path: '/contact' }
  ];

  constructor() {
    inject(Router).events
      .pipe(filter(e => e instanceof NavigationStart), takeUntilDestroyed())
      .subscribe(() => this.menuOpen.set(false));

    // With server rendering the image may fail before Angular hydrates and
    // the (error) listener is attached, so check its state once in the browser.
    afterNextRender(() => {
      const img = this.logo()?.nativeElement;
      if (img && img.complete && img.naturalWidth === 0) {
        this.logoFailed.set(true);
      }
    });
  }

  toggleMenu() {
    this.menuOpen.update(open => !open);
  }
}
