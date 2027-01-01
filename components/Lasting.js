import Image from 'next/image';

// Real follow-up photos from Instagram. The number of weeks comes from the post captions.
const photos = [
  {
    src: '/images/instagram/post-20.jpg',
    alt: 'לק ג׳ל אדום ארבעה שבועות אחרי הטיפול',
    weeks: 'ארבעה שבועות אחרי',
    what: 'לק ג׳ל באדום חורפי',
  },
  {
    src: '/images/instagram/post-16.jpg',
    alt: 'מניקור ומבנה בגוון ורוד, חמישה שבועות אחרי הטיפול',
    weeks: 'חמישה שבועות אחרי',
    what: 'מניקור ומבנה עם בייסטון',
  },
];

export default function Lasting() {
  return (
    <section className="section lasting">
      <div className="container lasting-inner">
        <div className="lasting-text">
          <h2 className="section-title">ככה זה נראה אחרי כמה שבועות</h2>
          <p>לק ג׳ל מחזיק בדרך כלל שלושה עד ארבעה שבועות. זה תלוי בקצב הצמיחה, במצב הציפורן ובשימוש בידיים.</p>
        </div>
        <div className="lasting-photos">
          {photos.map((p) => (
            <figure key={p.src}>
              <div className="lasting-photo">
                <Image src={p.src} alt={p.alt} fill sizes="(max-width: 860px) 50vw, 320px" />
              </div>
              <figcaption>
                <strong>{p.weeks}</strong>
                {p.what}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
