
import { Component, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { News } from '../../services/news';

@Component({
  selector: 'app-news',
  standalone: true,
  imports: [DatePipe, RouterLink],
  templateUrl: './news.html',
  styleUrl: './news.scss'
})
export class NewsComponent {
  private readonly newsService = inject(News);

  readonly articles = this.newsService.getAll().slice(0, 3);
}
