
import { Component, computed, effect, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';

import { News } from '../../services/news';
import { Seo } from '../../core/seo';

@Component({
  selector: 'app-news-detail',
  standalone: true,
  imports: [DatePipe, RouterLink],
  templateUrl: './news-detail.html',
  styleUrl: './news-detail.scss'
})
export class NewsDetail {

  private readonly route = inject(ActivatedRoute);
  private readonly newsService = inject(News);
  private readonly seo = inject(Seo);

  private readonly articleId = toSignal(
    this.route.paramMap.pipe(
      map(params => Number(params.get('id')))
    ),
    { initialValue: 0 }
  );

  readonly article = computed(() =>
    this.newsService.getById(this.articleId())
  );

  constructor() {
    // Give each article its own browser title and social preview.
    effect(() => {
      const item = this.article();

      this.seo.update(item
        ? {
            title: `${item.title} | ZIMTA News`,
            description: item.summary,
            image: item.image,
            type: 'article'
          }
        : {
            title: 'Article Not Found | ZIMTA',
            description: 'The requested article could not be found.'
          });
    });
  }
}
