export const SITE = 'https://proteingifts.com';

export function absolute(path: string): string {
  return new URL(path, SITE).href;
}

export function graph(...nodes: Record<string, unknown>[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@graph': nodes,
  };
}

export function breadcrumb(items: { name: string; path: string }[]): Record<string, unknown> {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absolute(item.path),
    })),
  };
}

export function itemList(
  name: string,
  entries: { name: string; slug: string }[],
  pagePath: string,
): Record<string, unknown> {
  return {
    '@type': 'ItemList',
    name,
    numberOfItems: entries.length,
    itemListElement: entries.map((entry, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: entry.name,
      url: `${absolute(pagePath)}#${entry.slug}`,
    })),
  };
}

export function faqPage(faqs: { q: string; a: string }[]): Record<string, unknown> {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a,
      },
    })),
  };
}

export function websiteGraph(description: string): Record<string, unknown> {
  return graph(
    {
      '@type': 'WebSite',
      '@id': `${SITE}/#website`,
      url: `${SITE}/`,
      name: 'Protein Gifts',
      description,
      publisher: { '@id': `${SITE}/#organization` },
    },
    {
      '@type': 'Organization',
      '@id': `${SITE}/#organization`,
      name: 'Protein Gifts',
      url: `${SITE}/`,
      logo: `${SITE}/favicon.svg`,
      email: 'partners@proteingifts.com',
    },
  );
}
