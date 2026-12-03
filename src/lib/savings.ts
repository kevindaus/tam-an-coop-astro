// Savings comparison rows, derived from each product's own published feature list (verbatim strings, no new figures).
import { getProducts, type Product } from './content';

export interface SavingsRow {
  title: string; href: string;
  rate: string[];            // items under "INTEREST RATE" (or the time deposit matrix summary)
  maintaining?: string;      // item under "MAINTAINING BALANCE" (live spells it "MANTAINING" on some pages)
  initial?: string;          // description item mentioning the initial deposit / subscription
  withdrawal?: string;       // description item about withdrawals
  notes: string[];           // other description items
  matrix?: { title: string; columns: string[]; rows: string[][] }; // time deposit rate matrix (verbatim)
}

function sections(p: Product) {
  const out: Record<string, string[]> = {};
  let key = 'INTRO';
  for (const f of p.data.features ?? []) {
    if (f.heading) { key = f.text.toUpperCase().replace('MANTAINING', 'MAINTAINING'); out[key] = []; }
    else (out[key] ??= []).push(f.text);
  }
  return out;
}

// Order as on the live /savings-product/ page, then the kids' and other accounts.
const ORDER = ['regular-saving-deposit', 'pangarap-saving-deposit', 'paid-up-share-capital', 'time-deposit', 'kiddiesavings', 'alkansaya', 'arapaap'];

export async function getSavingsRows(): Promise<SavingsRow[]> {
  const products = await getProducts('savings');
  const rows = products.map((p) => {
    const s = sections(p);
    const desc = s['DESCRIPTION'] ?? [];
    const initial = desc.find((d) => /initial (deposit|subscription)/i.test(d));
    const withdrawal = desc.find((d) => /withdraw/i.test(d));
    const rate = s['INTEREST RATE'] ?? [];
    return {
      slug: p.data.path.slice(1, -1), title: p.data.title, href: p.data.path, rate,
      maintaining: s['MAINTAINING BALANCE']?.[0], initial, withdrawal,
      notes: desc.filter((d) => d !== initial && d !== withdrawal), matrix: p.data.matrix,
    };
  });
  return rows.sort((a, b) => ORDER.indexOf(a.slug) - ORDER.indexOf(b.slug));
}
