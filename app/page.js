import Hero from '@/components/Hero';
import About from '@/components/About';
import Prices from '@/components/Prices';
import InstagramFeed from '@/components/InstagramFeed';
import Lasting from '@/components/Lasting';
import Visit from '@/components/Visit';
import { site, siteUrl } from '@/lib/site';
import { treatments } from '@/lib/treatments';

export const metadata = {
  title: 'לק ג׳ל ומניקור בהרצליה | חלי כהן ציפורניים',
  description: 'מניקור ג׳ל ב-140 ₪ ומבנה אנטומי ב-150 ₪ בסטודיו בוטיק בפרויקט הגפן, נווה ישראל, הרצליה. קביעת תור מהירה בוואטסאפ.',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'he_IL',
    siteName: site.name,
    images: ['/images/brand/hero-1.jpg'],
    title: 'לק ג׳ל ומניקור בהרצליה | חלי כהן ציפורניים',
    description: 'מניקור ג׳ל ב-140 ₪ ומבנה אנטומי ב-150 ₪ בסטודיו בוטיק בפרויקט הגפן, נווה ישראל, הרצליה. קביעת תור מהירה בוואטסאפ.',
    url: '/',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'NailSalon',
  '@id': `${siteUrl}/#business`,
  name: `${site.brand} - ${site.name}`,
  url: siteUrl,
  telephone: site.phoneIntl,
  logo: `${siteUrl}/images/brand/logo-red.png`,
  image: `${siteUrl}/images/brand/hero-1.jpg`,
  priceRange: '₪₪',
  address: {
    '@type': 'PostalAddress',
    streetAddress: site.streetAddress,
    addressLocality: site.city,
    addressCountry: 'IL',
  },
  hasMap: site.maps,
  openingHoursSpecification: site.hours.map((h) => ({
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: h.days,
    opens: h.opens,
    closes: h.closes,
  })),
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'טיפולים',
    itemListElement: treatments.map((t) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: t.name, url: `${siteUrl}/treatments/${t.slug}` },
      ...(t.price && { price: t.price, priceCurrency: 'ILS' }),
    })),
  },
  sameAs: [site.instagram, site.facebook],
};

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero subtitle="אם את מחפשת איכות גבוהה, מחיר טוב ומקום שכיף להגיע אליו" />
      <Prices />
      <InstagramFeed />
      <Lasting />
      <About />
      <Visit />
    </>
  );
}
