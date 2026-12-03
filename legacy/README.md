# legacy/

Reference only. Verbatim source is the live HTML, re-fetched when building each page. Never trust paraphrased markdown here.

Captured 2026-12-03 (read-only, ~1 req/s):
- `raw/<slug>.html`: all 170 sitemap URLs (`/` → `home.html`, `/a/b/` → `a__b.html`); `capture-log.txt` has the status codes (all 200)
- `posts/`, `pages/`, `media/`: WP REST JSON (posts with `_embed`, categories, pages, media library: 477 items)
- `css/post-6.css`: the Elementor global kit (colours, typography); `post-8.css`: the homepage
- `screenshots/`: Playwright at real viewports 1440 and 390, after scrolling to load lazy images
- `sitemap.xml`, `sitemap-urls.txt`, `robots.txt`
- `images/`: empty. Original uploads are downloaded per page in the build sessions (§10.3)
