// Branch locator data: joins three live sources, all verbatim (nothing here is typed by hand except labels).
//  1. src/data/branch-directory.json — /contact_us2/: province headings, branch names, addresses, photos (85 entries).
//  2. src/data/contact-us-grid.json  — /contact-us/: the province each branch page is filed under (has KALINGA).
//  3. the branch posts (src/content/posts, kind "branch") — address, email, Facebook, phone lines, map embed.
// Directions use the branch's own published address (never the map embed, which is wrong on some pages).
import directory from '../data/branch-directory.json';
import grid from '../data/contact-us-grid.json';
import { getPosts, type Post } from './content';

export interface Phone { label?: string; number: string; tel: string }
export interface Branch {
  id: string; name: string; province: string; address: string;
  path?: string;                 // branch page (77 of 85); undefined = directory-only
  email?: string; facebook?: { href: string; label: string }; phones: Phone[];
  image?: string;                // WP upload URL (wpImage) — directory photo or the page photo
  directions: string;            // Google Maps search for the published address
  mapTitle?: string;             // the page's map embed title (for the mismatch report)
  search: string;                // lowercased name + address + province, for the locator
}

const titleCase = (s: string) => s.toLowerCase().replace(/\b([a-z])/g, (m) => m.toUpperCase());
const stripTags = (h: string) => h.replace(/<br\s*\/?>/g, ' ').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
export const telHref = (n: string) => {
  let d = n.replace(/[^\d+]/g, '');
  if (d.startsWith('0')) d = '+63' + d.slice(1);
  else if (!d.startsWith('+')) d = '+63' + d;
  return `tel:${d}`;
};
const PHONE = /\+?\(?\d[\d\s()-]{5,}\d/g; // any digit run (with spaces, dashes, brackets) of 7–13 digits

// The first text block that isn't the "Reach out to us…" intro holds the contact lines.
function contactLines(blocks: any[]): { lines: string[]; fb?: { href: string; label: string } } | null {
  for (const b of blocks) {
    if (b.type === 'columns') for (const col of b.cols) { const r = contactLines(col); if (r) return r; }
    if (b.type === 'text' && !/Reach out to us/.test(b.html)) {
      const m = b.html.match(/href="(https?:\/\/(?:www\.)?facebook\.com[^"]*)"[^>]*>([^<]*)</);
      const fb = m ? { href: m[1].replace(/&amp;/g, '&'), label: stripTags(m[2]) } : undefined;
      const lines = b.html.split(/<\/p>|<br\s*\/?>/).map(stripTags).filter(Boolean);
      return { lines, fb };
    }
  }
  return null;
}
const findMap = (blocks: any[]): any => blocks.map((b) => b.type === 'map' ? b : b.type === 'columns' ? b.cols.map(findMap).find(Boolean) : null).find(Boolean);

export function parseContact(post: Post) {
  const c = contactLines(post.data.blocks as any[]);
  if (!c) return null;
  const address = c.lines[0];
  const email = c.lines.find((l) => /@/.test(l));
  const phones: Phone[] = [];
  let label: string | undefined;
  for (const l of c.lines.slice(1)) {
    if (/@/.test(l)) continue;
    const lab = l.match(/^([A-Z][A-Z .&/-]+):\s*$/);          // "BRANCH MANAGER:" on its own line
    if (lab) { label = titleCase(lab[1]); continue; }
    const inline = l.match(/^([A-Za-z][A-Za-z .&/-]+):\s*(.+)$/); // "HEAD OFFICE: 0977…"
    const text = inline ? inline[2] : l;
    const nums = text.match(PHONE)?.map((n) => n.trim()).filter((n) => { const k = n.replace(/\D/g, '').length; return k >= 7 && k <= 13; }) ?? [];
    for (const n of nums) phones.push({ label: inline ? titleCase(inline[1]) : label, number: n, tel: telHref(n) });
    if (nums.length) label = undefined;
  }
  const map = findMap(post.data.blocks as any[]);
  return { address, email, facebook: c.fb, phones, mapTitle: map?.title as string | undefined };
}

export const directionsUrl = (address: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

let cache: Branch[] | undefined;
export async function getBranches(): Promise<Branch[]> {
  if (cache) return cache;
  const posts = await getPosts('branch');
  const byPath = new Map(posts.map((p) => [p.data.path, p]));
  const gridProvince = new Map<string, string>();
  for (const g of grid as { heading: string; items: { href: string; image: string }[] }[])
    for (const it of g.items) gridProvince.set(it.href, titleCase(g.heading.replace(/ PROVINCES?$/, '').replace(/^MOUNTAIN$/, 'MOUNTAIN PROVINCE')));
  const gridImage = new Map((grid as any[]).flatMap((g) => g.items.map((i: any) => [i.href, i.image] as const)));

  const out: Branch[] = [];
  for (const prov of (directory as any).provinces) {
    for (const d of prov.branches) {
      const post = d.path ? byPath.get(d.path) : undefined;
      const c = post ? parseContact(post) : null;
      // Angeles City is listed under the Cagayan heading on /contact_us2/, but its address and the FAQ's province list
      // (14 provinces, incl. Pampanga) place it in Pampanga. Flagged to the client.
      const province = d.name === 'Angeles City Branch' ? 'Pampanga' : (d.path && gridProvince.get(d.path)) || prov.name;
      const address = c?.address ?? d.address;
      out.push({
        id: (d.path ?? d.name).replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '').toLowerCase(),
        name: d.name, province, address, path: d.path ?? undefined,
        email: c?.email, facebook: c?.facebook, phones: c?.phones ?? [],
        image: d.image ?? (d.path ? gridImage.get(d.path) : undefined),
        directions: directionsUrl(address), mapTitle: c?.mapTitle,
        search: `${d.name} ${address} ${d.address ?? ''} ${province}`.toLowerCase(),
      });
    }
  }
  cache = out;
  return out;
}

export async function getProvinces() {
  const b = await getBranches();
  const names = [...new Set(b.map((x) => x.province))].sort((a, z) => a.localeCompare(z));
  return names.map((name) => ({ name, id: name.toLowerCase().replace(/\s+/g, '-'), count: b.filter((x) => x.province === name).length }));
}

export const headOffice = (directory as any).headOffice as { name: string; address: string; image: string };
export const branchMap = (directory as any).map as string;
export const branchIntro = (directory as any).intro as string;
