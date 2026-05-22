import { defaultSEO } from './seo';

export function getLocalBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'HVACBusiness',
    'name': defaultSEO.name,
    'image': `${defaultSEO.url}/images/logo.png`,
    '@id': `${defaultSEO.url}/#organization`,
    'url': defaultSEO.url,
    'telephone': defaultSEO.phone,
    'priceRange': '$$',
    'address': {
      '@type': 'PostalAddress',
      'streetAddress': '1374 State Rte 61',
      'addressLocality': 'Marengo',
      'addressRegion': 'OH',
      'postalCode': '43334',
      'addressCountry': 'US',
    },
    'geo': {
      '@type': 'GeoCoordinates',
      'latitude': 40.4009,
      'longitude': -82.8105,
    },
    'openingHoursSpecification': [
      {
        '@type': 'OpeningHoursSpecification',
        'dayOfWeek': ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        'opens': '08:00',
        'closes': '17:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        'dayOfWeek': ['Saturday', 'Sunday'],
        'opens': '00:00',
        'closes': '23:59',
        'description': 'Emergency HVAC repairs only',
      },
    ],
    'areaServed': [
      {
        '@type': 'AdministrativeArea',
        'name': 'Marengo',
      },
      {
        '@type': 'AdministrativeArea',
        'name': 'Delaware',
      },
      {
        '@type': 'AdministrativeArea',
        'name': 'Sunbury',
      },
      {
        '@type': 'AdministrativeArea',
        'name': 'Mount Gilead',
      },
      {
        '@type': 'AdministrativeArea',
        'name': 'Centerburg',
      },
      {
        '@type': 'AdministrativeArea',
        'name': 'Galena',
      },
    ],
    'aggregateRating': {
      '@type': 'AggregateRating',
      'ratingValue': '4.2',
      'reviewCount': '48',
    },
  };
}

export function getFAQSchema(faqs: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    'mainEntity': faqs.map((faq) => ({
      '@type': 'Question',
      'name': faq.question,
      'acceptedAnswer': {
        '@type': 'Answer',
        'text': faq.answer,
      },
    })),
  };
}
