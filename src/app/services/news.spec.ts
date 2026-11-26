
import { Component, computed, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';

import { News } from './news';
import { NewsCategory } from '../models/news-article';

@Component({
  selector: 'app-news-page',
  standalone: true,
  imports: [DatePipe, RouterLink],
  templateUrl: '../pages/news-page/news-page.html',
  styleUrl: '../pages/news-page/news-page.scss'
})
export class NewsPage {
  private readonly newsService = inject(News);

  readonly articles = this.newsService.getAll();

  readonly categories = [
    'All',
    'Announcements',
    'Education',
    'Events',
    'Professional Development'
  ] as const;

  readonly selectedCategory =
    signal<'All' | NewsCategory>('All');

  readonly searchTerm = signal('');

  readonly filteredArticles = computed(() => {
    const category = this.selectedCategory();
    const query = this.searchTerm().trim().toLowerCase();

    return this.articles.filter(article => {
      const matchesCategory =
        category === 'All' ||
        article.category === category;

      const matchesSearch =
        !query ||
        article.title.toLowerCase().includes(query) ||
        article.summary.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  });

  selectCategory(category: 'All' | NewsCategory): void {
    this.selectedCategory.set(category);
  }

  updateSearch(value: string): void {
    this.searchTerm.set(value);
  }
}
