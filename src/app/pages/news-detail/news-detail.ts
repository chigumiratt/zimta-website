
import { Component, computed, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';

import { News } from '../../services/news';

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

  private readonly articleId = toSignal(
    this.route.paramMap.pipe(
      map(params => Number(params.get('id')))
    ),
    { initialValue: 0 }
  );

  readonly article = computed(() =>
    this.newsService.getById(this.articleId())
  );
}
