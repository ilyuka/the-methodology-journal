import { categoryIds } from './site';
import { getCollection, type CollectionEntry } from 'astro:content';

type Article = CollectionEntry<'approaches'>;

export async function getArticles() {
  const now = Date.now();
  const articles = await getCollection('approaches', ({ data }) =>
    data.status !== 'draft' && (data.status !== 'published' ||
      Boolean(data.publishedAt && data.publishedAt.getTime() <= now)));
  return articles.sort(({ data: a }, { data: b }) =>
    categoryIds.indexOf(a.category) - categoryIds.indexOf(b.category) ||
    a.title.localeCompare(b.title, 'en'));
}

export function publications(articles: Article[]) {
  return articles
    .filter(({ data }) => data.status === 'published' && data.publishedAt)
    .sort((a, b) => b.data.publishedAt!.getTime() - a.data.publishedAt!.getTime());
}
