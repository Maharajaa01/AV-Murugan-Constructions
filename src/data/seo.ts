import {
  BUSINESS_ADDRESS_LINES,
  BUSINESS_PHONE_E164,
  SERVICES,
  STARTING_RATE_PER_SQFT,
} from './siteData';
import { serviceSlug } from './serviceDetails';

/**
 * Central SEO configuration. Used by:
 *  - vite.config.ts  → static <head> tags, sitemap.xml, robots.txt
 *  - useSeo()        → per-page title / description / canonical / JSON-LD at runtime
 * Set VITE_SITE_URL (Vercel → Settings → Environment Variables) to override the domain.
 */
export const DEFAULT_SITE_URL = 'https://www.avmuruganconstructions.in';

export const SITE_NAME = 'AV Murugan Constructions';

const rate = STARTING_RATE_PER_SQFT.toLocaleString('en-IN');

export const DEFAULT_TITLE = 'Building Contractors in Chennai | AV Murugan Constructions';
export const DEFAULT_DESCRIPTION = `Turnkey house, villa & commercial construction in Chennai from ₹${rate}/sq.ft, plus interiors, woodwork & false ceilings. 30+ years of craft. Free consultation.`;

export const DEFAULT_KEYWORDS = [
  'construction company in Chennai',
  'building contractors in Chennai',
  'house construction in Chennai',
  'villa construction in Chennai',
  'turnkey construction Chennai',
  'residential construction Vadapalani',
  'commercial building contractors Chennai',
  'construction cost per sq ft in Chennai',
  'home construction cost Chennai',
  'civil engineering contractors Chennai',
  'interior designers in Chennai',
  'interior decorators Vadapalani',
  'modular kitchen Chennai',
  'false ceiling contractors Chennai',
  'teakwood joinery Chennai',
  'carpentry and wood works Chennai',
  'painting contractors Chennai',
  'electrical contractors Chennai',
  'plumbing contractors Chennai',
  'CCTV installation Chennai',
  'waterproofing and property maintenance Chennai',
  'Vastu compliant house construction',
  'builders in Tamil Nadu',
  'AV Murugan Constructions',
];

export const OG_IMAGE_PATH = '/og-image.jpg';

export interface PageSeo {
  title: string;
  description: string;
  keywords: string[];
}

export const siteRoutes = (): string[] => [
  '/',
  ...SERVICES.map((s) => `/services/${serviceSlug(s.id)}`),
];

/** LocalBusiness / GeneralContractor structured data — helps Google show the business panel and rich results. */
export function buildBusinessJsonLd(siteUrl: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'GeneralContractor',
    '@id': `${siteUrl}/#business`,
    name: SITE_NAME,
    url: siteUrl,
    image: `${siteUrl}${OG_IMAGE_PATH}`,
    description: DEFAULT_DESCRIPTION,
    telephone: `+${BUSINESS_PHONE_E164}`,
    foundingDate: '2019',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'No: 20/19, SV Lingam Salai',
      addressLocality: 'Vadapalani, Chennai',
      addressRegion: 'Tamil Nadu',
      postalCode: '600026',
      addressCountry: 'IN',
    },
    areaServed: [
      { '@type': 'City', name: 'Chennai' },
      { '@type': 'State', name: 'Tamil Nadu' },
    ],
    knowsAbout: DEFAULT_KEYWORDS.slice(0, 12),
    sameAs: ['https://www.instagram.com/av.murugan_constructions/'],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Construction & interior services',
      itemListElement: SERVICES.map((s) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: s.title,
          url: `${siteUrl}/services/${serviceSlug(s.id)}`,
        },
      })),
    },
  };
}

export const addressText = BUSINESS_ADDRESS_LINES.join(' ');
