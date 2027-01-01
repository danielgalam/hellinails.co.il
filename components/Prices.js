import Image from 'next/image';
import Link from 'next/link';
import { whatsappLink } from '@/lib/site';
import { treatments } from '@/lib/treatments';

export default function Prices() {
  return (
    <section className="section prices" id="prices">
      <div className="container">
        <h2 className="section-title">לק ג׳ל ומניקור בהרצליה</h2>
        <ul className="price-list">
          {treatments.map((t) => (
            <li key={t.slug} className="price-row">
              <div className="price-photo">
                <Image src={t.cover} alt="" fill sizes="200px" />
              </div>
              <div className="price-row-text">
                <h3>
                  <Link href={`/treatments/${t.slug}`}>{t.bookingName}</Link>
                </h3>
                <p>{t.intro}</p>
              </div>
              {t.price ? (
                <p className="price-amount">
                  <bdi dir="ltr">₪{t.price}</bdi>
                </p>
              ) : (
                <p className="price-amount price-amount--ask">מחיר בהודעה</p>
              )}
              <a
                href={whatsappLink(`היי חלי, הגעתי דרך האתר ואשמח לקבוע תור ל${t.bookingName}`)}
                className="btn btn--outline btn--sm"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`קביעת תור ל${t.bookingName} בוואטסאפ`}
              >
                קביעת תור
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
