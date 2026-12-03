# Design System: TAM-AN BMPC, "Modern Cooperative Banking" (redesign)

**Last updated:** 2026-12-03 · **Status: IN USE** · Tokens: `src/styles/global.css` (`@theme`) · Motion: `src/scripts/motion.ts`
Source: docs/tam-an-ui-ux-pro-max-redesign-brief.md, worked through the UI/UX Pro Max skill (banking product type: trust navy +
gold accent, bento grids at 16–24px radius, WCAG AA, tabular figures, reduced motion). Mix: ~60% modern minimalism, ~25% bento
grid (homepage services, statistics, product hubs), ~15% financial editorial (About, news, the founding story).
Replaces the Path B "match" system (Poppins + Elementor kit colours, 2026-12-03 to the redesign).

## Colour
| Token | Hex | Use |
|---|---|---|
| `navy-950` | `#081a4d` | Footer, utility bar, dark panels (results, stat lead, CTA band) |
| `navy-900` | `#0d2a7a` | Display headings, nav text, `theme-color` |
| `blue-700` | `#1a3fb0` | Primary buttons, links, icons, selected states |
| `blue-600` | `#2350d4` | Primary hover |
| `blue-100` / `blue-50` | `#e3e9fb` / `#f0f4fd` | Tints, soft panels, table heads |
| `gold-500` | `#e3a43a` | Accent only: focus ring, rules, badges, icons on navy, the gold CTA button. **Never text on light** |
| `gold-700` | `#8a5a08` | Gold text on light (eyebrows) |
| `gold-100` | `#fbf0db` | Warm panels (assets stat, "Questions?" box) |
| `ivory` | `#f7f5ef` | Page background |
| `surface` | `#ffffff` | Cards |
| `ink` / `body` / `muted` | `#151d2e` / `#2f3747` / `#5a6375` | Headings / body / secondary text |
| `line` | `#dfe2e7` | Borders, dividers |
| `ok` / `warn` / `err` | `#1d7348` / `#8f5400` / `#b42318` | Status, always with an icon or text |

### Contrast (WCAG 2.2 AA, checked)
| Pair | Ratio |
|---|---|
| white on blue-700 | 8.8:1 |
| white on blue-600 | 6.6:1 |
| white on navy-950 | 16:1 |
| gold-500 on navy-950 | 7.6:1 |
| navy-950 on gold-500 (gold button) | 7.6:1 |
| muted on ivory | 5.5:1 |
| gold-700 on ivory | 5.4:1 |
| ok / warn / err on white | ≥ 5.8:1 |
| white/70 on navy-950 (captions) | ≥ 7:1 |
Before adding a new pairing, check it and add it here.

## Type
- **Inter Variable** (body, UI) + **Manrope Variable** (display), Fontsource, self-hosted, OFL. Latin subset only in practice;
  the ₱ sign comes from a local system font (`Peso Sign` @font-face, `unicode-range: U+20B1`) so Inter latin-ext never loads.
- Roles (utilities): `display-xl` (hero h1, clamp 36→68px), `display-lg` (page/section h1/h2, 30→48), `display-md` (24→34),
  `lede` (17→20, muted), `eyebrow` (13px caps, gold-700), `num` (tabular lining figures, for every rate, amount and count).
- Body 16px / 1.6; minimum UI text 13px; headings `text-wrap: balance`, paragraphs `pretty`.

## Layout
- `container-site` max 80rem (1280) with 20/32px gutters; `container-text` 46rem for long-form; `section-y` 64/96px.
- Reference widths 390 / 768 / 1280 / 1440 (Tailwind sm 640, md 768, lg 1024, xl 1280, 2xl 1440). No horizontal overflow at 390.
- Radius: cards `--radius-card` 20px; controls 12px; buttons pill; feature panels 32px. Shadows: `--shadow-card`, `--shadow-lift`.

