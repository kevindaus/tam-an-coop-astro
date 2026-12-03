# TAM-AN BMPC — Rebuild of tam-an.coop from WordPress

Mode: rebuild. Playbook: `~/.config/northbase/playbooks/astro-playbook.md` (master; read the relevant section when starting a new phase) · **built against 2026.11.26** · last audited: not yet.
Goal: rebuild tam-an.coop (WordPress + Blocksy + Elementor Pro) as a fast static Astro site on Vercel, matching the current design, keeping every word and every URL.

## Session Checklist
**Start:** read docs/implementation-progress.md → Current Focus · `git status` / `git branch` ·
curl the live page before touching it · check docs/redirects.md before any URL change.
**End:** update Current Focus + the page table · update the redirect map if routes changed · commit.

## Source of Truth
- Live site: https://tam-an.coop/ (behind Sucuri, so use `curl -A "Mozilla/5.0"`, ~1 req/s; it 502'd once under load). It's the verbatim content source until decommissioned. `legacy/` is reference only.
- Metadata plan: docs/seo.md → code: src/data/seo.ts (to come) · Org/NAP/footer: src/data/site.ts · Menus: src/data/nav.ts
- Redirects: docs/redirects.md → vercel.json · Design: docs/design-system.md (redesign "Modern Cooperative Banking", 2026-12-03; tokens in src/styles/global.css; brief: docs/tam-an-ui-ux-pro-max-redesign-brief.md)
Never invent content, NAP, metrics or meta. Missing → ask.

## Stack
Astro 7 static · Tailwind v4 (`@tailwindcss/vite`) · Fontsource Inter Variable + Manrope Variable ·
Postmark via api/*.ts (Session N: /com-form/, /mem-feedback/) · Vercel Web Analytics (`@vercel/analytics`) · Chatway widget (src/components/Chatway.astro) ·
GitHub github.com/kevindaus/tam-an-coop-astro · Vercel https://tam-an-coop-astro.vercel.app/ (production alias; the domain isn't attached yet) · Node 22 (.nvmrc)

## Rules
- Read components before writing; name them for what they are.
- Zero JS by default; `client:visible` > `client:load`; justify any island. (Header menu toggle = the one inline script.)
- One <h1> per page, from the page's own heading text (live pages mostly have none: logged divergence). Alt text on every image; width/height on every <Image>.
- All <head> output goes through SeoHead in BaseLayout, never inline. Schema via buildSchema(). Robots parity: `max-image-preview:large`.
- No meta descriptions until seo mode (the live site has none; never auto-generate them).
- URLs: trailing slash always; WP URLs preserved (posts are root-level, e.g. /regular-loan/); every change = a 301 in vercel.json + redirects.md.
- Repeating content (branches, loans, savings, allied, benefits, news) = content collections (§18.8), with `path` = the old URL.
- Animations need a reason + a prefers-reduced-motion guard.
- Divergences from the source are logged in implementation-progress.md.
- Ask before: prod deploy, DNS, removing a preview gate, Search Console submissions.

## Targets
Lighthouse mobile Perf/A11y/BP ≥ 95, SEO 100 · LCP < 2.5s, CLS < 0.1, INP < 200ms · WCAG 2.2 AA.
Definition of done: playbook §15.

## Dev
`npm run dev` (4321) · `npm run build` · `npm run preview` · `npx astro check` ·
`npx lighthouse http://localhost:4321 --view` · port clash: `lsof -i :4321 -t | xargs kill -9`

## Deployment
main → prod · branches → preview. Env: POSTMARK_API_TOKEN, POSTMARK_FROM_EMAIL, POSTMARK_TO_EMAIL, POSTMARK_MESSAGE_STREAM=outbound.
Rollback: dashboard → previous deploy. Cutover: docs/deployment.md.

## Project Gotchas
- **Must not break at cutover:** `onlinemembership.tam-an.coop` (A 124.105.199.58), Google Workspace MX/SPF/DMARC, the TXT verifications. The apex currently points at Sucuri (192.124.249.59).
- NAP conflicts are open with the client (footer `yahooo.com`, two head-office addresses, /elementor-877/). Keep them verbatim until answered.
- Nav "CONTACT US" → /contact_us2/; footer "CONTACT US" → /contact-us/. Two different pages, both kept.
- Homepage countdown target: unix 1807316220 (2027-04-10 00:17 UTC) "DAYS BEFORE 36TH GENERAL ASSEMBLY". It needs a tiny script or it goes stale.
- Astro 7 `compressHTML` glues inline links on their own line: keep `word <a>link</a> word` on one line.
- `vercel link` writes .env.local and edits .gitignore: delete it and revert afterwards.

## Docs
kickoff · implementation-progress · seo · redirects · content-inventory · design-system · deployment (all in docs/)
