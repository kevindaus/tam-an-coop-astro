// WP categories (verbatim names and <title>s from the live archives). Archives live at /category/<slug>/ (+ /page/N/).
export interface Category { slug: string; name: string; wpTitle: string }
export const categories: Category[] = [
  { slug: 'news-post', name: 'News Post', wpTitle: 'News Post – TAM-AN BMPC' },
  { slug: 'cash-and-loans', name: 'CASH AND LOANS', wpTitle: 'CASH AND LOANS – TAM-AN BMPC' },
  { slug: 'savings-and-product', name: 'Savings Product', wpTitle: 'Savings Product – TAM-AN BMPC' },
  { slug: 'allied-businesses', name: 'ALLIED BUSINESSES', wpTitle: 'ALLIED BUSINESSES – TAM-AN BMPC' },
  { slug: 'member-benefits', name: 'Member Benefits', wpTitle: 'Member Benefits – TAM-AN BMPC' },
  { slug: 'branch', name: 'Branch', wpTitle: 'Branch – TAM-AN BMPC' },
];
export const PER_PAGE = 10; // WP "Blog pages show at most"
