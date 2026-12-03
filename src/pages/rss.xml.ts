// RSS for the news posts (replaces WordPress /feed/, rewritten to here in vercel.json). Titles/excerpts verbatim.
import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getNews, newsTitle, newsExcerpt } from '../lib/news';
export async function GET(context: APIContext) {
  const news = await getNews();
  return rss({
    title: 'TAM-AN BMPC',
    description: "Let's build A Better Future Together Ka Tam-an",
    site: context.site!,
    items: news.map((p) => ({ title: newsTitle(p), link: p.data.path, pubDate: p.data.pubDate, description: newsExcerpt(p) || undefined, author: p.data.byline?.author })),
    customData: '<language>en-PH</language>',
  });
}
