// Primary navigation (redesign, 2026-12-03): the brief's five categories. Every target is an existing tam-an.coop URL
// (or the new /loan-calculator/). Group labels are navigation wording, not content; see docs/implementation-progress.md.
export interface NavLink { label: string; href: string; description?: string; external?: boolean }
export interface NavGroup { label: string; href: string; links: NavLink[] }

export const mainNav: NavGroup[] = [
  {
    label: 'About Us', href: '/about-us/', links: [
      { label: 'Our story', href: '/about-us/' },
      { label: 'Leadership', href: '/about-us/#leadership' },
      { label: 'Awards received', href: '/awards-received/' },
      { label: 'Annual report', href: '/annual-book/' },
    ],
  },
  {
    label: 'Products & Services', href: '/product-services/', links: [
      { label: 'Cash and loans', href: '/product-services-2/' },
      { label: 'Savings products', href: '/savings-product/' },
      { label: 'Member benefits', href: '/member-benefits/' },
      { label: 'Allied businesses', href: '/allied-businesses/' },
      { label: 'Legacy Savers', href: '/legacy-savers/' },
      { label: 'Loan calculator', href: '/loan-calculator/' },
    ],
  },
  {
    label: 'News & Updates', href: '/news/', links: [
      { label: 'Latest news', href: '/news/' },
      { label: 'Testimonials', href: '/testimony/' },
      { label: 'Trivias', href: '/trivias/' },
    ],
  },
  {
    label: 'Member Resources', href: '/faqs/', links: [
      { label: 'FAQs', href: '/faqs/' },
      { label: 'Downloadables', href: '/downloadables/' },
      { label: 'Complaints / concerns', href: '/com-con/' },
      { label: 'Member feedback form', href: '/mem-feedback/' },
      { label: 'Careers', href: '/hiring/' },
    ],
  },
  {
    label: 'Contact', href: '/contact_us2/', links: [
      { label: 'Branches & contact', href: '/contact_us2/' },
      { label: 'Head office', href: '/contact-us/' },
    ],
  },
];

// Footer columns.
export const footerGroups: { title: string; links: NavLink[] }[] = [
  { title: 'Products & Services', links: mainNav[1].links },
  { title: 'Member Resources', links: mainNav[3].links },
  {
    title: 'Cooperative', links: [
      { label: 'About us', href: '/about-us/' },
      { label: 'News', href: '/news/' },
      { label: 'Online membership', href: 'https://onlinemembership.tam-an.coop/', external: true },
      { label: 'Contact us', href: '/contact-us/' },
      { label: 'Search', href: '/search/' },
    ],
  },
];
