# SEO: tam-an.coop

**Last updated:** 2026-12-03 · Mode: rebuild (parity first, then improve) · Source: raw-curl capture `legacy/raw/` (2026-12-03)

## 1. Parity capture (what the live site emits)
| Signal | Live site | Rebuild |
|---|---|---|
| `<title>` | `PAGE – TAM-AN BMPC` on every page. Homepage: `TAM-AN BMPC – Let's build A Better Future Together Ka Tam-an`. 17–107 chars | Reproduce verbatim at launch. Rewrites are deferred to seo mode (needs GSC data) |
| Meta description | **None on any URL** | Parity = none. Hand-written descriptions need client-approved copy (§2.1), so they're deferred to seo mode |
| Canonical | Self-referencing, absolute, trailing slash, on every URL | Reproduce (`SeoHead`) |
| Robots meta | `max-image-preview:large` everywhere | Reproduce |
| `html lang` | `en-US` | ❓ `en-PH` proposed (a logged divergence) |
| OG / Twitter | **None** | Add: `og:title`/`og:url`/`og:type`/`og:image` from existing titles and images (no new copy) |
| JSON-LD | **None** | Add a minimal `@graph`: `Organization` + `WebSite` + `WebPage`, using NAP only once the client confirms it (see the conflicts in content-inventory) |
| H1 | 152 / 170 URLs have **no `<h1>`**; `/awards-received/` has 2, `/legacy-savers/` has 5 | Exactly one `<h1>` per page, using the page's existing visible heading text (re-tagging, not new copy) |
| robots.txt | `Disallow: /wp-admin/` + `Sitemap: https://tam-an.coop/wp-sitemap.xml` | `public/robots.txt` advertising `/sitemap-index.xml`. 301 `/wp-sitemap.xml` and its children to it |
| Sitemap | Core WP sitemap, 170 URLs including author archives | `@astrojs/sitemap`, curated (no author archives or redirects) |
| Origin funnel | http / www / http+www → `https://tam-an.coop/` (1 hop) | Vercel: apex is primary, `www` is a redirect domain (http+www = 2 hops, expected) |
| Trailing slash | Always | `trailingSlash: 'always'` |
| 404 | A real 404 | A real 404 page |
| Analytics | None | Per kickoff (default: cookieless Vercel Web Analytics) |

## 2. Keyword map
Deferred: no GSC data yet (client ask #1). Seeds from the site itself, not ranked: *TAM-AN BMPC*, *Tam-an cooperative*, *multi-purpose cooperative Nueva Vizcaya / Solano*, loan products by name (Bayanihan Loan, Pondo sa Pagbabago at Pagaasenso Loan…), and branch towns ("<town> branch").

## 3. Per-page plan
- Titles: verbatim from §1 at launch.
- Schema plan per template: home → `Organization` + `WebSite`; branch posts → `FinancialService`/`LocalBusiness` with `parentOrganization`, **only** with the address/phone shown on that branch page; loans/savings/benefits → `WebPage` (+ `BreadcrumbList`); news → `BlogPosting` (`datePublished` from WP); FAQs → `FAQPage` using the verbatim Q&A.

## 4. Internal links
Loans ↔ `/product-services-2/` (11 of 13: techno and walang-iwanan are only reachable via `/category/cash-and-loans/`, as on live); savings ↔ `/savings-product/` (4 of 7: arapaap, alkansaya, kiddiesavings only via the archive); benefits ↔ `/member-benefits/`; allied posts only via `/category/allied-businesses/` (the listing links to the allied *pages*). Kept as on live; flag for seo mode. Branches ↔ the `/contact_us2/` / `/contact-us/` province lists (to come).
