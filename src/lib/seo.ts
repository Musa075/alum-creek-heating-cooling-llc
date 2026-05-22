import { Metadata } from 'next';

interface SEOProps {
  title: string;
  description: string;
  path: string;
  noIndex?: boolean;
}

export const defaultSEO = {
  name: 'Alum Creek Heating & Cooling LLC',
  phone: '(419) 253-9445',
  address: '1374 State Rte 61, Marengo, OH 43334',
  url: 'https://alumcreekheating.com',
  serviceArea: 'Marengo, OH + 30-mile radius',
};

export function constructMetadata({
  title,
  description,
  path,
  noIndex = false,
}: SEOProps): Metadata {
  const canonicalUrl = `${defaultSEO.url}${path}`;
  
  return {
    title: `${title} | Alum Creek Heating & Cooling LLC`,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${title} | Alum Creek Heating & Cooling LLC`,
      description,
      url: canonicalUrl,
      siteName: defaultSEO.name,
      locale: 'en_US',
      type: 'website',
      images: [
        {
          url: `${defaultSEO.url}/images/og-image.jpg`,
          width: 1200,
          height: 630,
          alt: `${defaultSEO.name} - Heating & Cooling Experts`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | Alum Creek Heating & Cooling LLC`,
      description,
      images: [`${defaultSEO.url}/images/og-image.jpg`],
    },
    robots: {
      index: !noIndex,
      follow: !noIndex,
      googleBot: {
        index: !noIndex,
        follow: !noIndex,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  };
}
