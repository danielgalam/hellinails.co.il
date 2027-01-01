import { site } from '@/lib/site';
import { WhatsAppIcon } from '@/components/Icons';

export default function WhatsAppFab() {
  return (
    <a href={site.whatsapp} className="wa-fab" target="_blank" rel="noopener noreferrer" aria-label="שלחי לי הודעה בוואטסאפ">
      <WhatsAppIcon size={28} />
    </a>
  );
}
