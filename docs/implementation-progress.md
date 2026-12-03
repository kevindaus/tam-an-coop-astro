# Implementation Progress
**Last Updated:** 2026-12-03 · **Mode:** rebuild

## Current Focus
**Working on:** **Redesign** ("Modern Cooperative Banking", docs/tam-an-ui-ux-pro-max-redesign-brief.md). The design system, chrome, homepage and all 43 built pages are done; the remaining pages get built directly in the new design.
**Next steps:** client sign-off on the copy and calculator items below → the 78 branches + branch locator (`/contact_us2/`, `/contact-us/`; filter by province, verified address/phone only, directions from each branch's own map embed) → the 15 news posts + `/news/` + RSS + `/feed/` → FAQs (searchable accordion + FAQPage), downloadables, awards, hiring, annual book, the 7 allied pages, testimony, trivias → forms (Postmark).
**Last completed:** **Redesign, phase 1** (2026-12-03; merged to `main` and live on https://tam-an-coop-astro.vercel.app/, still noindex): tokens, components and motion (docs/design-system.md); new header/footer and the five-group nav; the homepage rebuilt to brief sections A–L; product and post templates; the 5 listings, About, the archives, 404 and search restyled; new `/loan-calculator/`. QA: `astro check` 0 errors · overflow 0 at 390/1440 on every template · calculator, menus (keyboard + Escape) and reduced motion tested in Playwright, no page errors · word diff: every inner page keeps all live words (reordering only) · Lighthouse mobile (gzip static server): Perf 97–100, A11y 100, BP 96 (local-only `_vercel` 404), SEO 92 (meta descriptions, deliberate), CLS ≤ 0.016.

## Page Status
Full list: docs/content-inventory.md + docs/redirects.md (170 URLs).
| Group | Count | Template | Status |
|---|---|---|---|
| Pages | 37 (5 → 301, 2 duplicates) | page | 🔍 |
| Branches | 78 | `branches` collection | 🔍 |
| Loans / savings / allied / benefits | 13 / 8 (7 + `-2` → 301) / 6 / 4 | `products` + `posts` collections, `[...path].astro` | ✅ |
| Listings `/product-services/`, `/product-services-2/`, `/savings-product/`, `/member-benefits/`, `/allied-businesses/` | 5 | pages | ✅ |
| News | 15 | `news` collection | 🔍 |
| Category archives | 6 (+ `/page/N/`) | `category/[cat]/` + `page/[n]` | 🚧 4 of 6 built (branch + news come with their collections) |
| Author archives | 3 | 301 → /news/ | ✅ (vercel.json) |
| `/` | 1 | page (redesign A–L) | ✅ |
| `/loan-calculator/` (new) | 1 | page | ✅ (method awaiting client) |
| `/about-us/` | 1 | page | ✅ |
| `/search/` (new, noindex) | 1 | Pagefind | ✅ |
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

- 2026-12-03 **Search → Pagefind**: a static index of `<main>` at build time. The homepage search bar and the new `/search/` page (noindex, not in the sitemap) replace WP's `/?s=`. `/?s=foo` 301s to `/search/?q=foo`. The header search icon isn't reproduced yet.
- 2026-12-03 Homepage slider: the two image-only slides whose caption was a lone "." have that "." dropped (template placeholder, §10.2). The slider is now a scroll-snap carousel (autoplay 7s, paused on hover/focus, off under reduced motion) instead of Swiper.
- 2026-12-03 Homepage counters render the real figures in the HTML (live renders 0 and counts up with JS). The count-up is kept as progressive enhancement.
- 2026-12-03 Homepage `<h1>` = the first slide's title "TAM-AN BMPC" (the live homepage has no h1). The /about-us/ h1 = "Three Decades of God's Unfailing Grace" (live h2). The About pull-quote paragraphs were `<h5>` live and are now `<p>` (same words, same order).
- 2026-12-03 Zero-width spaces after "NOW OPEN!" / "OILS!" in two homepage news titles were dropped. The news card titles are `<h3>` under the section `<h2>` (live: all h2). The loan-calculator line ("Sample Calculate your Loan Package…") is an `<h2>` (live h4, to avoid a skipped level).
- 2026-12-03 Alt text written for all content images (WP left them empty). The board/officer and vision/mission/goal/values alt text is **transcribed from the text printed on each image**; check the spellings with the client.
- 2026-12-03 Screen-reader-only suffixes on repeated link text ("Read Here: <title>", "Read More: <title>", "READ MORE: About Us"): permitted descriptive-link wording.
- 2026-12-03 Two oversized originals were downscaled to 2560px before import (about hero 8256px, core-values 8000px).

- 2026-12-03 **Collections (§18.8, adapted)**: WP posts are extracted from `legacy/raw` into JSON (`src/content/products/*.json`: price-table fields; `src/content/posts/*.json`: an Elementor block list). Text is verbatim; text-editor HTML is sanitised to p/br/strong/em/a/lists. Every post renders at its old root URL through `src/pages/[...path].astro`, which throws on duplicate paths. Per-post colours (price-table header, button, heading, icon) are read from each post's Elementor CSS.
- 2026-12-03 Post `<h1>`: the price-table heading (loans/savings) or the first heading (benefits/allied). `/paid-up-share-capital/` keeps its Blocksy hero title as the `<h1>`, so its price-table heading becomes an `<h2>`. Benefit/allied secondary headings stay `<h2>`; icon-box titles become `<h2>` (live: h3 under no h2).
- 2026-12-03 Broken images on live are **omitted**: `TBMPC_TIME-DEPOSIT.jpg` (time deposit), `10-WALANG-IWANAN-NEGOSYO-LOAN.jpg`, `TAM-AN-COMMERCIAL-STALLS-1.jpg`, `TAM-AN-AGRITECH-TOURISM-AND-TRAINING-CENTER-1.jpg` (all 404 at origin). Recorded per entry (`brokenImageOnLive`, `brokenImagesOnLive`). The client may want to re-upload them.
- 2026-12-03 `/emergency-loan/`: the price table's fractional part "5sdfsdfsdfsdfdsf" (placeholder text) is rendered at `font-size: 0` on live, so it's invisible and omitted. The **category archive excerpt shows it visibly**, so it's kept verbatim there. **Client:** ask whether the "2" rate is right and remove the junk text.
- 2026-12-03 The author avatar (Gravatar) in post bylines and the author archive links are dropped (author archives 301 to /news/). The author name stays as plain text.
- 2026-12-03 Back buttons and listing links point straight at final URLs (live links go through WP old-slug 301s such as `/product-services-2/savings-product/`). Those old nested paths now 301 in vercel.json too.
- 2026-12-03 Listing pages: the savings and benefit cards are one link (image + label) instead of two. The loan grid images get alt text = each loan's own title. Image alt elsewhere is empty (decorative, the label is adjacent). The savings band background is one photo at 50% white overlay (live: Elementor overlay 0.5).
- 2026-12-03 Product backdrop photos: the Elementor scroll motion effect is dropped (static, at 15% opacity to match the look). The divider "swoosh" PNGs are reused as-is.
- 2026-12-03 Category archives: Blocksy's 10-per-page pagination is reproduced at `/category/<slug>/page/N/`, excluded from the sitemap (WP's wasn't listing them either). `/category/savings-and-product/` shows 7 cards (live: 8, including the `time-deposit-2` duplicate that now 301s).
- 2026-12-03 **Open (contrast, brand colours):** the live accent colours fail WCAG AA in places: orange `#F98F07` text/buttons with white (2.2:1), the white text on `#2872fa` benefit cells at 12–13px (4.2:1), and the sky-blue "POPULAR" ribbon. Lighthouse A11y is still 96 (target ≥ 95), but WCAG 2.2 AA isn't fully met. **Needs a decision** (darken the accents slightly, as with the grey, or keep them for brand fidelity).

## Copy Awaiting Approval (new mode)
- n/a (rebuild)

## Blockers (external)
- GSC export · Postmark (check Northbase's account first; else verify the domain + TO addresses) · DNS contact at Domains.coop · Sucuri owner · Chatway confirmation · NAP conflicts + `/elementor-877/` (see content-inventory)

## Known Issues & Tech Debt
1. Sucuri returned an origin 502 once during capture (the REST pages call). Keep request rates low.
2. `onlinemembership.tam-an.coop` (A 124.105.199.58) must survive the DNS cutover (docs/deployment.md).
3. The footer `⍌` glyph isn't in Poppins, so it falls back to a system font (same as live). It shows as a box in headless Chromium only.
4. `/feed/` → `/rss.xml` gets added with the news collection.
5. SEO score stays at 92 until meta descriptions are written (seo mode, needs approved copy).
6. Homepage stats ("AS OF AUGUST 2026") and the countdown are time-sensitive; the client must keep them updated. They're hardcoded in src/pages/index.astro.

## Session Log
### 2026-12-03: Session 4a, products / benefits / allied
- Extractors (scratchpad, BeautifulSoup): price table, Elementor block walker (rows → cells with bg + font weight, columns, icon boxes stacked/default), byline, archive cards (title + excerpt). Images: originals → src/assets/{products,posts,listings,dividers}/ (`wpImage()` maps WP URLs to assets).
- New: content.config.ts (`products`, `posts`), lib/content.ts, `[...path].astro`, PriceTable, Blocks, PostByline, ListingIntro, CategoryArchive, data/categories.ts. vercel.json: +2 old-slug redirects.
### 2026-12-03: Session 3, homepage + about
- Components: HeroSlider, Carousel (+ scripts/carousel.ts), Countdown, SearchBar, StatTile, PromoCard, SectionBand, NewsCard, ServiceCard, BgSection. Images: originals from wp-content/uploads → src/assets/{home,about}/.
- Verified: word diff, Playwright 1440/390 (no overflow), Lighthouse.
### 2026-12-03: Session 2, hosting
- Repo pushed to GitHub, imported into Vercel by the user. Preview checks passed (see Last completed).
### 2026-12-03: Session 2, scaffold (local)
- Astro 7.4 minimal template, Tailwind v4, @astrojs/sitemap, motion, @vercel/analytics, Fontsource Poppins, Node 22 pinned.
- Tokens sampled from the live computed styles (Playwright) + the Elementor kit. Header/footer verified against the live site at 1440 and 390 (dropdown and mobile menu work; no horizontal overflow).
### 2026-12-03: Kickoff + Session 1 discovery
- Hand probe: WP 6.9.1, Blocksy + Elementor Pro 4.4.1, Sucuri WAF, no SEO plugin, no analytics, Google Workspace mail, no Postmark.
- Captured 170 URLs, REST posts/pages/media/categories, kit CSS and Playwright screenshots into `legacy/`.
- Wrote kickoff, content-inventory, redirects, seo, design-system (draft).

### Redesign (2026-12-03): decisions & divergences
- **Design intent changed: match → redesign** at the user's direction (brief: docs/tam-an-ui-ux-pro-max-redesign-brief.md, UI/UX Pro Max workflow). Palette: brand blue deepened + restrained gold + ivory (user choice "Brand blue + gold"). Inter (body) + Manrope (display), self-hosted variable fonts; Poppins removed. Every per-page Elementor colour (headings, price-table headers, buttons, benefit-table blues) is replaced by the system tokens.
- **Navigation** regrouped into five menus (About Us, Products & Services, News & Updates, Member Resources, Contact) + "Become a Member" CTA (live label: "Be a Ka Tam-an Member", same URL). Menu labels like "Cash and loans", "Savings products", "Leadership", "Branches & contact" are UI wayfinding, not page copy. Utility bar adds FAQs, Downloadables, Find a branch, Search.
- **Homepage** rebuilt to brief §9 sections A–L. Removed vs live: the 7-slide carousel (its facts reappear as hero text), news cards 5–9 (they stay on /news/), the "CALCULATE Sample Calculate your Loan Package" teaser (replaced by the working estimator), per-card "Read Here / Learn More / Visit News" buttons (whole cards are links). h1 is now the brief's tagline (was the slide title "TAM-AN BMPC"). Statistics are the live figures (count-up kept, real value in HTML). Section H lists the 12 provinces from /contact_us2/ and links there until the locator is built.
- **Testimonials**: none are shown; the Community section links to /testimony/ (brief: authentic only).
- **Product pages** use the new template: published rate/term as stat panels, one card per published heading (QUALIFICATIONS, REQUIREMENTS, INTEREST RATE…), time-deposit matrix as a real table, "Popular" ribbon as a badge, related products, CTA. The faint full-width backdrop images are dropped. Text verbatim; only order changed (word diff = reordering).
- **Benefit/allied posts**: the swoosh divider images become a gold rule; benefit tables keep their two-column label/value structure (bold cells → blue labels); icon boxes become cards.
- **Listings**: `/product-services-2/` cards now show each loan's own published title, purpose, rate and term under its image, and add Techno and Walang Iwanan (not on the live grid, but published products). `/product-services/` shows the loans card first (bento lead). `/savings-product/` adds a comparison built from each product's published features.
- **About**: the two carousels became grids (no autoplay); the board grid has the anchor `#leadership` (nav "Leadership").
- **Loan calculator** (new; user choice "Build, method flagged"): rates/terms only from the published loan pages (build fails if a page changes and stops matching, `src/lib/loans.ts`); Rice and Emergency excluded; shows add-on and diminishing-balance estimates side by side with "estimate, not a quotation" notices and a link to the official app https://tbmpc-loans.base44.app. ⚠ **Client must confirm the method** (or which one to show) before launch.
- **Chatway** now loads after page load + idle (or first interaction) instead of at parse time: same widget, ~800 KB off the critical path.
- **₱ glyph** served from a local system font (`Peso Sign` @font-face, unicode-range U+20B1) so pages with amounts don't download Inter latin-ext.
- `build.inlineStylesheets: 'always'` (one ~15 KB gz stylesheet, inlined to drop a render-blocking request).
- Above-the-fold cards are never hidden behind the reveal script (first row has no `data-reveal`); the hero image animates by transform only so LCP paints at full size.

### Copy Awaiting Approval (client)
New lines from the brief or written for the redesign; all are marked ✎ in the source. Facts, figures and product text are unchanged.
- Hero: "Let’s build a better future together." (h1) · "Your trusted cooperative partner in savings, financial services, and community development." · "TAM-AN BMPC · Since 1991" · "Explore Products & Services"
- Section headings: "Financial services for every stage of life." · "Why become a Ka Tam-an member?" (+ the three point titles and the summary line "Savings deposits from an initial deposit of P100.00, and loan products for personal, business, farming, housing and vehicle needs.") · "Three decades of growing together" · "Compare our savings at a glance" / "Compare rates and balances" · "Find a branch near you" + "85 branches across 12 provinces, with the Business Operations Head Office in Solano, Nueva Vizcaya." · "News and announcements" · "Stories, answers and Ka Tam-an knowledge"
- Final CTA (every page): "Be part of something bigger." / "Become a Ka Tam-an member and start building a better future together." / "Register Today"
- Product pages: "How to avail" (1 Be a Ka Tam-an member · 2 Prepare the qualifications and requirements listed on this page · 3 Visit or call your nearest branch), "Questions?", "Other loan/savings products", buttons "Estimate payments", "Ask a branch"
- Calculator: all labels, the three notices and the /loan-calculator/ intro and method explanation
- Footer description (from the live slide text, now in the footer)

