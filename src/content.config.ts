// Content collections (§18.8, adapted). WordPress posts were used as six content types; each entry keeps its
// exact old URL in `path`. Text is verbatim from the live site (extracted from legacy/raw, verified by word diff).
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const path = z.string().regex(/^\/(.+\/)?$/, 'path must start and end with "/"');
const byline = z.object({ author: z.string().optional(), date: z.string().optional(), category: z.string().optional() });
const base = {
  path,
  wpTitle: z.string(),           // the live <title>, reproduced as-is (parity)
  heroTitle: z.string().optional(), // Blocksy hero <h1 class="page-title"> (only a few posts show one)
  postTitle: z.string().optional(), // WP post title as shown on the category archive card
  excerpt: z.string().optional(),   // WP auto-excerpt as shown on the archive card (verbatim)
  pubDate: z.coerce.date(),
  updatedDate: z.coerce.date().optional(),
  byline: byline.optional(),
  categorySlug: z.string(),
  draft: z.boolean().default(false),
  // Per-post colours read from the post's Elementor CSS (header, button, heading, icon background).
  accent: z.object({ header: z.string(), button: z.string(), heading: z.string(), icon: z.string() }).partial().default({}),
};

// Loans and savings: Elementor "price table" layout.
const products = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/products' }),
  schema: z.object({
    ...base,
    kind: z.enum(['loan', 'savings']),
    title: z.string(),
    subheading: z.string().optional(),
    price: z.string().optional(),
    period: z.string().optional(),
    features: z.array(z.object({ text: z.string(), heading: z.boolean().optional() })),
    ribbon: z.string().optional(),
    imageUrl: z.string().optional(),
    backdrop: z.string().optional(), // full-width faded background photo behind the product image
    brokenImageOnLive: z.string().optional(),
    matrix: z.object({ title: z.string(), columns: z.array(z.string()), rows: z.array(z.array(z.string())) }).optional(),
    back: z.object({ label: z.string(), href: z.string(), liveHref: z.string().optional() }),
  }),
});

const block: z.ZodType<unknown> = z.lazy(() =>
  z.discriminatedUnion('type', [
    z.object({ type: z.literal('heading'), level: z.string(), text: z.string() }),
    z.object({ type: z.literal('divider'), src: z.string() }),
    z.object({ type: z.literal('image'), src: z.string(), href: z.string().optional() }),
    z.object({ type: z.literal('gallery'), srcs: z.array(z.string()) }),
    z.object({ type: z.literal('text'), html: z.string() }),
    z.object({ type: z.literal('row'), cells: z.array(z.object({ html: z.string(), bg: z.string().optional(), weight: z.number().optional() })) }),
    z.object({ type: z.literal('columns'), cols: z.array(z.array(block)) }),
    z.object({ type: z.literal('iconBox'), title: z.string().nullable(), text: z.string().nullable(), icon: z.string(), stacked: z.boolean().optional() }),
    z.object({ type: z.literal('button'), label: z.string(), href: z.string().nullable(), liveHref: z.string().optional() }),
    z.object({ type: z.literal('map'), src: z.string(), title: z.string() }),
    z.object({ type: z.literal('video'), settings: z.string() }),
  ]),
);

// Benefits, allied businesses, branches, news: generic Elementor block list.
const posts = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/posts' }),
  schema: z.object({
    ...base,
    kind: z.enum(['benefit', 'allied', 'branch', 'news']),
    blocks: z.array(block),
    brokenImagesOnLive: z.array(z.string()).optional(),
  }),
});

export const collections = { products, posts };
