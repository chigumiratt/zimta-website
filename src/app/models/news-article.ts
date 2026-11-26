
export type NewsCategory =
  | 'Announcements'
  | 'Education'
  | 'Events'
  | 'Professional Development';

export interface NewsArticle {
  id: number;
  title: string;
  summary: string;
  content: string[];
  category: NewsCategory;
  publishedAt: string;
  image: string;
  featured?: boolean;
}
