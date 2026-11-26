import { inject } from '@angular/core';
import { RenderMode, ServerRoute } from '@angular/ssr';

import { News } from './services/news';

/** Every real page is prerendered to static HTML at build time. */
const STATIC_PAGES = [
  '', 'about', 'membership', 'membership/register', 'services',
  'leadership', 'news', 'events', 'resources', 'faq', 'contact',
  'login', 'privacy', 'terms'
];

export const serverRoutes: ServerRoute[] = [
  ...STATIC_PAGES.map(path => ({ path, renderMode: RenderMode.Prerender as const })),
  {
    // Prerender one static page per article.
    path: 'news/:id',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () =>
      inject(News).getAll().map(article => ({ id: String(article.id) }))
  },
  {
    // Unknown URLs are rendered on demand with a real 404 status.
    path: '**',
    renderMode: RenderMode.Server,
    status: 404
  }
];
