import WhatsAppIcon from './WhatsAppIcon';
import { getWhatsAppUrl } from '../../data/clubInfo';
import { trackEvent } from '../../lib/analytics';

export default function FloatingWhatsApp() {
  return (
    <a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Scrie-ne pe WhatsApp"
      onClick={() => trackEvent('whatsapp_click', { location: 'floating_desktop' })}
      className="hidden md:inline-flex fixed bottom-6 right-6 z-40 items-center gap-2.5 bg-whatsapp hover:bg-whatsapp/90 text-[#fff] font-medium text-sm px-4 py-3 rounded-full transition-colors"
    >
      <WhatsAppIcon className="w-5 h-5 shrink-0" />
      <span>WhatsApp</span>
    </a>
  );
}
