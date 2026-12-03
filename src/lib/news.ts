// News helpers: featured image (first image or first gallery photo), display title (first heading, else the WP title).
import { getPosts, type Post } from './content';
const flat = (bs: any[]): any[] => bs.flatMap((b) => b.type === 'columns' ? b.cols.flatMap(flat) : [b]);
export const newsImage = (p: Post): string | undefined => {
  for (const b of flat(p.data.blocks as any[])) {
    if (b.type === 'image' && !/\/liNE-\d+\.png$/i.test(b.src)) return b.src; // liNE-*.png = decorative divider strip
    if (b.type === 'gallery' && b.srcs?.length) return b.srcs[0];
  }
};
export const newsTitle = (p: Post) =>
  p.data.heroTitle ?? flat(p.data.blocks as any[]).find((b) => b.type === 'heading')?.text ?? p.data.postTitle ?? p.data.wpTitle.replace(/ – TAM-AN BMPC$/, '');
export const hasBody = (p: Post) => (p.data.blocks as any[]).length > 0;
export async function getNews() {
  return (await getPosts('news')).sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}
// Archive excerpts on live start with the headline again; show the text after it.
export const newsExcerpt = (p: Post) => {
  const e = p.data.excerpt ?? '', t = newsTitle(p);
  return e.toLowerCase().startsWith(t.toLowerCase()) ? e.slice(t.length).trim() : e;
};
