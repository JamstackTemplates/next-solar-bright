import { business, headline } from '../content/business.ts';
import { packages, type PackageAvailability } from '../content/packages.ts';
import { rebates } from '../content/rebates.ts';
import { absoluteUrl } from './paths.ts';
import { site } from './site.ts';

function schemaAvailability(availability: PackageAvailability): string {
  switch (availability) {
    case 'available':
      return 'https://schema.org/InStock';
    case 'limited':
      return 'https://schema.org/LimitedAvailability';
    case 'unavailable':
      return 'https://schema.org/OutOfStock';
  }
}

export function businessStructuredData() {
  const url = absoluteUrl('/');
  const packagesUrl = absoluteUrl('/packages/');
  const { location } = business;
  const openHours = business.hours.filter(entry => entry.opens && entry.closes);

  return {
    '@context': 'https://schema.org',
    '@type': 'HomeAndConstructionBusiness',
    name: business.name,
    description: site.description || business.introduction,
    slogan: headline,
    email: business.email,
    ...(business.phone ? { telephone: business.phone } : {}),
    ...(url ? { url } : {}),
    ...(location ? { address: {
      '@type': 'PostalAddress',
      ...(location.street ? { streetAddress: location.street } : {}),
      addressLocality: location.locality,
      ...(location.region ? { addressRegion: location.region } : {}),
      ...(location.postalCode ? { postalCode: location.postalCode } : {}),
      addressCountry: location.country,
    } } : {}),
    ...(business.serviceArea.length ? { areaServed: business.serviceArea.map(area => ({
      '@type': 'AdministrativeArea',
      name: area.region,
      ...(area.places ? { description: area.places } : {}),
    })) } : {}),
    ...(openHours.length ? { openingHoursSpecification: openHours.map(entry => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: `https://schema.org/${entry.day}`,
      opens: entry.opens,
      closes: entry.closes,
    })) } : {}),
    makesOffer: packages.map(pkg => ({
      '@type': 'Offer',
      name: pkg.name,
      description: `${pkg.bestFor}. From $${pkg.fromPriceAud.toLocaleString('en-AU')} AUD inc GST after the STC discount.`,
      price: pkg.fromPriceAud,
      priceCurrency: 'AUD',
      availability: schemaAvailability(pkg.availability),
      ...(packagesUrl ? { url: `${packagesUrl}#${pkg.id}` } : {}),
    })),
  };
}

export function faqStructuredData() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: rebates.faqs.map(faq => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer.join(' '),
      },
    })),
  };
}

/** Prevent content containing a closing script tag from escaping JSON-LD. */
export function jsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}
