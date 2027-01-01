import Image from 'next/image';
import { site, whatsappLink } from '@/lib/site';
import { InstagramIcon, PinIcon, WhatsAppIcon } from '@/components/Icons';

export default function Hero({ subtitle }) {
  return (
    <section className="hero container">
      <p className="hero-eyebrow">
        <Image src="/images/brand/bottle-red.png" alt="" width={71} height={115} className="hero-bottle" />
        {site.tagline}
      </p>
      <h1 className="hero-title">
        חלי כהן<span className="hero-dash"> - </span>
        <span className="hero-title-accent">ציפורניים</span>
      </h1>
      <p className="hero-subtitle">{subtitle}</p>

      <div className="hero-visual">
        <div className="hero-arch">
          <Image
            src="/images/brand/hero-1.jpg"
            alt="מניקור ג׳ל בגוון ניוד - עבודה של חלי"
            fill
            priority
            sizes="(max-width: 860px) 80vw, 440px"
          />
        </div>
        <div className="hero-round">
          <Image src="/images/instagram/post-13.jpg" alt="ג׳ל אדום" fill sizes="(max-width: 860px) 36vw, 190px" />
        </div>
        <div className="hero-badge" aria-hidden="true">
          <Image src="/images/brand/logo-cream.png" alt="" width={774} height={418} />
        </div>
      </div>

      <div className="hero-actions">
        <a href={whatsappLink()} className="btn btn--red" target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon size={22} />
          <span>שלחי לי הודעה בוואטסאפ</span>
        </a>
        <a href={site.instagramDm} className="btn btn--outline" target="_blank" rel="noopener noreferrer">
          <InstagramIcon size={20} />
          <span>שלחי לי הודעה באינסטגרם</span>
        </a>
      </div>

      <ul className="hero-tags" aria-label="טיפולים">
        {site.services.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>

      <a href={site.maps} className="hero-address" target="_blank" rel="noopener noreferrer">
        <PinIcon size={18} />
        <span>{site.area}</span>
      </a>
    </section>
  );
}
