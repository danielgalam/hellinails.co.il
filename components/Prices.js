import { whatsappLink } from '@/lib/site';
import { ArrowIcon } from '@/components/Icons';

const prices = [
  { name: 'מניקור ג׳ל', price: '₪140' },
  { name: 'מניקור עם מבנה אנטומי', price: '₪150' },
];

export default function Prices() {
  return (
    <section className="section prices" id="prices">
      <div className="container">
        <p className="section-kicker">טיפולים ומחירים</p>
        <h2 className="section-title">סוגי טיפולים</h2>
        <ul className="price-cards">
          {prices.map((p) => (
            <li key={p.name} className="price-card">
              <h3>{p.name}</h3>
              <p className="price-card-price" dir="ltr">
                {p.price}
              </p>
              <a
                href={whatsappLink(`היי חלי, אשמח לקבוע תור ל${p.name}`)}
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
      </div>
    </section>
  );
}
