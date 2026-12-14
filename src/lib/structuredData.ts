import { contact, person, training } from '../content'
import { offre } from '../content/offre'
import { BUSINESS } from './business'
import { page } from './lang'

/**
 * Structured data (schema.org JSON-LD) for this language's page: who the business is,
 * where it is based, what it offers and where. Search engines read it to understand the
 * page, which counts for local searches. scripts/prerender.mjs writes it into each page's
 * <head> at build time, from the same copy as the page, so the two never drift apart.
 */
export function structuredData(site: string, description: string) {
  const ids = { business: `${site}/#business`, person: `${site}/#person`, website: `${site}/#website` }
  const area = ['Lyon', 'Roanne'].map((name) => ({ '@type': 'City', name }))
  const offers = page === 'training' ? training.formulas.items : offre.packs

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfessionalService',
        '@id': ids.business,
        name: person.name,
        description,
        url: `${site}/`,
        logo: `${site}/logo/logo-google-1200.png`,
        image: `${site}/hero/chef-1200.jpg`,
        email: contact.email,
        telephone: BUSINESS.phone,
        address: {
          '@type': 'PostalAddress',
          addressLocality: BUSINESS.address.locality,
          postalCode: BUSINESS.address.postalCode,
          addressRegion: BUSINESS.address.region,
          addressCountry: BUSINESS.address.country,
        },
        areaServed: area,
        founder: { '@id': ids.person },
        sameAs: [BUSINESS.github],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: page === 'training' ? training.formulas.heading : offre.heading,
          itemListElement: offers.map((item) => ({
            '@type': 'Offer',
            // The fixed price on the card, as a figure: "1 490 €" → 1490
            priceSpecification: {
              '@type': 'PriceSpecification',
              price: Number(item.price.replace(/\D/g, '')),
              priceCurrency: 'EUR',
            },
            itemOffered: {
              '@type': 'Service',
              name: item.name,
              description: item.text,
              areaServed: area,
              provider: { '@id': ids.business },
            },
          })),
        },
      },
      {
        '@type': 'Person',
        '@id': ids.person,
        name: person.name,
        jobTitle: person.role,
        url: `${site}/`,
        worksFor: { '@id': ids.business },
        sameAs: [BUSINESS.github],
      },
      {
        '@type': 'WebSite',
        '@id': ids.website,
        url: `${site}/`,
        name: person.name,
        inLanguage: 'fr',
        publisher: { '@id': ids.business },
      },
    ],
  }
}
