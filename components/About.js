import Image from 'next/image';

export default function About() {
  return (
    <section className="section about container" id="about">
      <div className="about-media">
        <div className="about-photo">
          <Image src="/images/brand/hero-2.jpg" alt="ציפורניים בגוון ניוד" fill sizes="(max-width: 860px) 90vw, 460px" />
        </div>
      </div>
      <div className="about-text">
        <p className="section-kicker">עליי</p>
        <h2 className="section-title">קצת על חלי ציפורניים..</h2>
        <p>
          יש לי תשוקה לאסתטיקה, אני אוהבת להוציא בנות יפות והמטרה שלי היא להפוך אותך ללקוחה מרוצה. אני שמה מעל הכל
          את שביעות הרצון שלך, הרמה המקצועית ומעל הכל שתרגישי בנוח וכיף לך לבוא.
        </p>
        <p>
          כשלקוחה באה אליי, היא מגיעה גם כדי להירגע קצת מהיום יום, אעשה הכל כדי לגרום לך להרגיש בנוח ואם תרצי נוכל
          קצת לקשקש על החיים
        </p>
      </div>
    </section>
  );
}
