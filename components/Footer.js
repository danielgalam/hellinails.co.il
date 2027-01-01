import Image from 'next/image';
import Link from 'next/link';
import { site, whatsappLink } from '@/lib/site';
import { treatments } from '@/lib/treatments';
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from '@/components/Icons';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <Link href="/" className="footer-logo" aria-label={`${site.brand} - דף הבית`}>
          <Image src="/images/brand/logo-cream.png" alt={site.brand} width={774} height={418} />
        </Link>
        <div className="footer-info">
          <p className="footer-tagline">{site.tagline}</p>
          <p>{site.area}</p>
          <a href="tel:054-5469434" className="footer-phone" dir="ltr">
            {site.phone}
          </a>
        </div>
        <ul className="footer-social" aria-label="רשתות חברתיות">
          <li>
            <a href={site.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <InstagramIcon size={22} />
            </a>
          </li>
          <li>
            <a href={site.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <FacebookIcon size={22} />
            </a>
          </li>
          <li>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
              <WhatsAppIcon size={22} />
            </a>
          </li>
        </ul>
      </div>
      <nav className="container footer-treatments" aria-label="טיפולים">
        {treatments.map((t) => (
          <Link key={t.slug} href={`/treatments/${t.slug}`}>
            {t.heading}
          </Link>
        ))}
      </nav>
      <div className="container footer-bottom">
        <Link href="/accesability">הצהרת נגישות</Link>
        <span>
          © {new Date().getFullYear()} {site.brand} · חלי כהן
        </span>
      </div>
    </footer>
  );
}
