'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { whatsappLink } from '@/lib/site';
import { WhatsAppIcon } from '@/components/Icons';

export default function WhatsAppFab() {
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);

  // While the main WhatsApp button is on screen, the floating one would only cover it.
  useEffect(() => {
    const actions = document.querySelector('.hero-actions');
    if (!actions) {
      setHidden(false);
      return undefined;
    }
    const observer = new IntersectionObserver(([entry]) => setHidden(entry.isIntersecting));
    observer.observe(actions);
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <a
      href={whatsappLink()}
      className={hidden ? 'wa-fab wa-fab--hidden' : 'wa-fab'}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="שלחי לי הודעה בוואטסאפ"
    >
      <WhatsAppIcon size={28} />
    </a>
  );
}
