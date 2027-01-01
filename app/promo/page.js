import Hero from '@/components/Hero';
import Marquee from '@/components/Marquee';
import About from '@/components/About';
import Prices from '@/components/Prices';
import InstagramFeed from '@/components/InstagramFeed';
import Visit from '@/components/Visit';

export const metadata = {
  title: 'מבצע | חלי כהן - ציפורניים',
  // Same content as the home page, so search engines are pointed there.
  alternates: { canonical: '/' },
  openGraph: { title: 'מבצע | חלי כהן - ציפורניים', url: '/promo' },
};

export default function PromoPage() {
  return (
    <>
      <Hero subtitle="אם את מחפשת איכות גבוהה, מחיר טוב ומקום שכיף להגיע אליו." />
      <Marquee />
      <Visit />
      <About />
      <Prices />
      <InstagramFeed />
    </>
  );
}
