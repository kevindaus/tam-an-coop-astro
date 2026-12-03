// Single source for footer + schema. Values are VERBATIM from the live footer (2026-12-03).
// ⚠ NAP conflicts are open with the client (docs/content-inventory.md): the footer email has "yahooo",
// and the head office address differs between the footer and /contact_us2/. Don't "fix" them without the client's answer.
export const site = {
  themeColor: '#0d2a7a',
  org: {
    type: 'Organization',
    name: 'TAM-AN BMPC',
    logo: '/icon-512.png',
    sameAs: ['https://www.facebook.com/tamancoop', 'https://www.youtube.com/@TAMANBMPC1991'],
    // telephone/email/address deliberately omitted from schema until the client confirms the NAP.
  },
  footer: {
    address: 'National Highway, Poblacion South, Solano, Nueva Vizcaya',
    phone: '(078) 321-6021 | 0977-081-0288',
    email: 'tam_anmpc@yahooo.com',
    copyright: 'Copyright 2022 © National Confederation Of Cooperatives. All Rights Reserved.',
  },
  topbarPhone: '(078) 321-6021  | 0977-081-0288',
  memberCta: { label: 'Become a Member', href: 'https://onlinemembership.tam-an.coop/' }, // brief label; live: "Be a Ka Tam-an Member"
  socials: [
    { label: 'TAM-AN BMPC', network: 'facebook', href: 'https://www.facebook.com/tamancoop' },
    { label: 'YouTube', network: 'youtube', href: 'https://www.youtube.com/@TAMANBMPC1991' },
  ],
} as const;
