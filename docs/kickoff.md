# Kickoff: tam-an.coop

**Date:** 2026-12-03 · **Mode:** rebuild (`/wordpress-to-astro`) · **Playbook:** 2026.11.26
**Folder:** `tam-an-cool-astro` (playbook slug would be `tam-an-coop`) · **Repo:** `github.com/kevindaus/tam-an-coop-astro` (user-supplied, 2026-12-03)

`kickoff/probe.mjs` is not on this machine, so the checks were done by hand (read-only, about 1 request a second). `fleet/sites.json` doesn't exist on this machine either, so no pipeline entry was written.

## Probe summary

All of these were observed directly, using raw `curl` or `dig`, unless marked *(inferred)*.

### Domain, DNS, hosting
| Item | Finding |
|---|---|
| Origin funnel | `https://tam-an.coop/` is canonical. `http://`, `https://www.` and `http://www.` each 301 to it in **one hop** (`X-Redirect-By: WordPress`) |
| Edge | **Sucuri / Cloudproxy WAF** (`server: Sucuri/Cloudproxy`). A record `192.124.249.59` is Sucuri's. The origin host is behind it and unknown |
| Registrar | Domains.coop Limited. Created 2025-08-28, expires **2027-08-28** |
| DNS | NS `ns1.yoursrs.com`, `ns2.yoursrs.com` (registrar DNS). `www` is a CNAME to the apex |
| Subdomain | **`onlinemembership.tam-an.coop` → `124.105.199.58`** (openresty, a separate app). **This record must survive the cutover untouched** |
| Mail | Google Workspace (MX `smtp.google.com`). SPF `include:_spf.google.com ~all`. DMARC `p=none; adkim=s; aspf=s` |
| Postmark | No `pm-bounces` return path found, so **no Postmark on this domain yet** |
| GSC | `google-site-verification=qDfS96…` TXT is present, so GSC history exists → ask for the export |
| Other TXT | `"D2828534"` (unknown verification token, leave it alone) |
| Security headers | `X-Frame-Options: SAMEORIGIN`, `X-Content-Type-Options: nosniff`, CSP `upgrade-insecure-requests` (all from Sucuri) |

### Platform
| Item | Finding |
|---|---|
| CMS | WordPress **6.9.1** |
| Theme | **Blocksy** (+ Blocksy Companion) |
| Builder | **Elementor 4.4.1 + Elementor Pro**. The "Divi" matches were noise: they came from `divider` in inline CSS |
| Plugins seen | chatway-live-chat, easy-social-icons, pageviews-counter, survey-form-block (0 entries in REST) |
| SEO plugin | **None**. Core `wp-sitemap.xml`, canonical only. **No meta description, no OG, no JSON-LD** on the homepage. The parity floor is very low |
| `html lang` | `en-US` (the business is in the Philippines; see open questions) |
| Homepage `<title>` | `TAM-AN BMPC – Let's build A Better Future Together Ka Tam-an`. **The homepage has no `<h1>`** |
| 404 | A real 404 (`/zz-not-a-page-xyz/` → 404) |

### Content (WP REST `X-WP-Total`)
| Type | Count |
|---|---|
| Pages | 37 |
| Posts | 124 (7 categories: news-post, cash-and-loans, savings-and-product, allied-businesses, member-benefits, branch, + uncategorised) |
| Media | 477 |
| Tags | 0 |
| CPTs | `survey-form-block` (0), `e-floating-buttons` (0), `elementor_library` (templates, not content) |
| Sitemap | `wp-sitemap.xml` has 4 children (posts, pages, categories, users) and **170 URLs**: 124 posts, 37 pages, 6 categories, 3 author archives |

Posts are used as the site's content types: **78 branch posts**, 13 loan products, 8 savings products, 6 allied businesses, 4 member benefits, and 15 news posts. Junk/duplicates to disposition (details in `docs/redirects.md`): `/home-2/` (empty), `/home-3/` and `/time-deposit-2/` (exact copies), `/elementor-877/` (a second Head Office post with conflicting contact details), and 3 author archives. `/product-services-2/` and `/contact_us2/` are **in the main nav**, so they are not junk. The `-2` news posts have different content from their namesakes, so they migrate.

### Fonts, analytics, embeds, interactive
| Item | Finding |
|---|---|
| Fonts | **Poppins** (400–700) + **Roboto** via Google Fonts. Both are OFL, so **no licence check is needed**. No custom uploaded fonts found |
| Analytics | **None found** (no GA4/GTM/UA/pixel), so there's no analytics question to ask |
| Live chat | **Chatway** widget site-wide (`widgetId rWAm95VIApze`) |
| Embeds | Google **My Maps** iframe on `/contact-us/`. One YouTube link and one Facebook link (links only, not embeds) |
| Forms | **Elementor Pro forms** on `/com-form/` and `/mem-feedback/`. Search forms (Blocksy + Elementor). No CAPTCHA seen |
| Spam protection | None visible on the forms; Sucuri WAF at the edge |
| External apps (link-outs) | `onlinemembership.tam-an.coop`, `tbmpc-loans.base44.app`, `3rdka-tam-an-spf.netlify.app`, an AppSheet app, a Google Drive membership form (`/downloadables/`) |
| Empty pages | `/online-banking-login/`, `/membership/online-membership/` and `/view-applicatio-status/` all render an **empty** `entry-content` |
| Shop / booking / member area / multilingual | None on the WP site. The member-facing apps are external |

