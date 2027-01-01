import Script from 'next/script';
import '@fontsource/heebo/300.css';
import '@fontsource/heebo/400.css';
import '@fontsource/heebo/500.css';
import '@fontsource/heebo/700.css';
import '@fontsource/heebo/800.css';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppFab from '@/components/WhatsAppFab';
import { site, siteUrl } from '@/lib/site';

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: 'לק ג׳ל ומניקור בהרצליה | חלי כהן ציפורניים',
  description: 'מניקור ג׳ל ב-140 ₪ ומבנה אנטומי ב-150 ₪ בסטודיו בוטיק בפרויקט הגפן, נווה ישראל, הרצליה. קביעת תור מהירה בוואטסאפ.',
  // Same Google Search Console verification tag the Wix site used, so the existing property stays verified.
  verification: {
    google: 'u013sQjrPyzV9OcnU14HPU5RT8FNXzD0ZnYnKQWLaYE',
  },
  openGraph: {
    type: 'website',
    locale: 'he_IL',
    siteName: site.name,
  },
};

export const viewport = {
  themeColor: '#f1f3e8',
};

export default function RootLayout({ children }) {
  return (
    <html lang="he" dir="rtl">
      <body>
        <a href="#main" className="skip-link">
          דילוג לתוכן הראשי
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppFab />
        {site.userwayAccount && (
          <Script
            src="https://cdn.userway.org/widget.js"
            data-account={site.userwayAccount}
            data-position="2"
            strategy="lazyOnload"
          />
        )}
      </body>
    </html>
  );
}
