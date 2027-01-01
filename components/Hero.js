import Image from 'next/image';
import { site, whatsappLink } from '@/lib/site';
import { PinIcon, WhatsAppIcon } from '@/components/Icons';

export default function Hero({ subtitle }) {
  return (
    <section className="hero">
      <div className="hero-text">
        <h1 className="hero-title">
          חלי כהן<span className="sr-only"> - </span>
          <span className="hero-title-accent">ציפורניים</span>
        </h1>
        <p className="hero-subtitle">{subtitle}</p>
        <div className="hero-actions">
          <a href={whatsappLink()} className="btn btn--red" target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon size={22} />
            <span>שלחי לי הודעה בוואטסאפ</span>
          </a>
          <a
            href={site.instagramDm}
            className="text-link"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="או באינסטגרם: שלחי לי הודעה"
          >
            או באינסטגרם
          </a>
        </div>
        <a href={site.maps} className="hero-address" target="_blank" rel="noopener noreferrer">
          <PinIcon size={18} />
          <span>{site.area}</span>
        </a>
      </div>
      <div className="hero-photo">
        <Image
          src="/images/brand/hero-1.jpg"
          alt="מניקור ג׳ל בגוון ניוד - עבודה של חלי"
          fill
          priority
          sizes="(max-width: 860px) 100vw, 50vw"
        />
      </div>
    </section>
  );
}
