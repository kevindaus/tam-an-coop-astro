# Deployment: tam-an.coop

**Last updated:** 2026-12-03 · Host: **Vercel** · DNS: **client-controlled** (Domains.coop, NS `ns1/ns2.yoursrs.com`)

## Host config
- `vercel.json`: `trailingSlash: true`, redirects (from docs/redirects.md), §18.7 security headers, and a host-matched `X-Robots-Tag: noindex` on `*.vercel.app`
- Env (Production **and** Preview): `POSTMARK_API_TOKEN`, `POSTMARK_FROM_EMAIL`, `POSTMARK_TO_EMAIL`, `POSTMARK_MESSAGE_STREAM=outbound` (once the form session starts)
- Web Analytics: enable it in the Vercel project (the `<Analytics />` component is already in BaseLayout)
- Domains: apex `tam-an.coop` is primary; `www.tam-an.coop` is a redirect domain

## Current DNS (2026-12-03), what to keep
| Record | Value | At cutover |
|---|---|---|
| `@` A | 192.124.249.59 (Sucuri) | **Change** to Vercel's value (`vercel domains verify tam-an.coop`) |
| `www` CNAME | tam-an.coop | **Change** to Vercel's CNAME |
| `onlinemembership` A | 124.105.199.58 | **Keep** |
| MX | 1 smtp.google.com | **Keep** |
| TXT | SPF `v=spf1 include:_spf.google.com ~all`, `google-site-verification=…`, `D2828534` | **Keep** (SPF has no `+a`/`+mx` terms, so it's safe) |
| `_dmarc` TXT | `v=DMARC1; p=none;…` | **Keep** |
| Postmark DKIM + Return-Path | not set yet | **Add** when the Postmark domain is verified |

## Cutover runbook (§13.3) 🛑 needs user approval
1. −7 days: the client lowers the TTL on `@` and `www` to 300.
2. −1 day: final preview review: every redirect tested, both forms tested, analytics firing.
3. Back up WP (DB export + `wp-content/` tarball), keep it 30+ days. Note the Sucuri subscription owner.
4. Flip: add the domain in Vercel, then the client changes `@` and `www` only. Confirm HTTPS.
5. +1 hour: hit every URL and redirect, check security headers, run the rate-limit test, verify indexability, then submit the sitemap in GSC + Bing. Check `onlinemembership.tam-an.coop` and email still work.
6. +24 hours: GSC crawl errors, Postmark activity.
7. +30 days: decommission WP hosting and Sucuri (the client's decision).
