// The only place pages read repeating content from (§19.6).
import { getCollection, type CollectionEntry } from 'astro:content';
import type { ImageMetadata } from 'astro';

export type Product = CollectionEntry<'products'>;
export type Post = CollectionEntry<'posts'>;
export type Entry = Product | Post;

const published = ({ data }: { data: { draft: boolean } }) => import.meta.env.DEV || !data.draft;
const newest = (a: Entry, b: Entry) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf();

export const getProducts = async (kind?: Product['data']['kind']) =>
  (await getCollection('products', published)).filter((p) => !kind || p.data.kind === kind).sort(newest);
export const getPosts = async (kind?: Post['data']['kind']) =>
  (await getCollection('posts', published)).filter((p) => !kind || p.data.kind === kind).sort(newest);
export const getEntries = async (): Promise<Entry[]> => [...(await getProducts()), ...(await getPosts())];

export const entryPath = (e: Entry) => e.data.path;

// Images: content refers to the original WP upload URL; the file lives in src/assets/<folder>/<yyyy-mm-name>.
const assets = import.meta.glob<{ default: ImageMetadata }>('/src/assets/**/*.{jpg,jpeg,png,webp,JPG,PNG}', { eager: true });
const byName = new Map(Object.entries(assets).map(([k, v]) => [k.split('/').pop()!, v.default]));
export function wpImage(url: string): ImageMetadata {
  const name = url.replace(/.*\/uploads\//, '').replace(/\//g, '-');
  const img = byName.get(name);
  if (!img) throw new Error(`Missing asset for ${url} (expected src/assets/**/${name})`);
  return img;
}

// Category archives: newest first, as WP orders them.
import { categories, PER_PAGE } from '../data/categories';
export async function getArchivePages() {
  const all = await getEntries();
  return categories.flatMap((category) => {
    const items = all.filter((e) => e.data.categorySlug === category.slug).sort(newest);
    const pages = Math.max(1, Math.ceil(items.length / PER_PAGE));
    return items.length === 0 ? [] : Array.from({ length: pages }, (_, i) => ({
      category, page: i + 1, pages, items: items.slice(i * PER_PAGE, (i + 1) * PER_PAGE),
    }));
  });
}
export const archivePath = (slug: string, page: number) => `/category/${slug}/${page > 1 ? `page/${page}/` : ''}`;
