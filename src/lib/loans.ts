// Joins the calculator table with the loan products and verifies every figure against the published page text.
import { getProducts } from './content';
import { calcLoans, OFFICIAL_CALCULATOR } from '../data/loanCalculator';
export { OFFICIAL_CALCULATOR };

export interface CalcOption { slug: string; title: string; href: string; rates: number[]; rateText: string; asLowAs: boolean; minMonths: number; maxMonths: number; termText: string }

export async function getCalculatorLoans(): Promise<CalcOption[]> {
  const loans = await getProducts('loan');
  return calcLoans.map((c) => {
    const p = loans.find((l) => l.data.path === `/${c.slug}/`);
    if (!p) throw new Error(`Calculator: no loan product ${c.slug}`);
    if (!p.data.price?.includes(c.rateText)) throw new Error(`Calculator: "${c.rateText}" no longer matches ${c.slug} price "${p.data.price}"`);
    if (p.data.period !== c.termText) throw new Error(`Calculator: "${c.termText}" no longer matches ${c.slug} period "${p.data.period}"`);
    return { ...c, title: p.data.title, href: p.data.path };
  });
}
