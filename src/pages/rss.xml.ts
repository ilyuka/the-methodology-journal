import type { APIRoute } from 'astro';
import { getArticles, publications } from '../data/articles';
import { articleUrl, categories, site, url } from '../data/site';

function xml(value: string) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

export const GET: APIRoute = async (context) => {
  const origin = context.site?.origin ?? context.url.origin;
  const items = publications(await getArticles()).map(({ data }) => {
    const link = xml(new URL(articleUrl(data.slug), origin).href);
    const category = categories.find(({ id }) => id === data.category);
    return `<item>
      <title>${xml(data.title)}</title>
      <link>${link}</link>
      <guid>${link}</guid>
      <description>${xml(data.excerpt)}</description>
      <dc:creator>${xml(data.author!)}</dc:creator>
      <category>${xml(category?.title ?? data.type)}</category>
      <pubDate>${data.publishedAt!.toUTCString()}</pubDate>
    </item>`;
  });
  const feed = `<?xml version="1.0" encoding="UTF-8"?>
    <rss version="2.0" xmlns:dc="http://purl.org/dc/elements/1.1/">
      <channel>
        <title>${xml(site.title)}</title>
        <link>${xml(new URL(url(), origin).href)}</link>
        <description>${xml(site.description)}</description>
        <language>en</language>
        ${items.join('\n')}
      </channel>
    </rss>`;
  return new Response(feed, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
