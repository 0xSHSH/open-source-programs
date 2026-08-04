import articlesData from '@/data/articles.json';
import type { Article } from '@/types';

const articles = articlesData as Article[];

export function getAllArticles(): Article[] {
  return articles;
}

export function getArticlesByTopic(topic: string): Article[] {
  return articles.filter((article) => article.topic === topic);
}

export function getArticleTopics(): Array<{ id: string; count: number }> {
  const counts = new Map<string, number>();
  for (const article of articles) {
    counts.set(article.topic, (counts.get(article.topic) ?? 0) + 1);
  }
  return [...counts.entries()]
    .map(([id, count]) => ({ id, count }))
    .sort((a, b) => b.count - a.count);
}
