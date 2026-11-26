import { DOCUMENT, Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';

import { SITE } from './site-info';

export interface SeoData {
  title?: string;
  description?: string;
  image?: string;
  type?: 'website' | 'article';
}

/**
 * Keeps <meta name="description">, Open Graph / Twitter tags and the
 * canonical link in sync with the current route. Routes supply text via
 * `data: { description }`; pages with dynamic content (news articles)
 * call `update()` themselves.
 */
@Injectable({ providedIn: 'root' })
export class Seo {
  private readonly meta = inject(Meta);
  private readonly title = inject(Title);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly document = inject(DOCUMENT);

  start(): void {
    this.router.events
      .pipe(filter(e => e instanceof NavigationEnd))
      .subscribe(() => {
        let child = this.route.firstChild;
        while (child?.firstChild) child = child.firstChild;

        const description = child?.snapshot.data['description'];

        // Routes without a description (news articles) set their own tags.
        if (description) {
          this.update({ description });
        }
      });
  }

  update(data: SeoData): void {
    if (data.title) {
      this.title.setTitle(data.title);
    }

    const title = data.title ?? this.title.getTitle();
    const description = data.description ?? SITE.description;
    const image = SITE.url + (data.image ?? '/images/zimta-hero.jpeg');
    const path = this.router.url.split(/[?#]/)[0];
    const url = SITE.url + (path === '/' ? '' : path);

    const tags: Record<string, string> = {
      description,
      'og:title': title,
      'og:description': description,
      'og:image': image,
      'og:url': url,
      'og:type': data.type ?? 'website',
      'twitter:title': title,
      'twitter:description': description,
      'twitter:image': image
    };

    for (const [key, content] of Object.entries(tags)) {
      const attr = key.includes(':') && key.startsWith('og') ? 'property' : 'name';
      this.meta.updateTag({ [attr]: key, content }, `${attr}="${key}"`);
    }

    let canonical = this.document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = this.document.createElement('link');
      canonical.rel = 'canonical';
      this.document.head.appendChild(canonical);
    }
    canonical.href = url;
  }
}
