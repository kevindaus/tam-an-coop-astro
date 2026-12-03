// Loan calculator inputs, taken ONLY from the rates and terms published on each loan page (src/content/products).
// `rateText` / `termText` must appear verbatim in that product's price/period text: lib/loans.ts throws at build time
// if a product changes and stops matching, so the calculator can never silently drift from the official pages.
//
// Excluded: Rice Loan (priced "150 per month/ 25 kgs sack", not a percentage) and Emergency Loan (its published rate
// reads only "2"; flagged to the client). The interest method (add-on vs diminishing balance) is NOT published, so the
// calculator shows both and labels every figure an estimate. ⚠ Client to confirm the method before launch.
export interface CalcLoan {
  slug: string;
  rates: number[];          // % per annum; several = the page lists alternatives ("36% or 60%")
  rateText: string;         // verbatim from the page
  asLowAs: boolean;         // page says "As low as": the real rate may be higher
  minMonths: number;
  maxMonths: number;
  termText: string;         // verbatim from the page
}

export const calcLoans: CalcLoan[] = [
  { slug: 'regular-loan', rates: [18], rateText: 'As low as 18% per annum', asLowAs: true, minMonths: 1, maxMonths: 12, termText: 'TERMS: 1 to 12 months' },
  { slug: 'business-loan', rates: [12], rateText: 'As low as 12% per annum', asLowAs: true, minMonths: 12, maxMonths: 84, termText: 'TERMS: 1 to 7 Years' },
  { slug: 'market-vendors-loan', rates: [24], rateText: 'As low as 24% per annum of Interest Rate', asLowAs: true, minMonths: 1, maxMonths: 12, termText: 'TERMS: 1-12 Months' },
  { slug: 'vehicle-loan', rates: [16], rateText: '16% per annum of Interest Rate', asLowAs: false, minMonths: 12, maxMonths: 36, termText: 'TERMS: 1 to 3 Years' },
  { slug: 'housing-loan', rates: [18], rateText: 'As low as 18% per annum of Interest Rate', asLowAs: true, minMonths: 1, maxMonths: 24, termText: 'TERMS: up to 2 Years' },
  { slug: 'agricultural-loan', rates: [18], rateText: 'As low as 18% per annum of Interest Rate', asLowAs: true, minMonths: 1, maxMonths: 12, termText: 'TERMS: 1 to 12 Months' },
  { slug: 'bayanihan-loan', rates: [6], rateText: '6% per annum of Interest Rate', asLowAs: false, minMonths: 1, maxMonths: 12, termText: 'TERMS: 1 to 12 Months' },
  { slug: 'pondo-sa-pagbabago-at-pagaasenso-loan', rates: [30], rateText: '30% per annum of Interest Rate', asLowAs: false, minMonths: 1, maxMonths: 6, termText: 'TERMS: up to 6 Months' },
  { slug: 'pangmatatag-na-negosyo-loan', rates: [12], rateText: 'As low as 12% per annum of Interest Rate', asLowAs: true, minMonths: 60, maxMonths: 60, termText: 'TERMS: 5 Years Renewable' },
  { slug: 'walang-iwanan-negosyo-loan', rates: [12], rateText: 'As low as 12% per annum of Interest Rate', asLowAs: true, minMonths: 12, maxMonths: 60, termText: 'TERMS: 1 to 5 Years' },
  { slug: 'techno-loan', rates: [36, 60], rateText: '36% or 60% per annum of Interest Rate', asLowAs: false, minMonths: 1, maxMonths: 12, termText: 'TERMS: 1 to 12 Months' },
];

export const OFFICIAL_CALCULATOR = 'https://tbmpc-loans.base44.app';
