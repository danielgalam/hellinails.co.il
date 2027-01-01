import Image from 'next/image';
import Link from 'next/link';
import Visit from '@/components/Visit';
import { WhatsAppIcon } from '@/components/Icons';
import { treatments, getTreatment } from '@/lib/treatments';
import { site, siteUrl, whatsappLink } from '@/lib/site';

export const dynamicParams = false;

export function generateStaticParams() {
  return treatments.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }) {
  const t = getTreatment((await params).slug);
  const url = `/treatments/${t.slug}`;
  return {
    title: t.title,
    description: t.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      locale: 'he_IL',
      siteName: site.name,
      title: t.title,
      description: t.metaDescription,
      url,
      images: [t.photos[0].src],
    },
  };
}

export default async function TreatmentPage({ params }) {
  const t = getTreatment((await params).slug);
  const url = `${siteUrl}/treatments/${t.slug}`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: t.name,
        description: t.metaDescription,
        url,
        areaServed: site.city,
        provider: { '@id': `${siteUrl}/#business` },
        ...(t.price && { offers: { '@type': 'Offer', price: t.price, priceCurrency: 'ILS' } }),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'דף הבית', item: siteUrl },
          { '@type': 'ListItem', position: 2, name: t.name, item: url },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className="treatment container">
        <nav className="treatment-crumbs" aria-label="פירורי לחם">
          <Link href="/">דף הבית</Link> / <span aria-current="page">{t.name}</span>
        </nav>
        <h1>{t.heading}</h1>
        <p className="treatment-intro">{t.intro}</p>
        <p className="treatment-price">{t.price ? `₪${t.price}` : 'למחיר, שלחי לי הודעה'}</p>
        <a
          href={whatsappLink(`היי חלי, הגעתי דרך האתר ואשמח לקבוע תור ל${t.bookingName}`)}
          className="btn btn--red"
          target="_blank"
          rel="noopener noreferrer"
        >
          <WhatsAppIcon size={22} />
          <span>לקביעת תור בוואטסאפ</span>
        </a>

        <ul className="treatment-photos">
          {t.photos.map((p, i) => (
            <li key={p.src}>
              <div className="treatment-photo">
                <Image src={p.src} alt={p.alt} fill priority={i === 0} sizes="(max-width: 860px) 50vw, 280px" />
              </div>
              {p.caption && <p>{p.caption}</p>}
            </li>
          ))}
        </ul>

        <div className="treatment-text">
          {t.sections.map((s) => (
            <section key={s.title}>
              <h2>{s.title}</h2>
              <p>{s.text}</p>
            </section>
          ))}
          <section>
            <h2>שאלות נפוצות</h2>
            {t.faq.map((f) => (
              <div key={f.q} className="treatment-faq">
                <h3>{f.q}</h3>
                <p>{f.a}</p>
              </div>
            ))}
          </section>
          <section>
            <h2>עוד טיפולים</h2>
            <ul className="treatment-more">
              {treatments
                .filter((o) => o.slug !== t.slug)
                .map((o) => (
                  <li key={o.slug}>
                    <Link href={`/treatments/${o.slug}`}>{o.name}</Link>
                  </li>
                ))}
            </ul>
          </section>
        </div>
      </article>
      <Visit />
    </>
  );
}