## Components (`src/components/`)
| Component | Notes |
|---|---|
| `Header` | Utility bar (md+) · sticky bar, ivory/blur → white + shadow on scroll (72→64px) · disclosure dropdowns (`aria-expanded`, Escape returns focus, outside click closes, hover intent for mouse only) · mobile sheet with `<details>` groups, scroll lock. The one inline script. |
| `Footer` | Navy, logo, verbatim NAP, socials (44px), 3 link groups, copyright, member CTA |
| `PageHeader` | Breadcrumbs, eyebrow, the page h1, lede, actions slot, media slot |
| `Breadcrumbs` | `aria-current` on the last crumb; light/dark tone. Schema breadcrumbs stay in `lib/schema` |
| `SectionHeading` | Eyebrow + h2 + lede + "see all" action; `id` for `aria-labelledby` |
| `CtaBand` | Navy panel, gold primary + ghost secondary |
| `Notice` | info / warn / ok, icon + text |
| `Icon` | Lucide paths, 1.75 stroke, `aria-hidden` unless `label` |
| `StatTile` | Verified figure + label; `data-count` count-up |
| `Countdown` | Days to the General Assembly (target in the page); swaps to the expiry message |
| `LoanCalculator` | Estimator island; see below |
| `SavingsCards` | Savings comparison from each product's published features |
| `ProductDetail` | Loan/savings template |
| `Blocks` | Migrated Elementor posts (benefit tables, icon boxes, images, buttons, maps) |
| `CategoryArchive`, `PostByline`, `SearchBar` | Archives, meta line, Pagefind search box |
| `BranchCard` | One branch: name (→ page), province pill, address, tap-to-call numbers with labels, email, Directions + Branch details. `data-search`/`data-province` feed the locator |
| `BranchLocator` | Search (province/city/municipality) + province select + Clear; grouped list per province (`#province-id` anchors); `aria-live` count; empty state; "Show map" loads the My Maps iframe on demand; `?q=` / `?province=` deep links. Controls hidden without JS (full list shows) |
| `BranchDetail` | Branch page: crumbs (Branches › Province › Branch), contact card, photo (LCP, eager), lazy map, nearby branches |
| `NewsCard` | Image, category pill, date, headline (stretched link), excerpt; `size="lg"` = horizontal lead card |
| `NewsArticle` | Article: meta line, h1, featured image, body (`Blocks`), full-story button, share + copy link (`aria-live` status), More news |
FAQ pattern (`/faqs/`, product pages, homepage): native `<details>` cards with a rotating plus; search + topic chips (`has-[:checked]` radio pills) on `/faqs/`.
Buttons: `btn` + `btn-primary` (blue) · `btn-gold` (on navy) · `btn-outline` · `btn-ghost-light` (on navy); 48px tall.
Cards: `card` + `card-hover` (lift −4px, shadow, border tint, 300ms). Whole-card links use a stretched `::after` on the title link.

## Loan calculator
Data `src/data/loanCalculator.ts` (rate/term text must match the published loan page; `lib/loans.ts` fails the build if not).
Add-on: `(P + P·r·n/12) / n`. Diminishing (amortised): `P·i / (1 − (1+i)^−n)`, `i = r/12`. Amount ₱1,000–₱10,000,000 with
inline validation on blur (`aria-invalid`, message under the field); results in an `aria-live="polite"` region with a sentence
summary for screen readers. Server-rendered starting values, so the panel is never empty without JS. **Method unconfirmed (client).**

## Motion
| Pattern | Duration / easing | Where |
|---|---|---|
| Micro (buttons, links, arrows, menus) | 180–220ms, `--ease-out-soft` | everywhere |
| Card lift | 300ms | `card-hover` |
| Reveal (fade-up, stagger 60ms × `--i`) | 600ms, once, IntersectionObserver | sections, cards (`data-reveal`) |
| Mask reveal (clip-path on the image) | 900ms | feature photos (`data-reveal="mask"`) |
| Hero (staggered lines, fades, media settle) | 700–900ms, CSS only | homepage hero, `PageHeader` |
| Count-up | 1400ms easeOutCubic | verified statistics only |
| Header shrink + shadow | 300ms | on scroll > 8px |
Rules: content is hidden for reveal only once `<html class="js">` is set (no-JS shows everything); above-the-fold items never use
`data-reveal`; the hero image animates by transform only (LCP); `prefers-reduced-motion` disables every animation, transition,
reveal and count-up.
