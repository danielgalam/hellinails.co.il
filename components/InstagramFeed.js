'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import posts from '@/data/instagram-posts.json';
import { site } from '@/lib/site';
import { CarouselIcon, ChevronLeftIcon, ChevronRightIcon, CloseIcon, InstagramIcon, PlayIcon } from '@/components/Icons';

const PAGE_SIZE = 12;

export default function InstagramFeed() {
  const [visible, setVisible] = useState(PAGE_SIZE);
  const [open, setOpen] = useState(null); // index of the post shown in the lightbox
  const closeRef = useRef(null);
  const lastFocus = useRef(null);

  const close = useCallback(() => {
    setOpen(null);
    if (lastFocus.current) lastFocus.current.focus();
  }, []);

  const step = useCallback(
    (dir) => setOpen((i) => (i === null ? i : (i + dir + posts.length) % posts.length)),
    []
  );

  useEffect(() => {
    if (open === null) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') close();
      // Right-to-left: the left arrow goes to the next post, the right arrow to the previous one.
      if (e.key === 'ArrowLeft') step(1);
      if (e.key === 'ArrowRight') step(-1);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, close, step]);

  const post = open === null ? null : posts[open];

  return (
    <section className="section gallery" id="gallery" aria-label="גלריה מאינסטגרם">
      <div className="container">
        <div className="gallery-head">
          <div className="gallery-profile">
            <Image src="/images/instagram/profile.jpg" alt={site.brand} width={72} height={72} className="gallery-avatar" />
            <div>
              <p className="section-kicker">גלריה</p>
              <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="gallery-handle" dir="ltr">
                {site.instagramHandle}
              </a>
              <div className="gallery-bio">
                <span>{site.tagline}</span>
                <span>לק ג׳ל | מבנה אנטומי | מניקור משולב</span>
                <span>{site.area}</span>
                <span>
                  לקביעת תורים ↓{' '}
                  <a href="https://wa.link/km7vq4" target="_blank" rel="noopener noreferrer" dir="ltr">
                    wa.link/km7vq4
                  </a>
                </span>
              </div>
            </div>
          </div>
          <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="btn btn--red btn--sm">
            <InstagramIcon size={18} />
            <span>עקבי באינסטגרם</span>
          </a>
        </div>

        <ul className="gallery-grid">
          {posts.slice(0, visible).map((p, i) => (
            <li key={p.src}>
              <button
                type="button"
                className="gallery-tile"
                onClick={(e) => {
                  lastFocus.current = e.currentTarget;
                  setOpen(i);
                }}
                aria-label={p.caption ? `פתיחת פוסט: ${p.caption}` : 'פתיחת פוסט'}
              >
                <Image src={p.src} alt={p.caption || 'עבודת ציפורניים'} fill sizes="(max-width: 860px) 50vw, 300px" />
                {p.type !== 'image' && (
                  <span className="gallery-badge" aria-hidden="true">
                    {p.type === 'video' ? <PlayIcon size={14} /> : <CarouselIcon size={15} />}
                  </span>
                )}
                {p.caption && (
                  <span className="gallery-caption" dir="auto">
                    {p.caption}
                  </span>
                )}
              </button>
            </li>
          ))}
        </ul>

        {visible < posts.length && (
          <div className="gallery-more">
            <button type="button" className="btn btn--outline" onClick={() => setVisible((v) => v + PAGE_SIZE)}>
              עוד עבודות
            </button>
          </div>
        )}
      </div>

      {post && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="פוסט מאינסטגרם" onClick={close}>
          <div className="lightbox-inner" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="lightbox-close" onClick={close} ref={closeRef} aria-label="סגירה">
              <CloseIcon size={22} />
            </button>
            <div className="lightbox-image">
              <Image
                key={post.src}
                src={post.src}
                alt={post.caption || 'עבודת ציפורניים'}
                fill
                loading="eager"
                sizes="(max-width: 860px) 100vw, 540px"
              />
            </div>
            <div className="lightbox-side">
              <div className="lightbox-account">
                <Image src="/images/instagram/profile.jpg" alt="" width={36} height={36} className="gallery-avatar" />
                <span dir="ltr">{site.instagramAccount}</span>
              </div>
              {post.caption && (
                <p className="lightbox-caption" dir="auto">
                  {post.caption}
                </p>
              )}
              <a href={post.permalink || site.instagram} target="_blank" rel="noopener noreferrer" className="btn btn--red btn--sm lightbox-link">
                <InstagramIcon size={18} />
                <span>לצפייה בפוסט באינסטגרם</span>
              </a>
            </div>
            <button type="button" className="lightbox-nav lightbox-prev" onClick={() => step(-1)} aria-label="הפוסט הקודם">
              <ChevronRightIcon size={24} />
            </button>
            <button type="button" className="lightbox-nav lightbox-next" onClick={() => step(1)} aria-label="הפוסט הבא">
              <ChevronLeftIcon size={24} />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
