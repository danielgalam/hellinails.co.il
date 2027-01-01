import Hero from '@/components/Hero';
import Marquee from '@/components/Marquee';
import About from '@/components/About';
import Prices from '@/components/Prices';
import InstagramFeed from '@/components/InstagramFeed';
import Visit from '@/components/Visit';
import { site, siteUrl } from '@/lib/site';

export const metadata = {
  title: 'חלי כהן - ציפורניים | פרויקט הגפן הרצליה',
  description: 'מניקור ג׳ל  ברמה גבוהה ₪140 אני אוהבת להוציא בנות יפות והמטרה שלי היא להפוך אותך ללקוחה מרוצה',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'חלי כהן - ציפורניים | פרויקט הגפן הרצליה',
    description: 'מניקור ג׳ל  ברמה גבוהה ₪140 אני אוהבת להוציא בנות יפות והמטרה שלי היא להפוך אותך ללקוחה מרוצה',
    url: '/',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'NailSalon',
  name: `${site.brand} - ${site.name}`,
  url: siteUrl,
  telephone: site.phoneIntl,
  image: `${siteUrl}/images/brand/logo-red.png`,
  priceRange: '₪₪',
  address: {
    '@type': 'PostalAddress',
    streetAddress: site.streetAddress,
    addressLocality: site.city,
    addressCountry: 'IL',
  },
  sameAs: [site.instagram, site.facebook],
};

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero subtitle="אם את מחפשת איכות גבוהה, מחיר טוב ומקום שכיף להגיע אליו" />
      <Marquee />
      <About />
      <Prices />
      <InstagramFeed />
      <Visit />
    </>
  );
}
