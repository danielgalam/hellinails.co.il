import { site, whatsappLink } from '@/lib/site';
import { FacebookIcon, InstagramIcon, PhoneIcon, PinIcon, WhatsAppIcon } from '@/components/Icons';

export default function Visit() {
  return (
    <section className="section visit" id="visit">
      <div className="container visit-inner">
        <div>
          <p className="section-kicker section-kicker--light">הגעה</p>
          <h2 className="section-title section-title--light">איפה אני נמצאת</h2>
          <a href={site.maps} className="visit-address" target="_blank" rel="noopener noreferrer">
            <PinIcon size={26} />
            <span>{site.address}</span>
          </a>
          <dl className="visit-hours" aria-label="שעות פעילות">
            {site.hours.map((h) => (
              <div key={h.label}>
                <dt>{h.label}</dt>
                <dd dir="ltr">
                  {h.opens} - {h.closes}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <ul className="visit-links">
          <li>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="visit-link">
              <WhatsAppIcon size={22} />
              <span>שלחי לי הודעה בוואטסאפ</span>
            </a>
          </li>
          <li>
            <a href={site.phoneHref} className="visit-link">
              <PhoneIcon size={22} />
              <span dir="ltr">{site.phone}</span>
            </a>
          </li>
          <li>
            <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="visit-link">
              <InstagramIcon size={22} />
              <span dir="ltr">{site.instagramHandle}</span>
            </a>
          </li>
          <li>
            <a href={site.facebook} target="_blank" rel="noopener noreferrer" className="visit-link">
              <FacebookIcon size={22} />
              <span>Facebook</span>
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
