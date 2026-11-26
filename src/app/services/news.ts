
import { Injectable } from '@angular/core';
import { NewsArticle } from '../models/news-article';

@Injectable({
  providedIn: 'root'
})
export class News {

  private readonly articles: NewsArticle[] = [
    {
      id: 1,
      title: 'Supporting Quality Education in Zimbabwe',
      summary:
        'An overview of the importance of teacher support and quality education.',
      content: [
        'Teachers play an essential role in the development of communities and the future of education in Zimbabwe.',
        'Professional representation, access to resources and continuous development can help educators fulfil their responsibilities.',
        'This is demonstration content for the ZIMTA website and will be replaced with approved news articles.'
      ],
      category: 'Education',
      publishedAt: '2026-11-10',
      image: '/images/news/education.jpeg',
      featured: true
    },
    {
      id: 2,
      title: 'Professional Development for Educators',
      summary:
        'Exploring opportunities for continuous learning and professional growth.',
      content: [
        'Continuous professional development supports educators in adapting to new teaching methods and changing educational needs.',
        'Workshops, peer learning and professional resources can contribute to effective classroom practices.',
        'This article is placeholder content and does not announce an actual ZIMTA event.'
      ],
      category: 'Professional Development',
      publishedAt: '2026-11-05',
      image: '/images/news/training.jpeg'
    },
    {
      id: 3,
      title: 'The Importance of Teacher Representation',
      summary:
        'Understanding how professional associations support educators.',
      content: [
        'Professional associations provide opportunities for educators to engage collectively on issues affecting their profession.',
        'Representation and dialogue can support professional interests and improvements in education.',
        'This is demonstration content awaiting official ZIMTA editorial material.'
      ],
      category: 'Announcements',
      publishedAt: '2026-10-28',
      image: '/images/news/membership.jpeg'
    },
    {
      id: 4,
      title: 'Connecting Teachers Through Professional Events',
      summary:
        'How professional gatherings encourage collaboration and shared learning.',
      content: [
        'Professional events create opportunities for educators to exchange experiences and learn from one another.',
        'This demonstration article illustrates how event-related stories will appear on the website.',
        'Actual ZIMTA event announcements will include verified dates, venues and registration information.'
      ],
      category: 'Events',
      publishedAt: '2026-10-20',
      image: '/images/news/training.jpeg'
    }
  ];

  getAll(): NewsArticle[] {
    return [...this.articles].sort(
      (a, b) =>
        b.publishedAt.localeCompare(a.publishedAt)
    );
  }

  getById(id: number): NewsArticle | undefined {
    return this.articles.find(article => article.id === id);
  }
}
