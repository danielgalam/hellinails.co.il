import Image from 'next/image';
import Link from 'next/link';
import { site, whatsappLink } from '@/lib/site';
import { PhoneIcon, WhatsAppIcon } from '@/components/Icons';

const nav = [
  { href: '/#prices', label: 'טיפולים ומחירים' },
  { href: '/#gallery', label: 'גלריה' },
  { href: '/#about', label: 'עליי' },
  { href: '/#visit', label: 'הגעה' },
];

export default function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="header-logo" aria-label={`${site.brand} - דף הבית`}>
          <Image src="/images/brand/wordmark-red.png" alt={site.brand} width={774} height={251} priority />
        </Link>

        <nav className="header-nav" aria-label="ניווט ראשי">
          {nav.map((n) => (
            <Link key={n.href} href={n.href}>
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="header-actions">
          <a href={site.phoneHref} className="header-call">
            <PhoneIcon size={18} />
            <span>התקשרי עכשיו 0545469434</span>
          </a>
          <a href={whatsappLink()} className="btn btn--red btn--sm" target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon size={18} />
            <span>קביעת תור</span>
          </a>
        </div>
      </div>
    </header>
  );
}
