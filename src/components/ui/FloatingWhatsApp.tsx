import { MessageCircle } from 'lucide-react';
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
      className="hidden md:inline-flex fixed bottom-6 right-6 z-40 items-center gap-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm px-4 py-3 rounded-full shadow-xl transition-colors"
    >
      <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
      <span>WhatsApp</span>
    </a>
  );
}
