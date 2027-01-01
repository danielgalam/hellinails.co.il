import Link from 'next/link';
import { whatsappLink } from '@/lib/site';
import { ArrowIcon } from '@/components/Icons';
import { treatments } from '@/lib/treatments';

const prices = treatments.filter((t) => t.price);
const onRequest = treatments.filter((t) => !t.price);

export default function Prices() {
  return (
    <section className="section prices" id="prices">
      <div className="container">
        <p className="section-kicker">טיפולים ומחירים</p>
        <h2 className="section-title">לק ג׳ל ומניקור בהרצליה</h2>
        <ul className="price-cards">
          {prices.map((p) => (
            <li key={p.slug} className="price-card">
              <h3>
                <Link href={`/treatments/${p.slug}`}>{p.bookingName}</Link>
              </h3>
              <p className="price-card-price" dir="ltr">
                ₪{p.price}
              </p>
              <a
                href={whatsappLink(`היי חלי, הגעתי דרך האתר ואשמח לקבוע תור ל${p.bookingName}`)}
                className="price-card-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>לקביעת תור</span>
                <ArrowIcon size={18} />
              </a>
            </li>
          ))}
        </ul>
        {onRequest.map((t) => (
          <p key={t.slug} className="price-more">
            עושה גם <Link href={`/treatments/${t.slug}`}>{t.name}</Link>
          </p>
        ))}
      </div>
    </section>
  );
}
