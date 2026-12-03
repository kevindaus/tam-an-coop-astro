// Playbook §18.4. Default lang is en-PH for this site (logged divergence from the live en-US).
const id = (site: string, hash: string) => new URL(`#${hash}`, site).href;

export const mainEntityId = (site: string, type?: string) => id(site, type === 'Person' ? 'person' : 'organization');

export type PageType = 'WebPage' | 'AboutPage' | 'ContactPage' | 'CollectionPage' | 'FAQPage';

export interface Org {
  type?: string;
  name: string;
  legalName?: string;
  logo: string;
  founded?: string;
  telephone?: string;
  email?: string;
  sameAs?: readonly string[];
  address?: { street: string; locality: string; region: string; postcode: string; country: string };
}

interface SchemaInput {
  site: string;
  canonical: string;
  title: string;
  description?: string;
  modified?: string;
  pageType?: PageType;
  lang?: string;
  org: Org;
  extraNodes?: Record<string, unknown>[];
}

export function buildSchema(i: SchemaInput) {
  const { site, canonical, org, lang = 'en-PH', pageType = 'WebPage' } = i;
  const orgId = mainEntityId(site, org.type);
  const siteId = id(site, 'website');

  const organization = {
    '@type': org.type ?? 'Organization',
    '@id': orgId,
    name: org.name,
    url: site,
    logo: { '@type': 'ImageObject', '@id': id(site, 'logo'), url: org.logo },
    ...(org.legalName && { legalName: org.legalName }),
    ...(org.founded && { foundingDate: org.founded }),
    ...(org.telephone && { telephone: org.telephone }),
    ...(org.email && { email: org.email }),
    ...(org.sameAs?.length && { sameAs: org.sameAs }),
    ...(org.address && {
      address: {
        '@type': 'PostalAddress',
        streetAddress: org.address.street,
        addressLocality: org.address.locality,
        addressRegion: org.address.region,
        postalCode: org.address.postcode,
        addressCountry: org.address.country,
      },
    }),
  };

  const website = {
    '@type': 'WebSite',
    '@id': siteId,
    url: site,
    name: org.name,
    publisher: { '@id': orgId },
    inLanguage: lang,
  };

  const webpage = {
    '@type': pageType,
    '@id': `${canonical}#webpage`,
    url: canonical,
    name: i.title,
    ...(i.description && { description: i.description }),
    isPartOf: { '@id': siteId },
    about: { '@id': orgId },
    inLanguage: lang,
    ...(i.modified && { dateModified: i.modified }),
  };

  return {
    '@context': 'https://schema.org',
    '@graph': [organization, website, webpage, ...(i.extraNodes ?? [])],
  };
}

export const breadcrumb = (site: string, canonical: string, name: string) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: site },
    { '@type': 'ListItem', position: 2, name, item: canonical },
  ],
});
