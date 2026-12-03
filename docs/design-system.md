# Design System: tam-an.coop (Path B, match)

**Last updated:** 2026-12-03 · **Status: IN USE** (tokens in src/styles/global.css; built from computed styles 2026-12-03) (from the live site's Elementor kit `legacy/css/post-6.css` and screenshots in `legacy/screenshots/`). Goal: "faster, but it feels the same".

## Palette (Elementor global kit, verbatim hex)
| Token | Hex | Elementor name | Use (to be confirmed against screenshots) |
|---|---|---|---|
| `ink` | `#323335` | primary | Headings, dark text |
| `orange` | `#F98F07` | secondary | Accent / CTA |
| `muted` | `#7A7A7A` | text | Body text. **Contrast on white is ~4.3:1, just under AA 4.5:1** → propose darkening slightly (logged divergence) |
| `sky` | `#37ACEC` | accent | Accent |
| `mist` | `#F5FAFB` | custom | Section background |
| `snow` | `#FAFBFC` | custom | Section background |
| `blue` | `#1155D1` | custom | Links / brand blue |
| `blue-deep` | `#0143BB` | custom | Hover / dark blue |
| `black` | `#000000` | custom | |

## Type
- **Poppins** for everything (Elementor global: primary 600, secondary 400, text 400, accent 500). Roboto also loads (Elementor default), but the kit doesn't use it, so drop it if the screenshots confirm.
- Self-host with Fontsource (OFL, no licence issue).
- Scale: to be measured from the screenshots in Session 2.

## Layout & components (from the screenshots; confirm in Session 2)
- Blocksy header: logo, a mega/dropdown nav (PRODUCT/SERVICES → CASH AND LOANS, SAVINGS PRODUCT; WHAT'S NEW → ANNUAL REPORT, AWARDS RECEIVED, CAREER, FAQs, DOWNLOADABLES, LEGACY SAVERS; CONTACT US → COMPLAINTS/CONCERNS, MEMBER FEEDBACK FORM; ABOUT US), and a "Be a Ka Tam-an Member" CTA to `onlinemembership.tam-an.coop`
- Footer: Contact Us (address, phone, email), Quick Links, Follow Us (Facebook, YouTube), copyright
- Templates: page hero, post card grid (category archives), single-post layout (branch, loan, savings, benefit, news), counters (jquery-numerator on the homepage), a Swiper carousel, Google My Maps embed, Elementor forms, Chatway widget
- **Observed on the homepage (1440 screenshot):** a deep royal-blue top bar and section bands (LATEST NEWS, PRODUCT AND SERVICES), the dark navy countdown card and blue footer, so **blue dominates, not orange**. These blues aren't in the kit's globals (they're set per widget), so sample exact hex values from `legacy/css/post-8.css` in Session 2. Sections in order: hero slider (35TH TAM-AN BMPC GA) → **live countdown** ("127 DAYS BEFORE 36TH GENERAL ASSEMBLY") → site search bar → "Our Growth in Numbers" stat tiles (437,183 members, etc., verbatim) → FAQs/Testimonials/Trivias image cards → Latest News 3×3 cards → Product and Services 4 icons → "Sample Calculate your Loan Package" CTA (to the base44 loans app) → About Us teaser → footer
- Motion: number counters and a carousel. Reproduce them lightly with a `prefers-reduced-motion` guard

## Component library (Session 3)
| Component | Purpose |
|---|---|
| `Header` / `Footer` | Site chrome (data in src/data/nav.ts, site.ts) |
| `PageHero` | Navy title band holding the page `<h1>` |
| `Carousel` (+ `scripts/carousel.ts`) | Scroll-snap carousel: arrows, dots, optional autoplay (reduced-motion safe) |
| `HeroSlider` | Full-width homepage slides with overlay, title, text, button |
| `Countdown` | Days-until counter with an expiry message |
| `SearchBar` | Search form → /search/ (Pagefind) |
| `StatTile` | Counter tile (icon, figure, label) with count-up |
| `PromoCard` | Photo card with overlay, heading, line, arrow |
| `SectionBand` | Navy band with a centred `<h2>` |
| `NewsCard` | Image, title, excerpt, "Read Here" |
| `ServiceCard` | Icon, title, text, "Read More" |
| `BgSection` | Section with a full-bleed background photo + overlay |
| `PriceTable` | Loan/savings price table: coloured header, rate, period, feature list (eye = section, check = item), ribbon |
| `Blocks` | Renders an extracted Elementor block list (headings, divider, images, blue table rows, icon boxes, buttons, maps) |
| `PostByline` | AUTHOR / DATE / CATEGORY meta line (CSS slash separators) |
| `ListingIntro` | Listing-page `<h1>` + optional divider + intro |
| `CategoryArchive` | "Category <name>" archive: 3-column cards + WP-style pagination |