## Answers (decisions)
| Decision | Answer |
|---|---|
| Design intent | **Match current** (§14 Path B) |
| Vibe | n/a (match) |
| Hosting | **Vercel** |
| Repo | **Create** `northbase/tam-an-coop` (the user creates it or approves it) |
| DNS | **The client controls it** (Domains.coop / yoursrs.com) |
| Analytics | None found, so not asked. Default per §8 (cookieless Vercel Web Analytics) unless told otherwise |
| Forms | **Rebuild both** (`/com-form/`, `/mem-feedback/`) as Astro forms sending through Postmark |
| Chatway | **Keep**: load the widget on the new site |
| Empty pages | Not retired, so they need a disposition in Session 1's approval (see open questions) |
| Branch / product posts | Not chosen as a scope flag. Per §10.4 the playbook default is content collections with the original URLs anyway |
| Launch date | **None fixed** |

## Client asks
1. **Search Console:** the 16-month export (Performance → Search results → last 16 months → Export; **Queries + Pages**), or add Northbase as a user. A verification TXT exists, so there is history worth exporting.
2. **Postmark:** *First, Northbase checks its own Postmark account for a tam-an.coop server.* If there isn't one, we need to verify `tam-an.coop` as a sender domain. That means adding DKIM and Return-Path DNS records at Domains.coop, and it can take 24h+. We also need **the TO address(es)** for each of the two forms.
3. **DNS:** who makes the cutover change at Domains.coop / yoursrs.com, or delegated access for it. They need to know that `onlinemembership.tam-an.coop` and the Google Workspace MX/SPF/DMARC records must stay as they are.
4. **Sucuri:** who manages the Sucuri WAF subscription. At cutover the apex moves off Sucuri to Vercel, so they may want to cancel it or re-point it.
5. **Chatway:** confirm the Chatway account is still active and that the widget should stay. If the account restricts domains, `*.vercel.app` previews may need adding.
6. **Logo files:** SVG versions of the logo, if they have them. Match mode can use the current PNGs, but SVG is sharper.

### Draft email (for the user to send; Claude has not sent anything)

> **Subject:** tam-an.coop rebuild: a few things we need from your side
>
> Hi [name],
>
> We've started rebuilding tam-an.coop. All your pages, branches, loan and savings products keep the same wording and the same web addresses, so nothing members or Google rely on will break. To keep things moving, could you help with the following?
>
> 1. **Google Search Console.** Please export the last 16 months of search data (Performance → Search results → set the date range to 16 months → Export, both the *Queries* and *Pages* tabs). Alternatively, add [Northbase email] as a user on the tam-an.coop property.
> 2. **Contact forms.** Your community and member-feedback forms will send through a dedicated email service (Postmark). Which email address(es) should those submissions go to? We may also need to add two DNS records to your domain so the emails are trusted; we'll send exact values.
> 3. **Domain / DNS.** Who manages the tam-an.coop domain at Domains.coop? On launch day we'll ask them to change one or two records. Your email (Google Workspace) and the online membership system (onlinemembership.tam-an.coop) won't be touched.
> 4. **Sucuri.** Who looks after the Sucuri firewall for the website? The new site won't need it, so you may be able to cancel it after launch.
> 5. **Live chat (Chatway).** Should the live chat stay on the new site? If so, please confirm the Chatway account is still active.
> 6. **Logo.** If you have the logo as an SVG or a high-resolution file, please send it over.
>
> Thanks,
> [your name]

## Open questions (for the Session 1 approval)
- **Locale:** the live site says `en-US`. The cooperative is Philippine, so `en-PH` would be more correct. Change it (as a logged divergence) or keep `en-US`?
- **Empty pages** `/online-banking-login/`, `/membership/online-membership/`, `/view-applicatio-status/`: rebuild them as they are (empty), 301 them to the external app they presumably front, or 410 them?
- **Duplicates / junk** (`-2` posts, `home-2`, `home-3`, `contact_us2`, `elementor-877`, `product-services-2`): dispositions to be proposed in `docs/redirects.md`.
- **`/tbmpc-backup-utility*`** pages (privacy/terms for an internal app, dated Oct 2026): keep them as they are; they probably exist for an app-store or OAuth listing.
- **Search:** the live site has site search (Blocksy live results). Drop it (log it) or add a static search (Pagefind)?
