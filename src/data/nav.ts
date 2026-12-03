// Main menu, verbatim labels and targets from the live header (2026-12-03).
export interface NavItem { label: string; href: string; children?: NavItem[] }

export const mainNav: NavItem[] = [
  { label: 'HOME', href: '/' },
  {
    label: 'PRODUCT/SERVICES', href: '/product-services/', children: [
      { label: 'CASH AND LOANS', href: '/product-services-2/' },
      { label: 'SAVINGS PRODUCT', href: '/savings-product/' },
      { label: 'PRODUCT/SERVICES', href: '/product-services/' },
    ],
  },
  {
    label: 'WHAT’S NEW', href: '/news/', children: [
      { label: 'ANNUAL REPORT', href: '/annual-book/' },
      { label: 'AWARDS RECEIVED', href: '/awards-received/' },
      { label: 'CAREER', href: '/hiring/' },
      { label: 'FAQs', href: '/faqs/' },
      { label: 'DOWNLOADABLES', href: '/downloadables/' },
    ],
  },
  { label: 'LEGACY SAVERS', href: '/legacy-savers/' },
  {
    label: 'CONTACT US', href: '/contact_us2/', children: [
      { label: 'COMPLAINTS/CONCERNS', href: '/com-con/' },
      { label: 'MEMBER FEEDBACK FORM', href: '/mem-feedback/' },
    ],
  },
  { label: 'ABOUT US', href: '/about-us/' },
];

// Footer "Quick Links", verbatim (they point to /contact-us/, not /contact_us2/).
export const footerLinks: NavItem[] = [
  { label: 'ABOUT US', href: '/about-us/' },
  { label: 'NEWS', href: '/news/' },
  { label: 'ONLINE MEMBERSHIP', href: 'https://onlinemembership.tam-an.coop/' },
  { label: 'CONTACT US', href: '/contact-us/' },
];
