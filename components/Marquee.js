import { site } from '@/lib/site';

// Decorative scrolling band with the studio's services (from the Instagram bio).
export default function Marquee() {
  const items = [...site.services, site.area, site.brand];
  const row = (hidden) => (
    <ul className="marquee-row" aria-hidden={hidden || undefined}>
      {items.map((t, i) => (
        <li key={i}>{t}</li>
      ))}
    </ul>
  );
  return (
    <div className="marquee">
      <div className="marquee-track">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
