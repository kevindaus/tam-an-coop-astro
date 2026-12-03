# Implementation Progress
**Last Updated:** 2026-12-03 · **Mode:** rebuild

## Current Focus
**Working on:** Session 3 (homepage + /about-us/), not started.
**Next steps:** build the homepage + /about-us/ verbatim (re-curl live), establishing the component library. Check that Vercel Web Analytics is collecting.
**Last completed:** **Session 2**: the scaffold is deployed to https://tam-an-coop-astro.vercel.app/ (Vercel ← GitHub main). Verified 2026-12-03: all 6 security headers, `X-Robots-Tag: noindex` on *.vercel.app, every vercel.json redirect returns 301 to the right target, a slashless URL gets a 308 to the slash form, real 404, robots/sitemap/og image all 200, `lang=en-PH`, Chatway + Analytics scripts present.

## Page Status
Full list: docs/content-inventory.md + docs/redirects.md (170 URLs).
| Group | Count | Template | Status |
|---|---|---|---|
| Pages | 37 (5 → 301, 2 duplicates) | page | 🔍 |
| Branches | 78 | `branches` collection | 🔍 |
| Loans / savings / allied / benefits | 13 / 8 / 6 / 4 | collections | 🔍 |
| News | 15 | `news` collection | 🔍 |
| Category archives | 6 | collection listings | 🔍 |
| Author archives | 3 | 301 → /news/ | ✅ (vercel.json) |
| `/` | 1 | placeholder (noindex) | 🚧 |
Legend: 🔍 Researched · ✏️ Drafting · 🚧 Building · ✅ Built · ⏭️ Removed

## Decisions & Divergences
- 2026-12-03 Design intent: **match current** (Path B). Hosting Vercel, new repo `northbase/tam-an-coop`, client controls DNS, the two Elementor forms are rebuilt on Postmark, Chatway is kept, no fixed launch date.
- 2026-12-03 The project folder is `tam-an-cool-astro` (the playbook slug would be `tam-an-coop`). Kept as-is.
- 2026-12-03 Probe run by hand (`kickoff/probe.mjs` is missing on this machine). There's no `fleet/sites.json`, so no pipeline entry.
- 2026-12-03 **Session 1 approved** (user: "next", taken as approval of the recommendations):
  - `html lang` `en-US` → **`en-PH`** (og:locale `en_PH`), because the cooperative is in the Philippines.
  - **One `<h1>` per page** from the page's existing heading/title text (152/170 live URLs have none; 2 have several).
  - Body grey `#7A7A7A` → **`#6E6E6E`** (5.1:1 contrast; the original was 4.3:1, failing AA).
  - **OG tags + a minimal JSON-LD `@graph`** added (Organization/WebSite/WebPage). Org telephone/email/address are left out until the NAP is confirmed.
  - 301s: `/home-2/`, `/home-3/` → `/`; `/time-deposit-2/` → `/time-deposit/`; author archives → `/news/`; the 4 empty pages (`/online-banking-login/`, `/membership/`, `/membership/online-membership/`, `/view-applicatio-status/`) → `https://onlinemembership.tam-an.coop/`; `/wp-sitemap*.xml` → `/sitemap-index.xml`.
- 2026-12-03 **Repo on GitHub** (`kevindaus/tam-an-coop-astro`) instead of the playbook default, GitLab `northbase/<slug>`, at the user's direction. `main` pushed.
- 2026-12-03 **Search** (the live header icon + homepage search bar): not in the Session 2 chrome yet. Still to decide: drop it or add Pagefind. Omitted from the 404 page for the same reason.
- 2026-12-03 Default OG image `public/og-default.jpg` generated from the footer co-op logo on the footer blue (no new copy).
- 2026-12-03 Favicons reuse the live WP site icon (32/180/192/512). The live `favicon.ico` wasn't reproduced (PNG icons only).
- 2026-12-03 Added a "Skip to content" link and "Menu" (screen-reader label on the mobile toggle): permitted a11y wayfinding.
- 2026-12-03 Fonts: self-hosted Poppins (Fontsource, static weights) replaces Google Fonts CDN Poppins + unused Roboto.

## Copy Awaiting Approval (new mode)
- n/a (rebuild)

## Blockers (external)
- GSC export · Postmark (check Northbase's account first; else verify the domain + TO addresses) · DNS contact at Domains.coop · Sucuri owner · Chatway confirmation · NAP conflicts + `/elementor-877/` (see content-inventory)

## Known Issues & Tech Debt
1. Sucuri returned an origin 502 once during capture (the REST pages call). Keep request rates low.
2. `onlinemembership.tam-an.coop` (A 124.105.199.58) must survive the DNS cutover (docs/deployment.md).
3. The footer `⍌` glyph isn't in Poppins, so it falls back to a system font (same as live). It shows as a box in headless Chromium only.
4. `/feed/` → `/rss.xml` gets added with the news collection.

## Session Log
### 2026-12-03: Session 2, hosting
- Repo pushed to GitHub, imported into Vercel by the user. Preview checks passed (see Last completed).
### 2026-12-03: Session 2, scaffold (local)
- Astro 7.4 minimal template, Tailwind v4, @astrojs/sitemap, motion, @vercel/analytics, Fontsource Poppins, Node 22 pinned.
- Tokens sampled from the live computed styles (Playwright) + the Elementor kit. Header/footer verified against the live site at 1440 and 390 (dropdown and mobile menu work; no horizontal overflow).
### 2026-12-03: Kickoff + Session 1 discovery
- Hand probe: WP 6.9.1, Blocksy + Elementor Pro 4.4.1, Sucuri WAF, no SEO plugin, no analytics, Google Workspace mail, no Postmark.
- Captured 170 URLs, REST posts/pages/media/categories, kit CSS and Playwright screenshots into `legacy/`.
- Wrote kickoff, content-inventory, redirects, seo, design-system (draft).
